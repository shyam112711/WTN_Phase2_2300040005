package com.wipro.student.repository;

import com.wipro.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByEmailIgnoreCase(String email);
    List<Student> findByDepartmentIgnoreCase(String department);
    List<Student> findByStudentNameContainingIgnoreCase(String studentName);
    List<Student> findByMarksGreaterThan(Double marks);

    @Query("select s from Student s where lower(s.department) = lower(:dept) and s.marks >= :minimum")
    List<Student> findDepartmentStudentsAboveMarks(@Param("dept") String dept,
                                                    @Param("minimum") Double minimum);
}
