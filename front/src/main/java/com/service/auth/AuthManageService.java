package com.service.auth;


import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.interceptor.TransactionAspectSupport;

import com.mapper.auth.AuthManageMapper;

@Service
public class AuthManageService {
 
	private static final Logger log = LogManager.getLogger(AuthManageService.class);
	
	@Autowired
	private AuthManageMapper mapper;
	
	/*
	 * 권한그룹 조회
	 */
	public Map<String, Object> readUserAuthGrp(Map<String, Object> param){
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			List<Map<String, Object>> authGrpList = mapper.readUserAuthGrp(param);
			data.put("data", authGrpList);
		} catch(Exception e) {
			e.printStackTrace();
		}
		return data;
	}
	
	/*
	 * 권한그룹메뉴 조회
	 */
	public Map<String, Object> readUserAuthGrpMenu(Map<String, Object> param){
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			List<Map<String, Object>> authGrpMenuList = mapper.readUserAuthGrpMenu(param);
			data.put("data", authGrpMenuList);
		} catch(Exception e) {
			e.printStackTrace();
		}
		return data;
	}
	
	/*
	 * 권한그룹메뉴 저장
	 */
	@SuppressWarnings({"unchecked"})
	public Map<String, Object> saveAuthGrpMenu(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			List<Map<String,Object>> menuUpdatedRows = (List<Map<String,Object>>) param.get("menuUpdatedRows");
			if(menuUpdatedRows.size() > 0) {
				mapper.saveAuthGrpMenu(param);
			}
		} catch(Exception e) {
			data.put("error", e.toString());
			e.printStackTrace();
		}
		return data;
	}
	
	/*
	 * 사용자 목록 조회
	 */
	public Map<String, Object> readUserUserAuthGrp(Map<String, Object> param){
		Map<String, Object> data = new HashMap<String, Object>();
		
		try {
			List<Map<String, Object>> userAuthGrpList = mapper.readUserUserAuthGrp(param);
			data.put("data", userAuthGrpList);
		} catch(Exception e) {
			e.printStackTrace();
		}
		
		return data;
	}
	
	/*
	 * 사용자 권한그룹 수정
	 */
	@Transactional
	public Map<String, Object> assignUserAuthGrpUsers(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<String, Object>();
		try {			
			mapper.assignUserAuthGrpUsers(param);
		} catch(Exception e) {
			e.printStackTrace();
			data.put("error", e.toString());
		}
		return data;
	}
	
	/*
	 * 사용자 추가권한 생성,수정,삭제
	 */
	@Transactional
	@SuppressWarnings({"unchecked"})
	public Map<String, Object> saveUserAuthAdd(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			/*
			 * 1.삭제 & 업서트 데이터 생성
			 */
			List<Map<String,Object>> createdRows = (List<Map<String, Object>>) param.get("createdRows");//생성 데이터 목록
			List<Map<String,Object>> updatedRows = (List<Map<String, Object>>) param.get("updatedRows");//수정 데이터 목록
			List<Map<String,Object>> deletedRows = (List<Map<String, Object>>) param.get("deletedRows");//삭제 데이터 목록
			
			/*
			 * 2.사용자 데이터 입력 및 데이터 정제 세팅
			 */
			String authManage = null;//관리 체크값
			for(Map<String,Object> item : createdRows) {
				authManage = String.valueOf(item.get("auth_manage"));
				item.put("target_user_id", item.get("user_id"));
				item.put("btn_stp", authManage);
			}
			for(Map<String,Object> item : updatedRows) {
				authManage = String.valueOf(item.get("auth_manage"));
				item.put("target_user_id", item.get("user_id"));
				item.put("btn_stp", authManage);
			}
			for(Map<String,Object> item : deletedRows) {
				authManage = String.valueOf(item.get("auth_manage"));
				item.put("target_user_id", item.get("user_id"));
				item.put("btn_stp", authManage);
			}
			
			/*
			 * 3.서비스호출 : 생성 & 수정 & 삭제
			 */
			//생성
			if(createdRows.size() > 0) {
				mapper.addUserAuthAdd(param);
			}
			//수정
			if(updatedRows.size() > 0) {
				mapper.updateUserAuthAdd(param);
			}
			//삭제
			if(deletedRows.size() > 0) {
				mapper.deleteUserAuthAdd(param);
			}
			
		} catch(Exception e) {
			data.put("error", e.toString());
			e.printStackTrace();
			TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();
		}
		return data;
	}
	
	/*
	 * 사용자 추가권한 조회
	 */
	public Map<String, Object> readUserUserAddtionalAuth(Map<String, Object> param){
		Map<String, Object> data = new HashMap<String, Object>();
		
		try {
			List<Map<String, Object>> authGrpList = mapper.readUserUserAddtionalAuth(param);
			data.put("data", authGrpList);
		} catch(Exception e) {
			data.put("error", e.toString());
			log.error(e.toString());
			e.printStackTrace();
		}
		
		return data;
	}
	
	/*
	 * 권한그룹 생성
	 */
	@Transactional
	public Map<String, Object> addUserAuthGrp(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<String, Object>();
		
		int addCount = 0;
		int failCount = 0;
		try {
			mapper.deleteUserAuthGrp(param);//삭제
			
			JSONArray jsonArr = new JSONArray((String)param.get("data"));
			for(int i=0; i<jsonArr.length(); i++) {
				JSONObject jsonObj = jsonArr.getJSONObject(i);
				;
				if((boolean)jsonObj.get("use_trot") == true) {
					jsonObj.put("use_trot", "Y");
				} else {
					jsonObj.put("use_trot", "N");
				}
				Map<String, Object> authGrpParam = jsonObj.toMap();
				authGrpParam.put("company", param.get("company"));
				authGrpParam.put("user_id", param.get("user_id"));
				authGrpParam.put("reg_dtm", "reg_dtm");
				authGrpParam.put("udt_dtm", "udt_dtm");
				if(mapper.addUserAuthGrp(authGrpParam) <= 0) {
					failCount ++;
				} else {
					addCount ++;
				}
				
				Map<String, Object> sysMenuParam = new HashMap<String, Object>();
				sysMenuParam.put("company", param.get("company"));
				sysMenuParam.put("auth_grp_cd", authGrpParam.get("auth_grp_cd"));
				sysMenuParam.put("user_id", param.get("user_id"));
				
				data.put("add_count", addCount);
				data.put("fail_count", failCount);
			}
		} catch(Exception e) {
			e.printStackTrace();
			data.put("error", e.toString());
		}
		
		return data;
	}
}
