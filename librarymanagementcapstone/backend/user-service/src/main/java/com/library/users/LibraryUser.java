package com.library.users;
import jakarta.persistence.*;
@Entity @Table(name="users")
public class LibraryUser {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="full_name") private String fullName;
 @Column(name="student_id") private String studentId;
 private String email; private String phone; private String role;
 public Long getId(){return id;} public String getFullName(){return fullName;} public void setFullName(String v){fullName=v;}
 public String getStudentId(){return studentId;} public void setStudentId(String v){studentId=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
 public String getRole(){return role;} public void setRole(String v){role=v;}
}
