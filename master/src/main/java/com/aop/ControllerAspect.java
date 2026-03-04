package com.aop;

import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.Signature;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.fasterxml.jackson.databind.ObjectMapper;

@Aspect
@Component
@ControllerAdvice(annotations = RestController.class)
public class ControllerAspect {
	
	private static final Logger log = LogManager.getLogger(ControllerAspect.class);	
	
	
	@Before("execution(* *..*Controller.*(..))")
	public void before(final JoinPoint joinPoint) {		
		HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder.getRequestAttributes()).getRequest();
		HttpSession session = ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest().getSession();
        Object[] args = joinPoint.getArgs();
		try{
			//멀티검색
			if(args != null) {
				if(args.length > 0) { 
					if(args[0].getClass().getName().trim().equals("java.util.LinkedHashMap")) {      
						Map param = (Map)args[0];
						if(param.get("company") != null) {
							if(param.get("multiSearch") != null){
								ObjectMapper objectMapper = new ObjectMapper();
								HashMap<String, Object> multiSearch = objectMapper.readValue(param.get("multiSearch")+"", HashMap.class);
								Iterator<String> multiKeys = multiSearch.keySet().iterator();
								while (multiKeys.hasNext()){ 
									String multiKey = multiKeys.next(); 
									List<?> multiList = (List<?>)multiSearch.get(multiKey);
									param.put(multiKey+"_multi",multiList);
								}
								param.remove("multiSearch");
							}
						}
					}
				}
			}

			
		}catch(Exception e){
		}
	}
	@Around("execution(* *..*Controller.*(..))")
	public Object around(ProceedingJoinPoint joinPoint) throws Throwable {
		Object result = joinPoint.proceed();
		try{
		    // Code to be executed before the method matching the pointcut
	
		    // Proceed with the original method execution
		    
	
		    // Code to be executed after the method matching the pointcut
		    String methodName = joinPoint.getSignature().getName();
		    String className = joinPoint.getTarget().getClass().getSimpleName();
		    HttpSession session = ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest().getSession();
		    Signature signature = joinPoint.getSignature();

	        String requestUrl = ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest().getRequestURI();
	        
	        if (requestUrl.contains("/mes")) {
	            requestUrl = requestUrl.replace("/mes", "");
	            // 변경된 URL에 대한 추가 작업 수행 가능
	        }

		    return result;
		}catch(Exception e){
			System.out.println(e);
			return result;
		}
	}
}
