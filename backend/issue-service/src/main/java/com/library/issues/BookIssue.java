
package com.library.issues;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "book_issues")
public class BookIssue {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(name = "user_id", nullable = false)
 private Long userId;

 @Column(name = "book_id", nullable = false)
 private Long bookId;

 @Column(name = "issue_date")
 private LocalDate issueDate;

 @Column(name = "due_date")
 private LocalDate dueDate;

 @Column(name = "return_date")
 private LocalDate returnDate;

 private String status;

 public Long getId() {
  return id;
 }

 public Long getUserId() {
  return userId;
 }

 public void setUserId(Long userId) {
  this.userId = userId;
 }

 public Long getBookId() {
  return bookId;
 }

 public void setBookId(Long bookId) {
  this.bookId = bookId;
 }

 public LocalDate getIssueDate() {
  return issueDate;
 }

 public void setIssueDate(LocalDate issueDate) {
  this.issueDate = issueDate;
 }

 public LocalDate getDueDate() {
  return dueDate;
 }

 public void setDueDate(LocalDate dueDate) {
  this.dueDate = dueDate;
 }

 public LocalDate getReturnDate() {
  return returnDate;
 }

 public void setReturnDate(LocalDate returnDate) {
  this.returnDate = returnDate;
 }

 public String getStatus() {
  return status;
 }

 public void setStatus(String status) {
  this.status = status;
 }
}
