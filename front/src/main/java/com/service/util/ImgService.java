package com.service.util;

import java.io.FileOutputStream;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.apache.tomcat.util.codec.binary.Base64;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class ImgService {
	
	//@Value("${image.path}")
	private String imagePath;
	
	@Value("${file.path}")
	private String filePath;
	
	@Value("${gateway.url}")
	private String gatewayUrl;
	
	/**
	 * HTML 소스 내 data image 추출해서 서버에 업로드 후 img scr를 업로드된 이미지 url로 변환
	 * ex)
	 * <img src=\"data:image/png;base64,iVBtuX+PI...\" alt=\"image.png\" contenteditable=\"false\">
	 * <img src=\"http://localhost:8090/forexaero/front/img/display?filename=cap_18e7caee-91e4-4244-a709-351f26366327.png\" alt=\"image.png\" contenteditable=\"false\">
	 * 
	 * @param strHtml
	 * @return
	 */
	public String storeImg(String strHtml) throws Exception {
		String rtnHtml = strHtml;		
		String imgReg = "<img src=\"(data:image/(.*?);base64,(.*?)) .*?\">";
		Pattern pattern = Pattern.compile(imgReg, Pattern.MULTILINE);
		Matcher matcher = pattern.matcher(rtnHtml);
		
		List<Map<String, Object>> imgList = new ArrayList<>();
		LinkedHashMap<String, Object> imgMap = new LinkedHashMap<>();
		
		//HTML에서 data image 추출해서 리스트에 담아놓는다.
		while (matcher.find()) {
			if(matcher.groupCount() > 0) {
				imgMap = new LinkedHashMap<>();
				//img 태그 전체 ex) <img src=.....>
				imgMap.put("imgTag", matcher.group());
				//img 태그 src ex) data:image/png;base64,iVBORw0K....
				imgMap.put("imgSrc", matcher.group(1));
				//이미지 파일 확장자 ex) jpeg or png 등등 
				imgMap.put("imgExt", matcher.group(2));
				//이미지 데이터 ex) iVBORw0K....
				imgMap.put("imgData", matcher.group(3));
				imgList.add(imgMap);
			}
		}
		
		//이미지 리스트에서 이미지를 서버로 업로드하고 src를 display url로 치환한다.
		FileOutputStream stream = null;
		for (Map<String, Object> map : imgList) {
			String imgSrc = (String)map.get("imgSrc");
			String imgExt = (String)map.get("imgExt");
			String imgData = (String)map.get("imgData");
			byte[] file = Base64.decodeBase64(imgData);
			String fileName=  UUID.randomUUID().toString() + "." + imgExt;
			String imgFullPath = gatewayUrl + "front/img/display?filename=" + fileName;
			try {
				stream = new FileOutputStream(imagePath + fileName);
				stream.write(file);
				stream.close();
				map.put("imgPath", imgFullPath);
				rtnHtml = rtnHtml.replace(imgSrc, imgFullPath);
			} catch (Exception e) {
				e.printStackTrace();
			} finally {
				if(stream != null) {
					stream.close();
				}
			}
		}
		
		return rtnHtml;
	}
}
