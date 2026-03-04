package com.controller.front;

import java.util.Map;

import javax.servlet.http.HttpSession;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.service.front.FrontService;
import com.service.front.SupperVisionService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
public class SupperVisionController {

	private static final Logger log = LogManager.getLogger(FrontService.class);
	
	@Autowired
	private SupperVisionService service;

	
	@PostMapping("/suppervision/get")
    public ResponseEntity<Map<String, Object>> getSystemMenu(@RequestParam Map<String, Object> param, HttpSession session) {
		Map<String,Object> data = service.readSupperVision(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);        
	}

}
