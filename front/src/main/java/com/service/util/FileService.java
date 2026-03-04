package com.service.util;

import java.io.File;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;

import com.mapper.util.FileMapper;
import com.util.Files;

@Service
public class FileService {
	@Value("${file.path}")
	private String uploadPath;
	private static final Logger log = LogManager.getLogger(FileService.class);
	@Autowired
	private FileMapper mapper;

	@Autowired
	private Files file;

	public Map<String, Object> fileUpload(Map<String, Object> param, MultipartHttpServletRequest files) {

		Map<String, Object> data = new HashMap<String, Object>();
		try {
			log.info(param);
			log.info(uploadPath);
			Iterator<String> iter = files.getFileNames();
			String fieldName = "";
			MultipartFile file = null;
			while (iter.hasNext()) {
				fieldName = (String) iter.next();
				file = files.getFile(fieldName);
				File targetFile = new File(uploadPath + file.getOriginalFilename());
				//				FileUtils.copyInputStreamToFile(file.getInputStream(), targetFile);
				//				log.info(mfile.getOriginalFilename());
			}
		} catch (Exception e) {
			data.put("error", e.toString());
		}
		return data;

	}

	public byte[] fileDownload(Map<String, Object> param) {
		byte[] bytes = null;
		try {
			bytes = file.downloadFromAWS((String) param.get("filePath"));

		} catch (Exception e) {
			e.printStackTrace();
			log.info(e);
		}
		return bytes;

	}

	public Map<String, Object> imageRead(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			data.put("files", file.read(param).get("files"));
		} catch (Exception e) {
			data.put("error", e.toString());
		}
		return data;
	}

	public Map<String, Object> fileRead(Map<String, Object> param) {
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			data.put("files", file.read(param).get("files"));
		} catch (Exception e) {
			data.put("error", e.toString());
		}
		return data;
	}
}
