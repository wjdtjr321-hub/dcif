var base = {
	init:function(){
		if($.cookie("rememberId") != null){
			$("#rememberId").prop("checked",true);
			$("#user_id").val($.cookie("rememberId"));
		}
		$("#loginWrap").slideDown(200,'swing',function(){
			if($.cookie("rememberId") != null){
				$("#password").focus();
			}else{
				$("#user_id").focus();
			}
		});
		$(".inputArea").keypress(function(e){
			if(e.which == "13"){
				base.login();
			}
		});
		$("#findId").on("click",function(){
       		popup.create({title:"아이디 찾기",width:400,height:500,type:"content",href:"/mes/front/front/findIdPopup.html"});
    	});
    	$("#findPassword").on("click",function(){
       		popup.create({title:"비밀번호 찾기",width:400,height:500,type:"content",href:"/mes/front/front/findPasswordPopup.html"});
    	});
	},
	keyInput:function(obj){
		if(obj.value.search(/[^a-zA-Z0-9]/g, '') == 0){
			$.alert("한글은 입력하실 수 없습니다.");
		}
		obj.value = obj.value.replace(/[^a-zA-Z0-9]/g, '').replace(/(\..*)\./g, '$1');
	},
	login:function(){
		var param = {
			user_id:$("#user_id").val()
			,password:$("#password").val()
		};
		$(".loginBtn").html("<div class='loading'><div class='lds-dual-ring'></div>로그인 중입니다.</div>").prop("disabled",true);
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/login",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					let regPass = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,25}$/;
					if(json.error){
						$("#loginWrap").effect("shake",{direction:"left",distance:"5"},250,function(){
							if (!json.fail_cnt || json.fail_cnt < 0) {
								$.alert("아이디 또는 비밀번호를 다시 확인하세요.");
							} else {
								if (json.fail_cnt >= json.max_login_attempts) {
									$.alert("로그인 시도 횟수를 초과하여 계정이 잠금 되었습니다. 계정 잠금 해제를 위해서는 관리자에게 문의해 주시기를 바랍니다.", { time: 1000 * 7 });
								} else {
									$.alert("비밀번호를 " + json.fail_cnt + "회 잘못 입력하셨습니다. 계정 보안을 위해 로그인 시도 횟수를 제한하고 있습니다. " + json.max_login_attempts + "회 이상 잘못 입력하실 경우, 계정이 잠금 됩니다.", { time: 1000 * 7 });
								}
							}
							$("#user_id").focus();
							$(".loginBtn").html("LOGIN").prop("disabled",false);
						});
						return false;
					}else if(json.user_lock){
						$("#loginWrap").effect("shake",{direction:"left",distance:"5"},250,function(){
							$.alert("로그인 시도 횟수를 초과하여 계정이 잠금 되었습니다. 계정 잠금 해제를 위해서는 관리자에게 문의해 주시기를 바랍니다.");
							$("#user_id").focus();
							$(".loginBtn").html("LOGIN").prop("disabled",false);
						});
					}else if(json.reset_pass){
						$("#loginWrap").effect("shake", { direction: "left", distance: "5" }, 250, function () {
							base.company = json.company;
							popup.create({ title: "비밀번호 설정", width: 400, height: 475, type: "content", href: "/mes/front/front/resetPasswordPopup.html" });
							$.alert("관리자에 의해 비밀번호가 초기화되었습니다.<br>새로운 비밀번호를 입력해 주세요.");
							$(".loginBtn").html("LOGIN").prop("disabled",false);
						});
					}else if(res.responseJSON.change_pass){
						$("#loginWrap").effect("shake",{direction:"left",distance:"5"},250,function(){
							popup.create({title:"비밀번호 변경",width:400,height:500+55,type:"content",href:"/mes/front/front/updatePasswordPopup.html"});
							if(sessionStorage.getItem("profile") =="snk"){
								$.alert("비밀번호는 6개월마다 변경해야 합니다. 비밀번호 변경일부터 6개월이 경과 됐습니다.<br>비밀번호를 변경해 주세요.");
							}else{
								$.alert("비밀번호는 3개월마다 변경해야 합니다. 비밀번호 변경일부터 3개월이 경과 됐습니다.<br>비밀번호를 변경해 주세요.");
							}
							base.logout();
							$(".loginBtn").html("LOGIN").prop("disabled",false);
						});
					}else if(!regPass.test($("#password").val())){
						$("#loginWrap").effect("shake",{direction:"left",distance:"5"},250,function(){
							popup.create({title:"비밀번호 변경",width:400,height:500+55,type:"content",href:"/mes/front/front/updatePasswordPopup.html"});
							base.logout();
							$.alert("비밀번호는 영문, 숫자, 특수기호 각 한개이상의 조합으로 8-20자리 이상 입력해주세요.", {time: 1000*7});	
							$(".loginBtn").html("LOGIN").prop("disabled",false);
						});
					}else{
						$.toast().reset('all');
						if($("#rememberId").prop("checked") == true){
							$.cookie("rememberId",$("#user_id").val(),{ expires: 365, path: '/', secure: false});
						}else{
							$.cookie("rememberId",null,{ expires: -1, path: '/'});
						}
						$("#loginWrap").animate({"margin-top":-330},300).animate({top:-500},200);
						$("#login").delay(400).animate({width:270},200,function(){
							location.href = "/mes/";
						});
						//if(base.apiCheck() < 1 && sessionStorage.getItem("logApiKey") != null){
						if(sessionStorage.getItem("logApiKey") != null){
							//api data 저장
  							getApiData("접속",JSON.stringify(param),param.user_id);
							//base.loginApi(sessionStorage.getItem("company"),sessionStorage.getItem("logApiKey"));
						}
					}
				}catch(e){
					console.log(e);
				}finally{
					
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	apiCheck:function(){
		var result;
		$.ajax({
		    type:"POST",
			dataType:"json",
			url:"/mes/front/apiCallCheck",
			async: false,
		    success:function(json) {
		        result= json.data.count;
		    },
		    error:function(e) {
				console.log(e);
		    }
		});
		return result
	},
	loginApi:function(company_code,key){
		var param = {
		    'crtfcKey' : key,
		    'logDt' : ((new Date(+new Date() + 3240 * 10000).toISOString()).replace("T"," ")).slice(0,-1),
		    'useSe' : "접속",
		    'sysUser' : $("#user_id").val(),
		    'conectIp' : "180.210.89.30",
		    'dataUsgqty' : 0
		};
		
		$.ajax({
		    type:"POST",
		    url:"https://log.smart-factory.kr/apisvc/sendLogData.json",
		    cache:false,
		    timeout: 360000,
		    data:param,
		    dataType:"json",
		    //contentType:"application/x-www-form-urlencoded; charset=utf-8",
		    success:function(data, textStatus, jqXHR) {
		        var result = data.result;
		
				base.apiHistory(company_code,param,result,param.logDt);
		    },
		    error:function(e) {
				console.log(e);
		    }
		});
	},
	logout:function(type){
		var param = {
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/logout",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					if(type == "popup"){
						popup.create({title:"로그인",width:500,height:440,type:"content",href:"/mes/front/front/loginPopup.html"});
					}else{
						$("#leftMenuArea").animate({width:"100%"},200);
						$(".leftMenuWrap").animate({marginLeft:"30px"},{duration: 200}).animate({marginLeft:"-270px",opacity:"hide"},300,function(){
							location.href = "/mes/";
						});
						//if(base.apiCheck() < 1 && sessionStorage.getItem("logApiKey") != null){
						if(sessionStorage.getItem("logApiKey") != null){
							//api data 저장
							getApiData("종료",JSON.stringify(param));
							//base.logOutApi(sessionStorage.getItem("profile"),sessionStorage.getItem("logApiKey"));
						}
					}
				}catch(e){
					console.log(e);
				}finally{
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	logOutApi:function(company_code,key){
		var param = {
		    'crtfcKey' : key,
		    'logDt' : ((new Date(+new Date() + 3240 * 10000).toISOString()).replace("T"," ")).slice(0,-1),
		    'useSe' : "종료",
		    'sysUser' : sessionStorage.getItem("user_id"),
		    'conectIp' : "180.210.89.30",
		    'dataUsgqty' : 0
		};
		$.ajax({
		    type:"POST",
		    url:"https://log.smart-factory.kr/apisvc/sendLogData.json",
		    cache:false,
		    timeout: 360000,
		    data:param,
		    dataType:"json",
		    //contentType:"application/x-www-form-urlencoded; charset=utf-8",
		    success:function(data, textStatus, jqXHR) {
		        var result = data.result;
				base.apiHistory(company_code,param,result,param.logDt);
		    },
		    error:function(e) {
				console.log(e);
		    }
		});
	},
	apiHistory:function(company_code,request,response,create_date){
		var param = {
		    company:company_code,
			request:JSON.stringify(request),
			response:JSON.stringify(response),
			create_date:create_date
		};
		
		$.ajax({
		    type:"POST",
			dataType:"json",
			url:"/mes/front/apiHistoryCreate",
			data:param,
			async:false,
			success:function(json, status, res){
		    },
		    error:function(e) {
				console.log(e);
		    }
		});
	},
	findIdConfirm:function(name,user_id,email){
		parent.popup.close();
		popup.create({
			title:"아이디 확인"
			,width:350
			,height:140
			,type:"confirm"
			,message: name+"님 의 아이디는 <strong>"+user_id+"</strong> 입니다."
			,button:[{
				title:"<strong>해당 아이디로 로그인</strong>"
					,keyCode:13
					,handler:function(){
						$("#user_id").val(user_id);
						popup.close();
					}
					,cssClass:"btn middle"
				},{
					title:"<strong>비밀번호 찾기</strong>"
					,keyCode:27
					,handler:function(){
						popup.close();
						popup.create({title:"비밀번호 찾기",width:400,height:500,type:"content",href:"/mes/front/front/findPasswordPopup.html?user_id="+user_id+"&user_name="+name+"&email="+email});
					}
					,cssClass:"btn middle"
				}					
			]
		});
	},
	findPassWordConfirm:function(name,email){
		parent.popup.close();
		popup.create({
			title:"비밀번호 찾기"
			,width:350
			,height:170
			,type:"confirm"
			,message: name+"님 의 <strong>"+email+"</strong>로 임시 비밀번호가 발송 되었습니다."
			,button:[{
				title:"<strong>확인</strong>"
					,keyCode:13
					,handler:function(){
						popup.close();
					}
					,cssClass:"btn middle"
				}			
			]
		});
	}
}
$(document).ready(base.init);