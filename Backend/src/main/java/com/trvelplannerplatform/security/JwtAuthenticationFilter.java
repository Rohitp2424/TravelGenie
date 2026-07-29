package com.trvelplannerplatform.security;

import java.io.IOException;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RequiredArgsConstructor
@Component
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {
	
	 private final JwtService jwtService;

	    private final CustomUserDetailsService customUserDetailsService;

	    @Override
	    protected void doFilterInternal(HttpServletRequest request,
	                                    HttpServletResponse response,
	                                    FilterChain filterChain)
	            throws ServletException, IOException {

	        String requestPath = request.getServletPath();

	        log.info("===== JWT FILTER START =====");
	        log.info("Request Path : {}", requestPath);

	        // Skip JWT validation for public endpoints
	        if (requestPath.equals("/api/user/v1/login")
	                || requestPath.equals("/api/user/v1/register")
	                || requestPath.startsWith("/swagger-ui")
	                || requestPath.startsWith("/v3/api-docs")) {

	            filterChain.doFilter(request, response);
	            return;
	        }

	        String authHeader = request.getHeader("Authorization");

	        log.info("Authorization Header : {}", authHeader);

	        if (authHeader == null || !authHeader.startsWith("Bearer ")) {

	            filterChain.doFilter(request, response);
	            return;
	        }

	        String jwt = authHeader.substring(7);

	        try {

	            String username = jwtService.extractUsername(jwt);

	            log.info("Username : {}", username);

	            if (username != null
	                    && SecurityContextHolder.getContext().getAuthentication() == null) {

	                UserDetails userDetails =
	                        customUserDetailsService.loadUserByUsername(username);

	                if (jwtService.isTokenValid(jwt, userDetails)) {

	                    UsernamePasswordAuthenticationToken authentication =
	                            new UsernamePasswordAuthenticationToken(
	                                    userDetails,
	                                    null,
	                                    userDetails.getAuthorities());

	                    authentication.setDetails(
	                            new WebAuthenticationDetailsSource()
	                                    .buildDetails(request));

	                    SecurityContextHolder.getContext()
	                            .setAuthentication(authentication);

	                    log.info("JWT Authentication Successful");
	                }
	            }

	        } catch (JwtException ex) {

	            log.error("Invalid or Expired JWT Token : {}", ex.getMessage());

	            SecurityContextHolder.clearContext();

	        }

	        log.info("===== JWT FILTER END =====");

	        filterChain.doFilter(request, response);
	    }
}
