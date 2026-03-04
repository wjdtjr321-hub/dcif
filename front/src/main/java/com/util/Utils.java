package com.util;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import org.springframework.stereotype.Component;

@Component
public class Utils {

    public String getLogDateForSmartFactoryApi() {
        Calendar calendar = Calendar.getInstance();
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");
        String formattedDateTime = simpleDateFormat.format(calendar.getTime());

        return formattedDateTime;
    }
	
}
