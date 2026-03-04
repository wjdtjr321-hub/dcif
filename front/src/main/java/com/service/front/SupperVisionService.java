package com.service.front;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mapper.front.SupperVisionMapper;

@Service
public class SupperVisionService {

	@Autowired
	private SupperVisionMapper mapper;
	
	public Map<String,Object> readSupperVision(Map<String, Object> param){
		
    	Map<String,Object> data = new HashMap<String,Object>();    	
    	try {
    		List<Map<String, Object>> supperList = mapper.readSupperVision(param);
    		data.put("data", supperList);
    		
    	}catch(Exception ex) {
    		ex.printStackTrace();
    	}
    	
    	return data;
	}
}
