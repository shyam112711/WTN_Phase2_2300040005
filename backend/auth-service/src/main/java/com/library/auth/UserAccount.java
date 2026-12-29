package com.library.auth;
import jakarta.persistence.*;
@Entity @Table(name="users")
public class UserAccount {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="full_name", nullable=false) private String fullName;
 @Column(name="student_id", unique=true) private String studentId;
 @Column(nullable=false, unique=true) private String email;
 private String phone;
 @Column(name="password_hash", nullable=false) private String passwordHash;
 @Column(nullable=false) private String role;
 public Long getId(){return id;} public String getFullName(){return fullName;} public void setFullName(String v){fullName=v;}
 public String getStudentId(){return studentId;} public void setStudentId(String v){studentId=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
 public String getPasswordHash(){return passwordHash;} public void setPasswordHash(String v){passwordHash=v;}
 public String getRole(){return role;} public void setRole(String v){role=v;}
}
