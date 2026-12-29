package com.library.fines;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Map;
@RestController @RequestMapping("/api/fines") @CrossOrigin(origins="http://localhost:5173")
public class FineController {
 public record FineRequest(LocalDate dueDate, LocalDate returnDate, BigDecimal ratePerDay) {}
 @PostMapping("/calculate") public Map<String,Object> calculate(@RequestBody FineRequest req){
  long days=Math.max(0,ChronoUnit.DAYS.between(req.dueDate(),req.returnDate()));
  BigDecimal rate=req.ratePerDay()==null?new BigDecimal("5.00"):req.ratePerDay();
  return Map.of("overdueDays",days,"amount",rate.multiply(BigDecimal.valueOf(days)),"currency","INR");
 }
}
