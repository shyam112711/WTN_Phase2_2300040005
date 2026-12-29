
package com.library.books;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import java.util.*;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

 private final BookRepository repo;

 public BookController(BookRepository repo) {
  this.repo = repo;
 }

 // Get all books or search books
 @GetMapping
 public List<Book> all(
         @RequestParam(name = "q", required = false) String q) {

  if (q == null || q.isBlank()) {
   return repo.findAll();
  }

  return repo.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrCategoryContainingIgnoreCase(
          q, q, q
  );
 }

 // Get book by ID
 @GetMapping("/{id}")
 public Book one(@PathVariable("id") Long id) {
  return repo.findById(id)
          .orElseThrow(() -> new RuntimeException("Book not found"));
 }

 // Add a new book
 @PostMapping
 public ResponseEntity<Book> create(@RequestBody Book b) {
  return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(b));
 }

 // Update book
 @PutMapping("/{id}")
 public Book update(
         @PathVariable("id") Long id,
         @RequestBody Book input) {

  Book b = repo.findById(id)
          .orElseThrow(() -> new RuntimeException("Book not found"));

  b.setTitle(input.getTitle());
  b.setAuthor(input.getAuthor());
  b.setCategory(input.getCategory());
  b.setIsbn(input.getIsbn());
  b.setTotalCopies(input.getTotalCopies());
  b.setAvailableCopies(input.getAvailableCopies());

  return repo.save(b);
 }

 // Delete book
 @DeleteMapping("/{id}")
 public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
  repo.deleteById(id);
  return ResponseEntity.noContent().build();
 }

 // Update book availability
 @PatchMapping("/{id}/availability")
 public Book availability(
         @PathVariable("id") Long id,
         @RequestParam(name = "delta") int delta) {

  Book b = repo.findById(id)
          .orElseThrow(() -> new RuntimeException("Book not found"));

  int next = b.getAvailableCopies() + delta;

  if (next < 0 || next > b.getTotalCopies()) {
   throw new IllegalArgumentException(
           "Availability would be outside valid range");
  }

  b.setAvailableCopies(next);
  return repo.save(b);
 }
}
