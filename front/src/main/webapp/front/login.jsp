<%@ page contentType="text/html; charset=utf-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!doctype html>
<html>

<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=0.8">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<meta name="robots" content="index,nofollow" />
	<title>${title}</title>
	<link rel="stylesheet" href="/mes/front/common/css/style.css">
	<link rel="stylesheet" href="/mes/front/common/css/ui.css">
	<link rel="stylesheet" href="/mes/front/common/css/font.css">
	<link rel="stylesheet" href="/mes/front/common/css/button.css">
	<link rel="stylesheet" href="/mes/front/common/css/jquery.scrollbar.css">
	<link rel="stylesheet" href="/mes/front/common/css/ui.popup.css">
	<link rel="stylesheet" href="/mes/front/common/css/jquery-ui.min.css">
	<link rel="stylesheet" href="/mes/front/common/css/jquery.toast.css">
	<link rel="stylesheet" href="/mes/front/front/css/login.css">
	<script type="text/javascript" src="/mes/front/common/js/jquery-3.2.1.min.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/jquery-ui.min.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/jquery.cookie.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/jquery.scrollbar.min.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/ui.popup.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/jquery.toast.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/ui.js"></script>
	<script type="text/javascript" src="/mes/front/common/js/common.js"></script>
	<script type="text/javascript" src="/mes/front/front/js/login.js"></script>
	<script type="text/javascript">
		sessionStorage.setItem("profile", "${profile}");
		sessionStorage.setItem("logApiIp", "${logApiIp}");
		sessionStorage.setItem("logApiKey", "${logApiKey}");
		sessionStorage.setItem("logApiUrl", "${logApiUrl}");
	</script>
</head>

<body>
	<div id="wrap">
		<div id="login">
			<div id="loginWrap">
				<div class="logoArea"></div>
				<div class="loginArea">
					<c:choose>
						<c:when test="${profile eq 'forex'}">
							<div class="mentArea_forex"></div>
						</c:when>
						<c:when test="${profile eq 'snk'}">
							<div class="mentArea_snk"></div>
						</c:when>
						<c:when test="${profile eq 'soosung'}">
							<div class="mentArea_soosung"></div>
						</c:when>
						<c:when test="${profile eq 'soosunghm'}">
							<div class="mentArea_soosung"></div>
						</c:when>
						<c:when test="${profile eq 'dongyoung'}">
							<div class="mentArea_dongyoung"></div>
						</c:when>
						<c:when test="${profile eq 'laco'}">
							<div class="mentArea_laco"></div>
						</c:when>
						<c:when test="${profile eq 'namyang'}">
							<div class="mentArea_namyang"></div>
						</c:when>
						<c:when test="${profile eq 'joil'}">
							<div class="mentArea_joil"></div>
						</c:when>
						<c:when test="${profile eq 'samwoo'}">
							<div class="mentArea_samwoo"></div>
						</c:when>
						<c:when test="${profile eq 'kst'}">
							<div class="mentArea_kst"></div>
						</c:when>
						<c:when test="${profile eq 'samheung'}">
							<div class="mentArea_samheung"></div>
						</c:when>
						<c:when test="${profile eq 'daeshin'}">
							<div class="mentArea_daeshin"></div>
						</c:when>
						<c:when test="${profile eq 'stem'}">
							<div class="mentArea_stem"></div>
						</c:when>
						<c:when test="${profile eq 'kci'}">
							<div class="mentArea_kci"></div>
						</c:when>
						<c:when test="${profile eq 'cotec'}">
							<div class="mentArea_cotec"></div>
						</c:when>
						<c:when test="${profile eq 'aerocotec'}">
							<div class="mentArea_aerocotec"></div>
						</c:when>
						<c:when test="${profile eq 'lakwoo'}">
							<div class="mentArea_lakwoo"></div>
						</c:when>
						<c:when test="${profile eq 'dstmc'}">
							<div class="mentArea_dstmc"></div>
						</c:when>
						<c:when test="${profile eq 'attech'}">
							<div class="mentArea_attech"></div>
						</c:when>
						<c:when test="${profile eq 'dhacm'}">
							<div class="mentArea_dhacm"></div>
						</c:when>
						<c:when test="${profile eq 'nakwon'}">
							<div class="mentArea_nakwon"></div>
						</c:when>
						<c:otherwise>
							<div class="mentArea_default"></div>
						</c:otherwise>
					</c:choose>
					<div class="inputArea">
						<div><input type="text" id="user_id" placeholder="USER ID" oninput="base.keyInput(this)"
								autocomplete="off"></div>
						<div><input type="password" id="password" placeholder="PASSWORD"></div>
					</div>
					<div class="rememberArea">
						<label class="switch">
							<input type="checkbox" class="switch-input" id="rememberId">
							<span class="switch-label" data-on="On" data-off="Off"></span>
							<span class="switch-handle"></span>
						</label>
						<label class="rememberMent" for="rememberId">아이디 기억하기</label>
						<label class="findMent" id="findPassword">비밀번호 찾기</label>
						<label class="findMent" id="findId">아이디 찾기</label>
					</div>
					<div class="btnArea">
						<button type="submit" onclick="base.login()" class="loginBtn">LOGIN</button>
					</div>
				</div>
				<div class="logBtmText">
					<img src="/mes/front/common/img/common/img_slogan.png" alt="Together to the sky">
				</div>
			</div>
		</div>
	</div>
</body>

</html>