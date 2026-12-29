
package com.library.issues;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IssueRepository
        extends JpaRepository<BookIssue, Long> {

 List<BookIssue> findByUserId(Long userId);
}
