package com.trvelplannerplatform.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.trvelplannerplatform.security.JwtAuthenticationFilter;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

	private final JwtAuthenticationFilter jwtAuthenticationFilter;

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}


	@Bean
	SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

		http
		 .csrf(csrf -> csrf.disable())
		 
		 .cors(cors -> {})  

         .sessionManagement(session ->
                 session.sessionCreationPolicy(
                         SessionCreationPolicy.STATELESS))

         .authorizeHttpRequests(auth -> auth

                 .requestMatchers(
                         "/api/user/v1/register",
                         "/api/user/v1/login",
                         "/api/user/v1/integrations/geocode",
                         
                         "/swagger-ui/**",
                         "/swagger-ui.html",

                         "/v3/api-docs/**",
                         "/v3/api-docs",

                         "/webjars/**"
                    
                 ).permitAll()

                 .anyRequest().authenticated())

         .addFilterBefore(
                 jwtAuthenticationFilter,
                 UsernamePasswordAuthenticationFilter.class);


		return http.build();
	}


}
