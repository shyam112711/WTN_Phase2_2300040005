package com.library.reservations;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import org.springframework.http.*;
@RestController @RequestMapping("/api/reservations") @CrossOrigin(origins="http://localhost:5173")
public class ReservationController {
 private final ReservationRepository repo;
 public ReservationController(ReservationRepository repo){this.repo=repo;}
 public record ReservationRequest(Long userId,Long bookId) {}
 @GetMapping public List<Reservation> all(){return repo.findAll();}
 @PostMapping public ResponseEntity<Reservation> create(@RequestBody ReservationRequest req){
  Reservation r=new Reservation(); r.setUserId(req.userId()); r.setBookId(req.bookId()); return ResponseEntity.status(201).body(repo.save(r));
 }
 @PatchMapping("/{id}/cancel") public Reservation cancel(@PathVariable Long id){
  Reservation r=repo.findById(id).orElseThrow(); r.setStatus("CANCELLED"); return repo.save(r);
 }
}
