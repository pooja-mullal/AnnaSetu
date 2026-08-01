package dev.pooja.annasetu_server.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import dev.pooja.annasetu_server.auth.JwtFilter;

@Configuration

public class SecurityConfig {

    @Bean
    public JwtFilter jwtFilter() {

        return new JwtFilter();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(

            HttpSecurity http

    ) throws Exception {

        http

            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                .requestMatchers(

                    "/login",

                    "/register",

                    "/foods",

                    "/food/**",

                    "/addFood",

                    "/myfoods",

                    "/users",

                    "/user/**",

                    "/profile",

                    "/profile/**"

                ).permitAll()

                .anyRequest()

                .authenticated()
            )

            .addFilterBefore(

                jwtFilter(),

                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}