package com.mapper.auth;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AuthManageMapper {

	/*
	 * 권한그룹 조회
	 */
	public List<Map<String, Object>> readUserAuthGrp(Map<String, Object> param);

	/*
	 * 권한그룹메뉴 조회
	 */
	public List<Map<String, Object>> readUserAuthGrpMenu(Map<String, Object> param);
	
	/*
	 * 권한그룹메뉴 저장
	 */
	public int saveAuthGrpMenu(Map<String, Object> param);
	
	/*
	 * 사용자 목록 조회
	 */
	public List<Map<String, Object>> readUserUserAuthGrp(Map<String, Object> param);
	
	/*
	 * 사용자 권한그룹 수정
	 */
	public int assignUserAuthGrpUsers(Map<String, Object> param);
	
	/*
	 * 사용자 추가권한 생성
	 */
	public int addUserAuthAdd(Map<String,Object> param);
	
	/*
	 * 사용자 추가권한 수정
	 */
	public int updateUserAuthAdd(Map<String, Object> param);
	
	/*
	 * 사용자 추가권한 삭제
	 */
	public int deleteUserAuthAdd(Map<String,Object> param);
	
	/*
	 * 사용자 추가권한 조회
	 */
	public List<Map<String, Object>> readUserUserAddtionalAuth(Map<String, Object> param);
	
	/*
	 * 권한그룹 전체 삭제
	 */
	public int deleteUserAuthGrp(Map<String, Object> param);
	
	/*
	 * 권한그룹 생성
	 */
	public int addUserAuthGrp(Map<String, Object> param);
}
