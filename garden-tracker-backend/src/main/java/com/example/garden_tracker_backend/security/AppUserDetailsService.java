package com.example.garden_tracker_backend.security;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

/** Wczytywanie użytkownika dla Spring Security: po e-mailu (logowanie) i po id (token JWT). */
public interface AppUserDetailsService extends UserDetailsService {

    /**
     * Wczytuje użytkownika na podstawie id zapisanego w tokenie JWT.
     *
     * @param id id użytkownika
     * @return dane użytkownika dla Spring Security
     * @throws UsernameNotFoundException gdy użytkownik nie istnieje
     */
    UserDetails loadUserById(Long id) throws UsernameNotFoundException;
}
