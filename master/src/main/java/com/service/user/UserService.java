package com.service.user;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.mapper.user.UserMapper;

@Service
public class UserService {

    private static final Logger log = LogManager.getLogger(UserService.class);

    @Value("${max-login-attempts}")
    private Integer maxLoginAttempts;

    @Autowired
    private UserMapper mapper;

    public Map<String,Object> userRead(Map<String, Object> param) {
        Map<String,Object> data = new HashMap<String,Object>();
        try {
            List<Map<String, String>> result = mapper.userRead(param);
            data.put("data", result);
            data.put("max_login_attempts", maxLoginAttempts);
            if(param.get("paging") != null){
                int total = mapper.userCount(param);
                data.put("total", total);
            }
        } catch (Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
    
    public Map<String,Object> userReadSnk(Map<String, Object> param) {
        Map<String,Object> data = new HashMap<String,Object>();
        try {
            List<Map<String, String>> result = mapper.userReadSnk(param);
            data.put("data", result);
            data.put("max_login_attempts", maxLoginAttempts);
            if(param.get("paging") != null){
                int total = mapper.userCount(param);
                data.put("total", total);
            }
        } catch (Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
    
    public Map<String,Object> userLogin(Map<String, Object> param) {
        Map<String,Object> data = new HashMap<String,Object>();
        try {
            List<Map<String, String>> result = mapper.userLogin(param);
            if(result != null && result.size() > 0) {
                data.put("data", result.get(0));
                data.put("success", true);
            } else {
                data.put("error", "로그인 실패: 아이디 또는 비밀번호가 올바르지 않습니다.");
            }
        } catch (Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
    
    public Map<String,Object> userCreate(Map<String, Object> param) {
        Map<String,Object> data = new HashMap<String,Object>();
        try {
            mapper.userCreate(param);
            data.put("success", true);
            data.put("message", "사용자가 생성되었습니다.");
        } catch(org.springframework.dao.DuplicateKeyException e) {
            data.put("error", "이미 존재하는 회원 ID입니다.");
        } catch (Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
    
    public Map<String,Object> userUpdate(Map<String, Object> param) {
        Map<String,Object> data = new HashMap<String,Object>();
        try {
            mapper.userUpdate(param);
            data.put("success", true);
            data.put("message", "사용자 정보가 수정되었습니다.");
        } catch (Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
    
    public Map<String,Object> userDelete(Map<String, Object> param) {
        Map<String,Object> data = new HashMap<String,Object>();
        try {
            mapper.userDelete(param);
            data.put("success", true);
            data.put("message", "사용자가 삭제되었습니다.");
        } catch (Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
}
