package com.service.mail;

import org.apache.http.HttpEntity;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@Component
public class EmailService {
    @Value("${nhn.email.api.url}")
    private String nhnEmailApiUrl;

    @Value("${nhn.email.api.access-key}")
    private String nhnAccessKey;

    @Value("${nhn.email.api.secret-key}")
    private String nhnSecretKey;

    public Map<String, Object> sendEmail(Map<String, Object> param) {
        Map<String, Object> data = new HashMap<>();
        String senderAddress = "admin@email.skyverse.kr";
        String senderName = "시스노바";
        String title = "임시 비밀 번호 전송";
        String receiveMailAddr = (String) param.get("email");
        String receiveName = (String) param.get("name");
        String body = receiveName+"님의 임시 비밀번호는"+(String) param.get("password") + "입니다.";
        try {
            HttpClient httpClient = HttpClients.createDefault();
            HttpPost httpPost = new HttpPost(nhnEmailApiUrl + "/sender/eachMail");

            // 요청의 body에 이메일 정보 설정
            String emailJson = "{" +
                    "\"senderAddress\": \"" + senderAddress + "\"," +
                    "\"senderName\": \"" + senderName + "\"," +
                    "\"title\": \"" + title + "\"," +
                    "\"body\": \"" + body + "\"," +
                    "\"receiverList\": [{" +
                    "   \"receiveMailAddr\": \"" + receiveMailAddr + "\"," +
                    "   \"receiveName\": \"" + receiveName + "\"" +
                    "}]," +
                    "\"userId\": \"USER\"," +
                    "\"statsId\": \"statsId\"" +
                    "}";
            StringEntity requestEntity = new StringEntity(emailJson, ContentType.APPLICATION_JSON);
            httpPost.setEntity(requestEntity);

            // 요청 헤더에 인증 정보 설정
            httpPost.addHeader("X-Secret-Key", nhnSecretKey);

            // HTTP 요청 보내기
            HttpResponse response = httpClient.execute(httpPost);
            HttpEntity responseEntity = response.getEntity();

            // 응답 받기
            String responseString = EntityUtils.toString(responseEntity);

            // 응답 처리
            if (response.getStatusLine().getStatusCode() == 200) {
                data.put("result", "Email sent successfully");
            } else {
                data.put("error", "Failed to send email");
            }
        } catch (IOException e) {
            data.put("error", e.getMessage());
        }
        return data;
    }
}
