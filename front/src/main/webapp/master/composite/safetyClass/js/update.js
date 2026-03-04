var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
			,attach:true
			,attachTargetSeq:hash.get("seq")
			,attachTargetName:"/master/safetyClass/attach"
		};
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/safetyClass/read",
			data:param,
			success:function(json, status, res){
				try{
					base.set(json);
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}
		});
	},
	set:function(data){
		var formData = data.data;
		var attachData = data.files;
		createForm.set({
			width:1000
			,title:"Safety Class 수정"
			,createBtnName:"수정하기"
			,divisionType:null
			,service:"/mes/master/safetyClass/update"
			,defaultValue:{
				seq:hash.get("seq")
				,attachDelete:"delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			,formData:formData
			,attachData:attachData
			,beforeHandler:function(){
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					location.reload();
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Safety Class"
						,id:"safe_class"
						,type:"input"
						,width:200
						,dataType:"all"
						,maxLength:50
						,must:true
						,disable:true
					},
					{
						title:"내용"
						,id:"desc"
						,type:"input"
						,width:760
						,maxLength:50
						,dataType:"all"
						,must:true
					}
				]]
			}
		]});
	}
}
$(document).ready(base.init);