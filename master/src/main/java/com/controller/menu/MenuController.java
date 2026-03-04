package com.controller.menu;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.service.menu.MenuService;

@RestController
@RequestMapping("/menu")
public class MenuController {

    @Autowired
    private MenuService service;

    @GetMapping("/list")
    public ResponseEntity<Map<String,Object>> list() {
        Map<String,Object> data = service.getMenu();
        return new ResponseEntity<>(data, HttpStatus.OK);
    }
}