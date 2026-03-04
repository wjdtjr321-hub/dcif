package com;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.session.data.redis.config.ConfigureRedisAction;
import org.springframework.session.data.redis.config.annotation.web.http.EnableRedisHttpSession;

@EnableAspectJAutoProxy
@EnableRedisHttpSession
@SpringBootApplication
public class MasterApplication {
	public static void main(String[] args) {
		SpringApplication.run(MasterApplication.class, args);
	}
	/**
	* AWS ElasticCache 사용시 keyevent 관련 에러 발생하여 추가
	*/
	@Bean
	ConfigureRedisAction configureRedisAction() {
	   return ConfigureRedisAction.NO_OP;
	}
}
