<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@page import="java.util.Enumeration"%>
<%@ page contentType="text/html; charset=utf-8" %>
<!doctype html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=0.8">
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="-1">
<meta name="robots" content="index,nofollow"/>
<title>${title}</title>
<link rel="stylesheet" href="/mes/front/common/css/style.css">
<link rel="stylesheet" href="/mes/front/common/css/ui.css">
<link rel="stylesheet" href="/mes/front/common/css/font.css">
<link rel="stylesheet" href="/mes/front/common/css/button.css">
<link rel="stylesheet" href="/mes/front/common/css/jquery.scrollbar.css">
<link rel="stylesheet" href="/mes/front/common/css/jquery-ui.min.css">
<link rel="stylesheet" href="/mes/front/common/css/jquery.toast.css">
<link rel="stylesheet" href="/mes/front/front/css/main.css">
<link rel="stylesheet" href="/mes/front/common/css/tui-grid.css">
<link rel="stylesheet" href="/mes/front/common/css/ui.popup.css">
<link rel="stylesheet" href="/mes/front/common/css/ui.search.css">
<link rel="stylesheet" href="/mes/front/common/css/jquery.paging.css">
<link rel="stylesheet" href="/mes/front/common/css/file.css">
<link rel="stylesheet" href="/mes/front/common/css/ui.create.css">
<link rel="stylesheet" href="/mes/front/common/css/ui.list.css">
<link rel="stylesheet" href="/mes/front/common/css/tui-date-picker.min.css">
<script type="text/javascript" src="/mes/front/common/js/jquery-3.2.1.min.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery-ui.min.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery.ui.touch-punch.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery.cookie.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery.scrollbar.min.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery.toast.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery.scannerdetection.js"></script>
<script type="text/javascript" src="/mes/front/common/js/tui-grid.js"></script>
<script type="text/javascript" src="/mes/front/common/js/jquery.paging.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.popup.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.search.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.form.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.list.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.create.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.dialog.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.excel.js"></script>
<script type="text/javascript" src="/mes/front/common/js/xlsx.full.min.js"></script>
<script type="text/javascript" src="/mes/front/common/js/FileSaver.js"></script>
<script type="text/javascript" src="/mes/front/common/js/ui.js"></script>
<script type="text/javascript" src="/mes/front/common/js/file.js"></script>
<script type="text/javascript" src="/mes/front/common/js/common.js"></script>
<script type="text/javascript" src="/mes/front/common/js/tui-date-picker.min.js"></script>
<script type="text/javascript" src="/mes/front/front/js/main.js"></script>
<script type="text/javascript" src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>
<script src="https://kit.fontawesome.com/3e5a2ad5ac.js" crossorigin="anonymous"></script>
<script type="text/javascript">
	//sessionStorage setItem
	if(sessionStorage.length > 0) {
		sessionStorage.clear();
	}
	<%
	Enumeration<String> e = session.getAttributeNames();

	while (e.hasMoreElements()) {
		String attributeName = (String) e.nextElement();
		String attributeValue = (String) session.getAttribute(attributeName);
	%>
	//console.log("session.attr / <%=attributeName%> : <%=attributeValue%>");
	sessionStorage.setItem('<%=attributeName%>', '<%=attributeValue%>');
	<%
	}
	%>
	sessionStorage.setItem("profile", "${profile}");
	sessionStorage.setItem("logApiIp", "${logApiIp}");
	sessionStorage.setItem("logApiKey", "${logApiKey}");
	sessionStorage.setItem("logApiUrl", "${logApiUrl}");
	sessionStorage.setItem("domainCode", "${domainCode}");
