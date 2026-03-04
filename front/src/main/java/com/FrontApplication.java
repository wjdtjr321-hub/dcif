package com;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.session.data.redis.config.ConfigureRedisAction;
import org.springframework.session.data.redis.config.annotation.web.http.EnableRedisHttpSession;

@EnableAspectJAutoProxy
@EnableRedisHttpSession(maxInactiveIntervalInSeconds = 10)
@SpringBootApplication
public class FrontApplication {

	private static final Logger log = LogManager.getLogger(FrontApplication.class);

	public static void main(String[] args) {
		SpringApplication.run(FrontApplication.class, args);
	}

	/**
	* AWS ElasticCache 사용시 keyevent 관련 에러 발생하여 추가
	*/
	@Bean
	ConfigureRedisAction configureRedisAction() {
		return ConfigureRedisAction.NO_OP;
	}

	@Bean
	public ApplicationRunner applicationRunner() {
		return args -> {
			// WARM-UP
			log.info("---WARM-UP START---");
			BufferedReader rd = null;
			try {
				URL url = new URL("http://localhost:9091/mes/front");
				HttpURLConnection connection = (HttpURLConnection) url.openConnection();
				connection.setRequestMethod("GET");

				rd = new BufferedReader(new InputStreamReader(connection.getInputStream(), "UTF-8"));
				String responseLine;
				StringBuilder response = new StringBuilder();
				while ((responseLine = rd.readLine()) != null) {
					response.append(responseLine);
				}
				log.info("HTTP Response: " + response.toString());
			} catch (Exception e) {
				e.printStackTrace();
			} finally {
				try {
					if (rd != null)
						rd.close();
				} catch (Exception e) {
					e.printStackTrace();
				}
			}
			log.info("---WARM-UP END---");
		};
	}
}
