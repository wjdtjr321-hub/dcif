package com.filter;

import lombok.Data;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;

import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;


@Component
public class GlobalFilter extends AbstractGatewayFilterFactory<GlobalFilter.Config> {
    private static final Logger log = LogManager.getLogger(GlobalFilter.class);
    public GlobalFilter() {
        super(Config.class);
    }

    @Override
    public GatewayFilter apply(Config config) {
        return ((exchange, chain) -> {
        	
        	ServerHttpRequest request = exchange.getRequest();
			log.info("[Gateway] request {} {}", request.getMethod(), request.getURI());
			request.getHeaders().forEach((k,v) -> log.debug("req header {}={}", k, v));
//        	log.info("gateway request : " + request.getURI());        	
        	
            return chain.filter(exchange).then(Mono.fromRunnable(()->{
            	
            	ServerHttpResponse response = exchange.getResponse();
			log.info("[Gateway] response status={} for {}", response.getRawStatusCode(), request.getURI());
			response.getHeaders().forEach((k,v) -> log.debug("resp header {}={}", k, v));
//					log.info("gateway response : " + response.getRawStatusCode());            	
            }));
        });
    }

    @Data
    public static class Config {
        private String baseMessage;
        private boolean preLogger;
        private boolean postLogger;
    }
}