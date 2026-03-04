var base = {
	init:function(){
		$(".inputArea").keypress(function(e){
			if(e.which == "13"){
				base.load();
			}
		});
	},
	load:function(){
		var userName = $("#user_name").val();
		var userMail = $("#user_mail").val();
		var param = {
			name : userName
			,email : userMail
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/findId",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					if(json.error){
						if(!param.name){
							$.alert("이름을 입력해 주세요");
						}
						else if(!param.email){
							$.alert("E-Mail을 입력해 주세요");
						}else{
							$.alert("일치 하는 사용자가 없습니다.");
						}
						return false;
					}else{
						parent.base.findIdConfirm(param.name,json.data[0].user_id,param.email);
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	}
}
$(document).ready(base.init);