package com.wipro.student.service;

import com.wipro.student.entity.Student;
import com.wipro.student.exception.*;
import com.wipro.student.repository.StudentRepository;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repository;
    public StudentService(StudentRepository repository) { this.repository = repository; }

    public List<Student> findAll() { return repository.findAll(); }
    public Student findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }
    public Student create(Student student) {
        if (repository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new DuplicateStudentException(student.getEmail());
        }
        return repository.save(student);
    }
    public Student update(Long id, Student input) {
        Student existing = findById(id);
        existing.setStudentName(input.getStudentName());
        existing.setDepartment(input.getDepartment());
        existing.setEmail(input.getEmail());
        existing.setMarks(input.getMarks());
        return repository.save(existing);
    }
    public void delete(Long id) { repository.delete(findById(id)); }
    public Page<Student> page(int page, int size, String sortBy) {
        return repository.findAll(PageRequest.of(page, size, Sort.by(sortBy).ascending()));
    }
    public List<Student> byDepartment(String dept) { return repository.findByDepartmentIgnoreCase(dept); }
    public List<Student> search(String name) { return repository.findByStudentNameContainingIgnoreCase(name); }
    public List<Student> aboveMarks(Double marks) { return repository.findByMarksGreaterThan(marks); }
    public List<Student> departmentAbove(String dept, Double marks) {
        return repository.findDepartmentStudentsAboveMarks(dept, marks);
    }
}
