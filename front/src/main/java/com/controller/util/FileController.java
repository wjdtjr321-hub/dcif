package com.controller.util;

import java.io.IOException;
import java.net.URLEncoder;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartHttpServletRequest;

import com.service.util.FileService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/file")
public class FileController {

	private static final Logger log = LogManager.getLogger(FileController.class);

	@Autowired
	private FileService service;

	@PostMapping("/upload")
	public ResponseEntity<Map<String, Object>> fileUpload(@RequestParam Map<String, Object> param, MultipartHttpServletRequest files) {

		Map<String, Object> data = service.fileUpload(param, files);

		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);

	}

	@PostMapping("/download")
	public ResponseEntity<byte[]> fileDownload(@RequestParam Map<String, Object> param) throws IOException {
		byte[] data = service.fileDownload(param);
		HttpHeaders httpHeaders = new HttpHeaders();
		String fileName = URLEncoder.encode((String) param.get("fileName"), "UTF-8").replaceAll("\\+", "%20");
		if (param.containsKey("openType")) {
			if (fileName.toLowerCase().contains(".pdf")) {
				httpHeaders.setContentType(MediaType.APPLICATION_PDF);
			} else if (fileName.toLowerCase().contains(".jpg") || fileName.toLowerCase().contains(".jpeg")) {
				httpHeaders.setContentType(MediaType.IMAGE_JPEG);
			} else if (fileName.toLowerCase().contains(".png")) {
				httpHeaders.setContentType(MediaType.IMAGE_PNG);
			} else if (fileName.toLowerCase().contains(".gif")) {
				httpHeaders.setContentType(MediaType.IMAGE_GIF);
			} else if (fileName.toLowerCase().contains(".xls") || fileName.toLowerCase().contains(".xlsx")) {
				MediaType mType = new MediaType("application", "vnd.openxmlformats-officedocument.spreadsheetml.sheet");
				httpHeaders.setContentType(mType);
			} else if (fileName.toLowerCase().contains(".ppt") || fileName.toLowerCase().contains(".pptx")) {
				MediaType mType = new MediaType("application", "vnd.openxmlformats-officedocument.presentationml.presentation");
				httpHeaders.setContentType(mType);
			}
			httpHeaders.setContentLength(data.length);
			httpHeaders.setContentDispositionFormData("inline", fileName);
		} else {
			httpHeaders.setContentType(MediaType.APPLICATION_OCTET_STREAM);
			httpHeaders.setContentLength(data.length);
			httpHeaders.setContentDispositionFormData("attachment", fileName);
		}
		return new ResponseEntity<>(data, httpHeaders, HttpStatus.OK);
	}

	@PostMapping("/imageRead")
	public ResponseEntity<Map<String, Object>> imageRead(@RequestParam Map<String, Object> param) throws IOException {
		Map<String, Object> data = service.imageRead(param);
		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}

	@PostMapping("/fileRead")
	public ResponseEntity<Map<String, Object>> fileRead(@RequestParam Map<String, Object> param) throws IOException {
		Map<String, Object> data = service.fileRead(param);
		return new ResponseEntity<Map<String, Object>>(data, HttpStatus.OK);
	}

}
