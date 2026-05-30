package com.taskmanager.security;

import com.taskmanager.entity.User;
import com.taskmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * CustomUserDetailsService — bridges our User entity with Spring Security.
 *
 * Spring Security calls loadUserByUsername() when:
 *   1. A login attempt is made (AuthenticationManager.authenticate)
 *   2. The JWT filter validates a token and needs to load the user
 *
 * We load the user from MySQL, then wrap them in a Spring Security
 * UserDetails object that provides username, password, and authorities.
 */
@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    /**
     * Load user by email (we use email as the "username" for auth).
     *
     * Spring Security's UserDetails wraps our User with:
     *   - getUsername() → email
     *   - getPassword() → BCrypt hash
     *   - getAuthorities() → [ROLE_STUDENT] or [ROLE_ADMIN]
     */
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found with email: " + email
                ));

        // Convert our Role enum to Spring Security GrantedAuthority
        // Spring Security expects "ROLE_" prefix for role-based authorization
        String authority = "ROLE_" + user.getRole().name();

        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .authorities(List.of(new SimpleGrantedAuthority(authority)))
                .accountExpired(false)
                .accountLocked(!user.getActive())
                .credentialsExpired(false)
                .disabled(!user.getActive())
                .build();
    }
}
