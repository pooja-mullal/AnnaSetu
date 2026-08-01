package dev.pooja.annasetu_server.auth;
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.Date;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jws;
@Component
public class JwtUtil {

	private static final Key key = Keys.secretKeyFor(SignatureAlgorithm.HS256);

	public static String generateToken(String username, String role) {

		return Jwts.builder()

				.setSubject(username)

				.claim("role", role)

				.setIssuedAt(new Date())

				.setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60))

				.signWith(key)

				.compact();
	}

	public static String extractUsername(String token) {

		return extractAllClaims(token).getBody().getSubject();
	}

	private static Jws<Claims> extractAllClaims(String token) {

		return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
	}
}