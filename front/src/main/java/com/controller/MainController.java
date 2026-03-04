package com.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class MainController {
	@Value("${title}")
	private String title;
	
	@Value("${spring.config.activate.on-profile}")
	private String profile;
	
	@Value("${domain.code}")
	private String domainCode;
	
	@Value("${api-key.log-api-key:null}")
	private String logApiKey;
	
	@Value("${api-key.log-api-key-1:null}")
	private String logApiKey1;
	
	@Value("${api-key.url:null}")
	private String logApiUrl;
	
	@Value("${api-key.ip:null}")
	private String logApiIp;
	
	@RequestMapping(value="/")
	public String index(Model model) {
		model.addAttribute("title", title);
		model.addAttribute("profile", profile);
		model.addAttribute("domainCode", domainCode);
		model.addAttribute("logApiKey", logApiKey);
		model.addAttribute("logApiKey1", logApiKey1);
		model.addAttribute("logApiUrl", logApiUrl);
		model.addAttribute("logApiIp", logApiIp);
		return "index";		
	}
}
