package com.mapper.front;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SupperVisionMapper {

	public List<Map<String, Object>> readSupperVision(Map<String, Object> param);

}
