var base = {
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"Cycle Spec"
			,divisionType:null
			,service:"/mes/master/cyclespec/create"
			,beforeHandler:function(){
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/composite/cyclespec/list"});
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Cycle Spec"
						,id:"cyclespec"
						,type:"input"
						,width:300
						,maxLength:50
						,dataType:"all"
						,must:true
					},
					{
						title:"MTIME"
						,id:"mtime"
						,type:"input"
						,width:250
						,maxLength:50
						,dataType:"int"
						,must:true
					}
				]]
			}
		]});
	}	
}
$(document).ready(base.init);