</script>
</head>
<body>
	<div id="wrap">
		<div id="leftMenuArea">
			<div class="leftMenuWrap">
				<div class="logoArea">
					<c:choose>
    				<c:when test="${profile eq 'forex'}">
   						<div class="mainLogo_forex"></div>
    				</c:when>
    				<c:when test="${profile eq 'snk'}">
						<div class="mainLogo_snk"></div>
    				</c:when>
					<c:when test="${profile eq 'soosung'}">
						<div class="mainLogo_soosung"></div>
    				</c:when>
					<c:when test="${profile eq 'soosunghm'}">
						<div class="mainLogo_soosunghm"></div>
    				</c:when>
					<c:when test="${profile eq 'dongyoung'}">
						<div class="mainLogo_dongyoung"></div>
    				</c:when>
					<c:when test="${profile eq 'laco'}">
						<div class="mainLogo_laco"></div>
    				</c:when>
					<c:when test="${profile eq 'namyang'}">
						<div class="mainLogo_namyang"></div>
    				</c:when>
					<c:when test="${profile eq 'joil'}">
						<div class="mainLogo_joil"></div>
    				</c:when>
					<c:when test="${profile eq 'samwoo'}">
						<div class="mainLogo_samwoo"></div>
    				</c:when>
    				<c:when test="${profile eq 'kst'}">
						<div class="mainLogo_kst"></div>
    				</c:when>
					<c:when test="${profile eq 'samheung'}">
						<div class="mainLogo_samheung"></div>
    				</c:when>
					<c:when test="${profile eq 'daeshin'}">
						<div class="mainLogo_daeshin"></div>
    				</c:when>
					<c:when test="${profile eq 'stem'}">
						<div class="mainLogo_stem"></div>
    				</c:when>
					<c:when test="${profile eq 'kci'}">
						<div class="mainLogo_kci"></div>
    				</c:when>
					<c:when test="${profile eq 'cotec'}">
						<div class="mainLogo_cotec"></div>
    				</c:when>
    				<c:when test="${profile eq 'aerocotec'}">
						<div class="mainLogo_aerocotec"></div>
    				</c:when>
    				<c:when test="${profile eq 'lakwoo'}">
						<div class="mainLogo_lakwoo"></div>
    				</c:when>
    				<c:when test="${profile eq 'dstmc'}">
						<div class="mainLogo_dstmc"></div>
    				</c:when>
    				<c:when test="${profile eq 'attech'}">
						<div class="mainLogo_attech"></div>
    				</c:when>
    				<c:when test="${profile eq 'dhacm'}">
    					<script type="text/javascript" src="/mes/front/jigtool/common/jigtool.js"></script>
						<div class="mainLogo_dhacm"></div>
    				</c:when>
    				<c:when test="${profile eq 'nakwon'}">
						<div class="mainLogo_nakwon"></div>
    				</c:when>
    				<c:otherwise>
						<div class="mainLogo_default"></div>
    				</c:otherwise>
					</c:choose>
					<c:choose>
						<c:when test="${fn:contains(domainCode, 'local')}">
							<c:choose>
								<c:when test="${company eq 'L33130'}">
									<script type="text/javascript" src="/mes/front/jigtool/common/jigtool.js"></script>
								</c:when>
							</c:choose>
							<div class="subLogo" onclick="window.location.href='http://localhost:8090/main/forexaero';"></div>
						</c:when>
						<c:when test="${fn:contains(domainCode, 'dev')}">
							<div class="subLogo" onclick="window.location.href='http://dev-dccs.skyverse.kr/main/${fn:split(domainCode,'-')[1]}/';"></div>
						</c:when>
						<c:otherwise>
							<div class="subLogo" onclick="window.location.href='http://www.skyverse.kr/main/${domainCode}/';"></div>
						</c:otherwise>
					</c:choose>
				</div>
				<!-- <div class="calendarArea" id="datepicker"></div> -->
				<div class="mainMenuArea arrowWrap" id="mainMenuArea">
					<h1><span class='menuName'></span><span class='arrow'></span></h1>
					<div class="menuDropDown"></div>
				</div>
				<div class="subMenuArea scrollbar-inner">
					<div class="subMenuInner"></div>
				</div>
				<div class="menuSetup">모두열기 모두닫기</div>
			</div>
		</div>
		<div id="mainContentArea">
			<div id="mainHistoryArea">
				<a class="menu-trigger">
					<!-- <span></span>
					<span></span>
					<span></span> -->
				</a>
				<span>
					<%--<span class="userInfo userInfo1"><a onclick="main.fnSRPopOld('<%=session.getAttribute("name")%>')"  style="right: 180px;">오류신고_old</a></span>--%>
					<span class="userInfo userInfo0" style="visibility: hidden;"><a onclick="main.manualPop()">매뉴얼</a></span>
					<span class="userInfo userInfo1"><a onclick="main.fnSRPop()">오류신고</a></span>
					<span class="userInfo userInfo2"><strong><%=session.getAttribute("name")%></strong>님 안녕하세요. <a onclick="main.logout()" >로그아웃 <i class="fa-solid fa-right-from-bracket"></i></a><!--<a onclick="main.checkLoginSession()">test</a>--></span>
				</span>
			<!--
				<div class="tab"><span>a</span></div>
				<div class="tab"><span>a</span></div>
				<div class="tab on"><span>a</span></div>
				<div class="tab"><span>a</span></div>
				<div class="tab"><span>a</span></div>
				<div class="tab"><span>a</span></div>
				<div class="tab"><span>a</span></div>
			-->
			</div>
			<div id="mainTitleArea">
				<h1></h1>
			</div>
			<div id="mainContent" class="mainContent scrollbar-inner">
			</div>
		</div>
		<div id="mainStatusArea"></div>
	</div>
</body>
</html>
