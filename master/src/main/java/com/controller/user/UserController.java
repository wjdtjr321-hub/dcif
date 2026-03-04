package com.controller.user;

import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.DeleteMapping;

import com.service.user.UserService;

import lombok.RequiredArgsConstructor;  

@RestController
@RequestMapping("/user")
public class UserController {

	private static final Logger log = LogManager.getLogger(UserController.class);
	
	@Autowired
	private UserService service;
	
	@PostMapping("/read")
    public ResponseEntity<Map<String, Object>> userRead(@RequestParam Map<String, Object> param) {		
		Map<String,Object> data = service.userRead(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}
	
	@PostMapping("/read/snk")
    public ResponseEntity<Map<String, Object>> userReadSnk(@RequestParam Map<String, Object> param) {      
        Map<String,Object> data = service.userReadSnk(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }

	@PostMapping("/login")
	public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, Object> param) {
		Map<String,Object> data = service.userLogin(param);
		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}

	@PostMapping("/signup")
	public ResponseEntity<Map<String, Object>> signup(@RequestBody Map<String, Object> param) {
		Map<String,Object> data = service.userCreate(param);
		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}

	@PostMapping("/update")
	public ResponseEntity<Map<String, Object>> update(@RequestBody Map<String, Object> param) {
		Map<String,Object> data = service.userUpdate(param);
		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}

	@DeleteMapping("/delete")
	public ResponseEntity<Map<String, Object>> delete(@RequestParam String user_id) {
		Map<String, Object> param = new java.util.HashMap<>();
		param.put("user_id", user_id);
		Map<String,Object> data = service.userDelete(param);
		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}

}
