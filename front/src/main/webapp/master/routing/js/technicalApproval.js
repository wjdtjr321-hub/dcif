var base = {
	target:null,
	init:function(){
		base.set();
	},
	set:function(){	
		base.target=parent.base.target;
		let material="";
		let plant="";
		let revision="";
		for(var i=0;i<base.target.length;i++) {
			material+=base.target[i].material+"\n";
			plant+=base.target[i].plant+"\n";
			revision+=base.target[i].revision+"\n";
		}
		$("#material").val(material.slice(0, -1));
		$("#plant").val(plant.slice(0, -1));
		$("#revision").val(revision.slice(0, -1));
		$("#material").scroll(base.materialScroll);
		$("#plant").scroll(base.plantScroll);
		$("#revision").scroll(base.revisionScroll);
		if(sessionStorage.getItem("company") == "LBD716"){
			$("#remarkDiv").css({'height':'90px'});
			$("#userIdDiv").css({'display':'block'});
			common.getRoutingUserAuth($("#user_id"),{"type":"Technical_Approval"});
		}
	},
	approval:function(){
		for(var i=0;i<base.target.length;i++) {
			base.target[i].remark=$("#remark").val();
			if(sessionStorage.getItem("company") == "LBD716"){
				base.target[i].user_id=$("#user_id option:selected").val();
			}
		}
		var param = {
			array:JSON.stringify(base.target)
		};
		$.loading.make({ment:"처리중입니다."});		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/routingApproval/technicalApproval",
			data:param,
			success:function(json, status, res){
				try{
					if(json.error) {
					 	parent.$.alert(json.error);
					}else {
					 	parent.$.info("처리되었습니다.");
					}
				}catch(e){
					console.log(e);
				}finally{
					parent.base.load();
					parent.popup.close();
				}
			},
			error:function(e){
				console.log(e);
			} 
		});   		 
	},
	materialScroll:function(e){
		$("#plant").scrollTop($("#material").scrollTop());
		$("#revision").scrollTop($("#material").scrollTop());
	},
	plantScroll:function(e){
		$("#material").scrollTop($("#plant").scrollTop());
		$("#revision").scrollTop($("#plant").scrollTop());
	},
	revisionScroll:function(e){
		$("#material").scrollTop($("#revision").scrollTop());
		$("#plant").scrollTop($("#revision").scrollTop());
	}
}
$(document).ready(base.init);