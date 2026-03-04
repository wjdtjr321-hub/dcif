package com.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.ExchangeStrategies;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig{
	
	private final ExchangeStrategies strategies = ExchangeStrategies.builder()
	        .codecs(codecs -> codecs.defaultCodecs().maxInMemorySize(-1))
	        .build();
    
    @Bean
    public WebClient secomUserWebClient() {
		return WebClient.builder().baseUrl("http://localhost:8000").exchangeStrategies(strategies).build();
    }

}