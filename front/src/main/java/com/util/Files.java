package com.util;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.model.GetObjectRequest;
import com.amazonaws.services.s3.model.S3Object;
import com.amazonaws.services.s3.model.S3ObjectInputStream;
import com.amazonaws.util.IOUtils;
import com.mapper.util.FileMapper;

@Component
public class Files {

	@Value("${aws.s3.bucket}")
	private String bucketName;

	@Value("${spring.config.activate.on-profile}")
	private String profile;

	private static final Logger log = LogManager.getLogger(Files.class);

	@Autowired
	private FileMapper mapper;

	@Autowired
	private AmazonS3 s3Client;

	public byte[] downloadFromAWS(String path) {
		byte[] bytes = null;
		try {

			S3Object o = s3Client.getObject(new GetObjectRequest(bucketName, path));
			S3ObjectInputStream objectInputStream = ((S3Object) o).getObjectContent();
			bytes = IOUtils.toByteArray(objectInputStream);

		} catch (Exception e) {
			log.info(e);
		}

		return bytes;
	}

	public Map<String, Object> read(Map<String, Object> param) throws Exception {
		Map<String, Object> data = new HashMap<String, Object>();
		try {
			if (param.get("attachTargetName") != null) {
				List<String> targetNameParam = new ArrayList<String>();
				String attachTargetName = (String) param.get("attachTargetName");
				if (attachTargetName.indexOf(",") > -1) {
					String targetNames[] = attachTargetName.split(",");
					for (int i = 0; i < targetNames.length; i++) {
						targetNameParam.add(targetNames[i]);
					}
				} else {
					targetNameParam.add(attachTargetName);
				}
				param.put("attachTargetNames", targetNameParam);
			}
			List<Map<String, String>> result = mapper.fileRead(param);
			data.put("files", result);
		} catch (Exception e) {
			log.info(e);
			data.put("error", e.toString());
			throw e;
		}
		return data;
	}
}
