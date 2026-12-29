
package com.library.issues;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import org.springframework.http.ResponseEntity;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "http://localhost:5173")
public class IssueController {

 private final IssueRepository repo;

 private final RestClient books =
         RestClient.create("http://localhost:8083");

 private final RestClient users =
         RestClient.create("http://localhost:8082");

 public IssueController(IssueRepository repo) {
  this.repo = repo;
 }

 public record IssueRequest(Long userId, Long bookId) {}

 @GetMapping
 public List<Map<String, Object>> all(
         @RequestParam(value = "userId", required = false)
         Long userId) {

  List<BookIssue> records = userId == null
          ? repo.findAll()
          : repo.findByUserId(userId);

  List<Map<String, Object>> result = new ArrayList<>();

  for (BookIssue issue : records) {
   Map<String, Object> row = new LinkedHashMap<>();

   row.put("id", issue.getId());
   row.put("userId", issue.getUserId());
   row.put("bookId", issue.getBookId());
   row.put("issueDate", issue.getIssueDate());
   row.put("dueDate", issue.getDueDate());
   row.put("returnDate", issue.getReturnDate());
   row.put("status", issue.getStatus());

   try {
    Map<?, ?> student = users.get()
            .uri("/api/users/{id}", issue.getUserId())
            .retrieve()
            .body(Map.class);

    if (student != null) {
     row.put("studentName", student.get("fullName"));
     row.put("studentId", student.get("studentId"));
     row.put("email", student.get("email"));
    }
   } catch (Exception e) {
    row.put("studentName", "Student unavailable");
    row.put("studentId", "N/A");
    row.put("email", "N/A");
   }

   try {
    Map<?, ?> book = books.get()
            .uri("/api/books/{id}", issue.getBookId())
            .retrieve()
            .body(Map.class);

    if (book != null) {
     row.put("bookTitle", book.get("title"));
     row.put("author", book.get("author"));
    }
   } catch (Exception e) {
    row.put("bookTitle", "Book unavailable");
    row.put("author", "N/A");
   }

   result.add(row);
  }

  return result;
 }

 // Student submits an issue request
 @PostMapping
 public ResponseEntity<?> issue(@RequestBody IssueRequest req) {

  if (req.userId() == null || req.bookId() == null) {
   return ResponseEntity.badRequest()
           .body(Map.of("message",
                   "User ID and Book ID are required"));
  }

  try {
   users.get()
           .uri("/api/users/{id}", req.userId())
           .retrieve()
           .body(Map.class);

   Map<?, ?> book = books.get()
           .uri("/api/books/{id}", req.bookId())
           .retrieve()
           .body(Map.class);

   if (book == null) {
    return ResponseEntity.badRequest()
            .body(Map.of("message", "Book not found"));
   }

  } catch (Exception e) {
   return ResponseEntity.badRequest()
           .body(Map.of("message",
                   "Unable to verify student or book"));
  }

  BookIssue issue = new BookIssue();

  issue.setUserId(req.userId());
  issue.setBookId(req.bookId());
  issue.setStatus("PENDING");

  return ResponseEntity.status(201).body(repo.save(issue));
 }

 // Librarian approves issue request
 @PostMapping("/{id}/approve")
 public ResponseEntity<?> approveIssue(
         @PathVariable("id") Long id) {

  BookIssue issue = repo.findById(id).orElse(null);

  if (issue == null) {
   return ResponseEntity.notFound().build();
  }

  if (!"PENDING".equals(issue.getStatus())) {
   return ResponseEntity.badRequest()
           .body(Map.of("message",
                   "Only pending requests can be approved"));
  }

  try {
   Map<?, ?> book = books.get()
           .uri("/api/books/{id}", issue.getBookId())
           .retrieve()
           .body(Map.class);

   if (book == null) {
    return ResponseEntity.badRequest()
            .body(Map.of("message", "Book not found"));
   }

   int available = ((Number)
           book.get("availableCopies")).intValue();

   if (available <= 0) {
    return ResponseEntity.badRequest()
            .body(Map.of("message",
                    "No copies are currently available"));
   }

   books.patch()
           .uri("/api/books/{id}/availability?delta=-1",
                   issue.getBookId())
           .retrieve()
           .toBodilessEntity();

   issue.setIssueDate(LocalDate.now());
   issue.setDueDate(LocalDate.now().plusDays(14));
   issue.setStatus("ISSUED");

   return ResponseEntity.ok(repo.save(issue));

  } catch (Exception e) {
   return ResponseEntity.internalServerError()
           .body(Map.of("message",
                   "Unable to approve issue"));
  }
 }

 // Librarian rejects issue request
 @PostMapping("/{id}/reject")
 public ResponseEntity<?> rejectIssue(
         @PathVariable("id") Long id) {

  BookIssue issue = repo.findById(id).orElse(null);

  if (issue == null) {
   return ResponseEntity.notFound().build();
  }

  if (!"PENDING".equals(issue.getStatus())) {
   return ResponseEntity.badRequest()
           .body(Map.of("message",
                   "Only pending requests can be rejected"));
  }

  issue.setStatus("REJECTED");

  return ResponseEntity.ok(repo.save(issue));
 }

 // Student requests return
 @PostMapping("/{id}/return")
 public ResponseEntity<?> returnBook(
         @PathVariable("id") Long id) {

  BookIssue issue = repo.findById(id).orElse(null);

  if (issue == null) {
   return ResponseEntity.notFound().build();
  }

  if (!"ISSUED".equals(issue.getStatus())) {
   return ResponseEntity.badRequest()
           .body(Map.of("message",
                   "Only issued books can be returned"));
  }

  issue.setStatus("RETURN_REQUESTED");

  return ResponseEntity.ok(repo.save(issue));
 }

 // Librarian approves return
 @PostMapping("/{id}/approve-return")
 public ResponseEntity<?> approveReturn(
         @PathVariable("id") Long id) {

  BookIssue issue = repo.findById(id).orElse(null);

  if (issue == null) {
   return ResponseEntity.notFound().build();
  }

  if (!"RETURN_REQUESTED".equals(issue.getStatus())) {
   return ResponseEntity.badRequest()
           .body(Map.of("message",
                   "No pending return request found"));
  }

  try {
   books.patch()
           .uri("/api/books/{id}/availability?delta=1",
                   issue.getBookId())
           .retrieve()
           .toBodilessEntity();

   issue.setReturnDate(LocalDate.now());
   issue.setStatus("RETURNED");

   return ResponseEntity.ok(repo.save(issue));

  } catch (Exception e) {
   return ResponseEntity.internalServerError()
           .body(Map.of("message",
                   "Unable to approve return"));
  }
 }
}
