package com.controller.auth;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.service.auth.AuthManageService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/auth")
public class AuthManageController {
    
    @Autowired
    private AuthManageService service;

	/*
	 * 권한그룹 조회
	 */
    @PostMapping("/readUserAuthGrp")
    public ResponseEntity<Map<String, Object>> readUserAuthGrp(@RequestParam Map<String, Object> param) {
        Map<String, Object> data = service.readUserAuthGrp(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
    
    /*
	 * 권한그룹메뉴 조회
	 */
    @PostMapping("/readUserAuthGrpMenu")
    public ResponseEntity<Map<String, Object>> readUserAuthGrpMenu(@RequestParam Map<String, Object> param) {
        Map<String, Object> data = service.readUserAuthGrpMenu(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
    
	/*
	 * 권한그룹메뉴 저장
	 */
    @PostMapping("/saveAuthGrpMenu")
    public ResponseEntity<Map<String, Object>> saveAuthGrpMenu(@RequestBody Map<String, Object> param) {
        Map<String, Object> data = service.saveAuthGrpMenu(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }

    /*
	 * 사용자 목록 조회
	 */
    @PostMapping("/user/readUserAuthGrp")
    public ResponseEntity<Map<String, Object>> readUserUserAuthGrp(@RequestParam Map<String, Object> param) {
        Map<String, Object> data = service.readUserUserAuthGrp(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
    
    /*
	 * 사용자 권한그룹 수정
	 */
    @PostMapping("/users/assignUserAuthGrp")
    public ResponseEntity<Map<String, Object>> assignUserAuthGrpUsers(@RequestBody Map<String, Object> param) {
        Map<String, Object> data = service.assignUserAuthGrpUsers(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
    
    /*
     * 사용자 추가권한 생성,수정,삭제
     */
    @PostMapping("/saveUserAuthAdd")
    public ResponseEntity<Map<String, Object>> saveUserAuthAdd(@RequestBody Map<String, Object> param) {
        Map<String, Object> data = service.saveUserAuthAdd(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
    
    /*
	 * 사용자 추가권한 조회
	 */
    @PostMapping("/user/readUserAuthAdd")
    public ResponseEntity<Map<String, Object>> readUserUserAddtionalAuth(@RequestParam Map<String, Object> param) {
        Map<String, Object> data = service.readUserUserAddtionalAuth(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
    
    /*
	 * 권한그룹 생성
	 */
    @PostMapping("/addUserAuthGrp")
    public ResponseEntity<Map<String, Object>> addUserAuthGrp(@RequestParam Map<String, Object> param) {
        Map<String, Object> data = service.addUserAuthGrp(param);
        return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
    }
}