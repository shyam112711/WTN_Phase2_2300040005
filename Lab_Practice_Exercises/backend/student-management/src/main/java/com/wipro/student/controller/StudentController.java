package com.wipro.student.controller;

import com.wipro.student.entity.Student;
import com.wipro.student.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }

    @GetMapping public List<Student> all() { return service.findAll(); }
    @GetMapping("/{id}") public Student one(@PathVariable Long id) { return service.findById(id); }
    @PostMapping public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(student));
    }
    @PutMapping("/{id}") public Student update(@PathVariable Long id, @Valid @RequestBody Student student) {
        return service.update(id, student);
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }
    @GetMapping("/page") public Page<Student> page(
        @RequestParam(defaultValue="0") int page,
        @RequestParam(defaultValue="5") int size,
        @RequestParam(defaultValue="studentName") String sortBy) {
        return service.page(page, size, sortBy);
    }
    @GetMapping("/department/{dept}") public List<Student> department(@PathVariable String dept) {
        return service.byDepartment(dept);
    }
    @GetMapping("/search") public List<Student> search(@RequestParam String name) {
        return service.search(name);
    }
    @GetMapping("/marks-above") public List<Student> marksAbove(@RequestParam Double marks) {
        return service.aboveMarks(marks);
    }
    @GetMapping("/department-marks") public List<Student> departmentMarks(
        @RequestParam String department, @RequestParam Double minimumMarks) {
        return service.departmentAbove(department, minimumMarks);
    }
}
