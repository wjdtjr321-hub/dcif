var base = {
	init:function(){
		base.load();
	},
	load:function(){
		$("#wrap").append(parent.main.noticeMent);
	},
	ignoreNoticeForToday:function(){
		var param = {
			user_id :sessionStorage.getItem("user_id"),
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/front/noticeViewDateUpdate",
			data:param,
			async:false,
			success:function(json, status, res){
				try{
					if(json.error){
						console.log(json.error);
					}
					parent.popup.close();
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