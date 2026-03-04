<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>BOM 파일 업로드</title>
<link rel="stylesheet" href="/common/css/index.css">
</head>
<body>
    <div>
        <form action="/mes/master/bom/v1.0/put" method="post" enctype="multipart/form-data">
            <h1>BOM 파일 업로드</h1>
            <input width="300px" height="300px" id="upload" type="file" name="upload" />
            <br/>
            <br/>
            <label>Project Code</label>
            <input id="project_code" name="project_code" width="400px" type="text" />
            <br/>
            <br/>
            <label>company</label>
            <input id="company_code" name="company_code" width="300px" type="text" />
            <br/>
            <br/>
            <input type="submit"/>
        </form>
    </div>
</body>
</html>