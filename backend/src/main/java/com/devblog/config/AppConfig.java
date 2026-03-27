package com.devblog.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.filter.OncePerRequestFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@Configuration
public class AppConfig {

    @Value("${devto.base-url}")
    private String devtoBaseUrl;

    @Value("${devto.api-key:}")
    private String devtoApiKey;

    @Bean
    public RestClient restClient() {
        RestClient.Builder builder = RestClient.builder()
                .baseUrl(devtoBaseUrl)
                .defaultHeader("User-Agent", "devblog/1.0")
                .defaultHeader("Accept", "application/json");

        if (devtoApiKey != null && !devtoApiKey.isBlank()) {
            builder.defaultHeader("api-key", devtoApiKey);
        }

        return builder.build();
    }

    @Bean
    public OncePerRequestFilter securityHeadersFilter() {
        return new OncePerRequestFilter() {
            @Override
            protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                            FilterChain chain) throws ServletException, IOException {
                res.setHeader("X-Content-Type-Options", "nosniff");
                res.setHeader("X-Frame-Options", "DENY");
                res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
                chain.doFilter(req, res);
            }
        };
    }
}