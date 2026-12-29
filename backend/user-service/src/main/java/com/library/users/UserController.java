
package com.library.users;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

 private final LibraryUserRepository repo;

 public UserController(LibraryUserRepository repo) {
  this.repo = repo;
 }

 @GetMapping
 public List<LibraryUser> all() {
  return repo.findAll();
 }

 @GetMapping("/{id}")
 public LibraryUser one(@PathVariable("id") Long id) {
  return repo.findById(id)
          .orElseThrow(() ->
                  new RuntimeException("User not found with ID: " + id));
 }
}
