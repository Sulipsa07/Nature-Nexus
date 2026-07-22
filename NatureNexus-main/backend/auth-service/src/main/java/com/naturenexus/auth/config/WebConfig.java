package com.naturenexus.auth.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
	@Override
	public void addCorsMappings(CorsRegistry registry) {
		// CORS is handled globally at the API Gateway level.
		// Setting it here causes duplicate headers like 'http://localhost:5173, http://localhost:5173'
	}
}

// Global Configuration for CORS. It should be under the main app package @SpringBootApplication automatically detects it