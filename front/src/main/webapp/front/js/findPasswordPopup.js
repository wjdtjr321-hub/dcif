var base = {
	async:false,
	user_id:urlParam.get("user_id"),
	user_name:urlParam.get("user_name"),
	email:urlParam.get("email"),
	init:function(){
		$(".inputArea").keypress(function(e){
			if(e.which == "13"){
				base.load();
			}
		});
		$("#user_name").val(base.user_name);
		$("#user_id").val(base.user_id);
		$("#user_mail").val(base.email);
	},
	load:function(){
		$(".findPasswordBtn").html("<div class='loading'><div class='lds-dual-ring'></div>정보 확인 중입니다.</div>").prop("disabled",true);
		var userId = $("#user_id").val();
		var userName = $("#user_name").val();
		var userMail = $("#user_mail").val();
		var randomStr = Math.random().toString(36).substring(2, 10);
		var param = {
			user_id:userId
			,name:userName
			,email:userMail
			,password:randomStr
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/findPassword",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					if(json.error){
						if(!userName){
							$.alert("이름을 입력해 주세요");
						}else if(!user_id){
							$.alert("ID를 입력해 주세요");
						}
						else if(!userMail){
							$.alert("E-Mail을 입력해 주세요");
						}else{
							$.alert("일치 하는 사용자가 없습니다.");
						}
						$(".findPasswordBtn").html("비밀번호 찾기").prop("disabled",false);
						return false;
					}else{
						base.sendEmail(param.password,param.name,param.email);
						$(".findPasswordBtn").html("비밀번호 찾기").prop("disabled",false);
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	sendEmail:function(password,name,email){
		var param = {
			password:password,
			name:name,
			email:email
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/mail/send",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					if(json.error){
						return false;
					}else{
						parent.base.findPassWordConfirm(param.name,param.email);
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
	
}
$(document).ready(base.init);