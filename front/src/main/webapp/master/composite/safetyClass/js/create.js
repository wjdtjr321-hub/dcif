var base = {
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"Safety Class 생성"
			,divisionType:null
			,service:"/mes/master/safetyClass/create"
			,beforeHandler:function(){
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/composite/safetyClass/list"});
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
						,maxLength:50
						,dataType:"all"
						,must:true
					},
					{
						title:"내용"
						,id:"desc"
						,type:"input"
						,width:760
						,maxLength:300
						,dataType:"all"
						,must:true
					}
				]]
			}
		]});
	}
}
$(document).ready(base.init);