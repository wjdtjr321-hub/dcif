package com.service.front;

import java.sql.Date;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpSession;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.interceptor.TransactionAspectSupport;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.listener.SessionListener;
import com.mapper.front.FrontMapper;
import com.util.Utils;

@Service
public class FrontService {

	private static final Logger log = LogManager.getLogger(FrontService.class);


	@Autowired
	private FrontMapper mapper;

	@Autowired
	private Utils utils;
	
	@Value("${domain.code}")
	private String domainCode;
	
	@Value("${max-login-attempts}")
	private Integer maxLoginAttempts;
	
	
	 
    public Map<String,Object> getSystemMenu(Map<String, Object> param){

        Map<String,Object> data=new HashMap<>();
        List<Map<String, String>> result = new ArrayList<Map<String, String>>();
		try{
			//메뉴권한 사용,미사용 분리 처리
			String comp = (String) param.get("company");
			String compTypeCd = (String) param.get("compTypeCd");
			StringBuffer authComp = new StringBuffer();
			//authComp.append("L53830");//KST
			if(authComp.indexOf(comp) < 0 || "X".equals(compTypeCd)) {//전체메뉴 조회 : 권한관리미추가 OR 시스노바소속
				result = mapper.systemMenu(param);
			} else {
				result = mapper.systemMenuAuth(param);
			}
			data.put("data", result);
		}catch(Exception e){
			data.put("error", e.toString());
			log.error(e.toString());
		}
        return data;        
    }
   

	public Map<String,Object> userLogin(Map<String, Object> param, HttpSession session){
    	Map<String,Object> data = new HashMap<String,Object>();    	
    	try{
    		// 업체별 부서코드 조회 처리 추가
    		param.put("check", session.getAttribute("check"));
			List<Map<String, String>> result = mapper.userLogin(param);

			if(result.size() > 0){
				// 2023-05-17 강지호 사원 추가 ( 로그인 실패 횟수 초과 시 계정 잠금 기능 추가 )
				if ("X".equals(result.get(0).get("pswd_reset_flag"))) {
					data.put("reset_pass", true);
					data.put("company", result.get(0).get("company"));
					return data;
				}
				if(Integer.parseInt(result.get(0).get("fail_cnt") + "") >= maxLoginAttempts){
					data.put("user_lock",true);
					return data;
				}
				mapper.resetFailCnt(param);
				
				//세달전
			    Calendar mon = Calendar.getInstance();
			    if(result.get(0).get("company").equals("L02460")){
			    	mon.add(Calendar.MONTH , -6);
			    }else {
			    	mon.add(Calendar.MONTH , -3);
			    }
			    String beforeMonth = new java.text.SimpleDateFormat("yyyy-MM-dd").format(mon.getTime());
			    //user_update_date
				String updateDate = result.get(0).get("update_date");
				
				//yyyy-MM-dd 포맷 설정
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
				 
				//비교할 date와 today를데이터 포맷으로 변경
				Date date = new Date(dateFormat.parse(updateDate).getTime()); 
				Date today = new Date(dateFormat.parse(beforeMonth).getTime());
				 
				//compareTo메서드를 통한 날짜비교
				int compare = date.compareTo(today); 
				if(compare < 0) {
					data.put("change_pass",true);
					data.put("data", result);
					
					return data;
				}else {
					this.createSession(result,session);
					SessionListener sl = new SessionListener();
					sl.setSession(session);
					data.put("data", result);
				}
			}else{
				// 2023-05-17 강지호 사원 추가 ( 로그인 실패 횟수 초과 시 계정 잠금 기능 추가 )
				Map<String, Object> temp = mapper.getPswdResetFlag(param);
				if ("X".equals(temp.get("pswd_reset_flag"))) {
					data.put("reset_pass", true);
					data.put("company", temp.get("company"));
					return data;
				}
				Integer failCnt = mapper.increaseFailCnt(param);
				data.put("fail_cnt", failCnt);
				data.put("max_login_attempts", maxLoginAttempts);
				data.put("error", "no-such-user");
			}
		}catch(Exception e){
			data.put("error", e.toString());
			log.error(e.toString());
		}
        return data;        
    }

	public Map<String,Object> userLogout(Map<String, Object> param, HttpSession session){

    	Map<String,Object> data = new HashMap<String,Object>();    	
    	try{
			SessionListener sl = new SessionListener();
			sl.removeSession(session);
			session.invalidate();
		}catch(Exception e){
			data.put("error", e.toString());
			log.error(e.toString());
		}
        return data;        
    }

	public Map<String,Object> userSessionKill(Map<String, Object> param, HttpSession session){
    	Map<String,Object> data = new HashMap<String,Object>();    	
    	try{
//			WebSocketHandler ws = new WebSocketHandler();
//			WebSocketHandler.testMessage();
		}catch(Exception e){
			data.put("error", e.toString());
			log.error(e.toString());
		}
        return data;        
    }


	public HttpSession createSession(List list, HttpSession session){
		try{
			for(int i=0;i<list.size();i++){
				Map map = (Map)list.get(i);
				Iterator itr = map.keySet().iterator();
				while(itr.hasNext()){
					String key = (String)itr.next();
					String value = ((map.get(key)+"").replace("null","")).trim();
					session.setAttribute(key,value);
				}
			}
			if(this.domainCode.contains("dev")) {
				this.domainCode=this.domainCode.split("-")[1];
			}
			session.setAttribute("check",session.getAttribute("company"));
			session.setAttribute("domain_code",domainCode);
			session.setMaxInactiveInterval(864000);
		}catch(Exception e){
		}
		return session;
	}
	
	public String companyCheck(){
        String data=null;
		try{
			data = mapper.companyCheck();    	    	
		}catch(Exception e){
			log.error(e.toString());
		}
        return data;        
    }
	
	public Map<String,Object> findId(Map<String, Object> param, HttpSession session){

    	Map<String,Object> data = new HashMap<String,Object>();    	
    	try{
			List<Map<String, String>> result = mapper.findId(param);
			if(result.size() > 0){
				data.put("data", result);
			}else{
				data.put("error","일치하는 유저가 없습니다.");
			}
		}catch(Exception e){
			data.put("error", e.toString());
			log.error(e.toString());
		}
        return data;        
    }
	
	@Transactional
    public Map<String,Object> findPassword(Map<String, Object> param) {    
		
    	Map<String,Object> data = new HashMap<String,Object>();
    	
    	param.put("company",mapper.companyCheck());
    	try {
    		int result = mapper.findPassword(param);		
    		if(result >0){
				data.put("data", result);
			}else{
				data.put("error","일치하는 유저가 없습니다.");
			}
		} catch (Exception e) {			
			data.put("error", e.toString());
			log.error(e);
			TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();
		}
		return data;
    }
	
	
	public Map<String, Object> noticeRead(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<>();
		try {
			Map<String, String> result = mapper.noticeRead(param);
			if(result != null) {
				param.put("reset", "true");
				mapper.noticeViewDateUpdate(param);
			}
			data.put("data", result);
		} catch (Exception e) {
			data.put("error", e.toString());
			log.error(e.toString());
		}
		return data;
	}
	public Map<String, Object> noticeViewDateUpdate(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<>();
		try {
			mapper.noticeViewDateUpdate(param);
		} catch (Exception e) {
			data.put("error", e.toString());
			log.error(e.toString());
		}
		return data;
	}
	
	

}
