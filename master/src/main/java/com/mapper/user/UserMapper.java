package com.mapper.user;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper {
    
    public List<Map<String, String>> userRead(Map<String, Object> param);
    
    public List<Map<String, String>> userReadSnk(Map<String, Object> param);

    public int userCount(Map<String, Object> param);
    
    public List<Map<String, String>> userLogin(Map<String, Object> param);
    
    public void userCreate(Map<String, Object> param);
    
    public void userUpdate(Map<String, Object> param);
    
    public void userDelete(Map<String, Object> param);
}
