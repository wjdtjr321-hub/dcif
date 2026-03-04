package com.mapper.front;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface FrontMapper {
	public List<Map<String, String>> systemMenu(Map<String, Object> param);
	
	public List<Map<String, String>> systemMenuAuth(Map<String, Object> param);

	public List<Map<String, String>> userLogin(Map<String, Object> param);
	
	public String companyCheck();
	
	public List<Map<String, String>> getMenuApi(Map<String, Object> param);
	
	public void apiHistoryCreate(Map<String, Object> param);

	public Integer productionCreate(Map<String, Object> param);
	
	public List<Map<String, String>> findId(Map<String, Object> param);
	
	public int findPassword(Map<String, Object> param);
	
	public Map<String, String> apiCallCheck(Map<String, Object> param);
	
	public Integer increaseFailCnt(Map<String, Object> param);
	
	public void resetFailCnt(Map<String, Object> param);
	
	public Map<String, Object> getPswdResetFlag(Map<String, Object> param);
	
	public void apiLogDataCreate(Map<String, Object> param);
	
	public Map<String, String> noticeRead(Map<String, Object> param);
	
	public void noticeViewDateUpdate(Map<String, Object> param);
	
	public Map<String, Object> noticeViewDateRead(Map<String, Object> param);
}
