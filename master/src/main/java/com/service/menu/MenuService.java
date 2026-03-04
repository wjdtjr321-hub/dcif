package com.service.menu;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mapper.menu.MenuMapper;

@Service
public class MenuService {
    private static final Logger log = LogManager.getLogger(MenuService.class);

    @Autowired
    private MenuMapper mapper;

    public Map<String,Object> getMenu() {
        Map<String,Object> data = new HashMap<>();
        try {
            List<Map<String,Object>> list = mapper.readMenu();
            data.put("data", list);
        } catch(Exception e) {
            data.put("error", e.toString());
            log.error(e);
        }
        return data;
    }
}