package com.library.books;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity @Table(name="books")
public class Book {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String title; @NotBlank private String author;
 private String category; @Column(unique=true) private String isbn;
 @Column(name="total_copies") private int totalCopies=1;
 @Column(name="available_copies") private int availableCopies=1;
 public Long getId(){return id;} public String getTitle(){return title;} public void setTitle(String v){title=v;}
 public String getAuthor(){return author;} public void setAuthor(String v){author=v;}
 public String getCategory(){return category;} public void setCategory(String v){category=v;}
 public String getIsbn(){return isbn;} public void setIsbn(String v){isbn=v;}
 public int getTotalCopies(){return totalCopies;} public void setTotalCopies(int v){totalCopies=v;}
 public int getAvailableCopies(){return availableCopies;} public void setAvailableCopies(int v){availableCopies=v;}
}
