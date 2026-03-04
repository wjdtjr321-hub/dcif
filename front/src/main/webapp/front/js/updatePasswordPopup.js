var base = {
	init:function(){
		if(sessionStorage.getItem("profile") =="snk"){
			$(".ment").html("시스템 보안을 위해 비밀번호는 6개월마다 변경해야 합니다. 마지막 변경 후 6개월이 경과됐습니다.<br/> 비밀번호를 변경해 주세요.<br>비밀번호는<strong>영어, 숫자, 특수문자</strong>를 포함한 8자리 이상의 비밀번호를 사용하여야 합니다.");
		}
		$(".inputArea").keypress(function(e){
			if(e.which == "13"){
				base.load();
			}
		});
	},
	load:function(){
		var postId = parent.$("#user_id").val();
		var postPassword = parent.$("#password").val();
		var password = $("#password").val();
		var newPassword = $("#new_password").val();
		var param = {
			user_id : postId
			,password : postPassword
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/login",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					let regPass = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,20}$/;
					if(postPassword != password){
						$.alert("현재 비밀번호가 틀렸습니다.");
						return false;
					}else if(!regPass.test(newPassword)){
						$.alert("영문, 숫자, 특수기호 조합으로 8-20자리 이상 입력해주세요.");	
						return false;
					}else if($("#new_password").val() != $("#new_password_check").val()) {
						$.alert("입력한 비밀번호가 다릅니다.");
						return false;
					}else{
						base.updatepass(json.data[0].company,postId,$("#new_password").val());
						base.logout();
						parent.$.alert("다시로그인 해주십시오.");
						parent.popup.close();
					}
				}catch(e){
					console.log(e);
				}finally{
					base.logout();
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	updatepass:function(company,id,password){
		var param = {
			company:company
			,id:id
			,password:password
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/user/passwordUpdate",
			data:param,
			async:false,
			error:function(e){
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
	}
}
$(document).ready(base.init);