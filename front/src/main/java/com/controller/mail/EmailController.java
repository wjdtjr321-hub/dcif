package com.controller.mail;

import java.io.UnsupportedEncodingException;
import java.util.Map;

import javax.mail.MessagingException;
import javax.servlet.http.HttpSession;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.service.front.FrontService;
import com.service.mail.EmailService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/mail")
public class EmailController {
	
	private static final Logger log = LogManager.getLogger(FrontService.class);
	
	@Autowired
	private EmailService service;	
	
	@PostMapping("/send")
    public ResponseEntity<Map<String, Object>> emailSend(@RequestParam Map<String, Object> param) {
		Map<String,Object> data = service.sendEmail(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);        
	}
}