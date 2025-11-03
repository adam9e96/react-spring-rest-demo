package com.restbasic.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*") // vite 기본 포트
public class HelloController {

    @GetMapping("/api/hello")
    public String hello() {
        System.out.println("리액트에서 요청");
        return "안녕나는 젠지맨이야";
    }
}
