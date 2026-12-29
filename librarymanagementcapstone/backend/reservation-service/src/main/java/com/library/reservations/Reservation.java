package com.library.reservations;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="reservations")
public class Reservation {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="user_id") private Long userId;
 @Column(name="book_id") private Long bookId;
 @Column(name="reservation_date") private LocalDateTime reservationDate;
 private String status;
 @PrePersist void created(){if(reservationDate==null)reservationDate=LocalDateTime.now();if(status==null)status="WAITING";}
 public Long getId(){return id;} public Long getUserId(){return userId;} public void setUserId(Long v){userId=v;}
 public Long getBookId(){return bookId;} public void setBookId(Long v){bookId=v;}
 public LocalDateTime getReservationDate(){return reservationDate;} public String getStatus(){return status;} public void setStatus(String v){status=v;}
}
