package com.devblog;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class DevblogApplication {
    public static void main(String[] args) {
        SpringApplication.run(DevblogApplication.class, args);
    }
}
