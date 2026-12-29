package com.wipro.student.service;

import com.wipro.student.entity.Student;
import com.wipro.student.exception.StudentNotFoundException;
import com.wipro.student.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
    @Mock StudentRepository repository;
    @InjectMocks StudentService service;

    @Test void createStudent() {
        Student s = new Student("Asha","ECE","asha@example.com",90.0);
        when(repository.existsByEmailIgnoreCase(s.getEmail())).thenReturn(false);
        when(repository.save(s)).thenReturn(s);
        assertEquals("Asha", service.create(s).getStudentName());
        verify(repository).save(s);
    }
    @Test void retrieveStudent() {
        Student s = new Student("Asha","ECE","asha@example.com",90.0);
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        assertEquals("Asha", service.findById(1L).getStudentName());
    }
    @Test void studentNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> service.findById(99L));
    }
    @Test void deleteStudent() {
        Student s = new Student("Asha","ECE","asha@example.com",90.0);
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        service.delete(1L);
        verify(repository).delete(s);
    }
}
