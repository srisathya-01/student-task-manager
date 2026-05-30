package com.taskmanager.repository;

import com.taskmanager.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * UserRepository — extends JpaRepository to get CRUD operations for free.
 *
 * Spring Data JPA automatically generates SQL from method names:
 *   findByEmail → SELECT * FROM users WHERE email = ?
 *   existsByEmail → SELECT COUNT(*) > 0 FROM users WHERE email = ?
 *
 * No SQL or implementation needed — Spring generates it at runtime.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /** Used by Spring Security to load user during authentication */
    Optional<User> findByEmail(String email);

    Optional<User> findByUsername(String username);

    /** Used during registration to check for duplicate emails */
    boolean existsByEmail(String email);

    boolean existsByUsername(String username);
}
