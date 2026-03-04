var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/equipment/read",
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
		
		const baseData = [{
				name:"기본정보"
				,data:
				[[
					{
						title:"장비코드"
						,id:"equipment_code"
						,type:"input"
						,width:250
						,must:true
					},{
						title:"장비명"
						,id:"equipment_name"
						,type:"input"
						,width:550
						,must:true
					},{
						title:"Spindle 수"
						,id:"spindle"
						,type:"input"
						,width:150
						,dataType:"int"
						,must:true
					}
				],[
					{
						title:"Remark"
						,id:"remark"
						,type:"textarea"
						,width:970
						,height:100
					}
				],[
					{
						title:"Project"
						,id:"project_customize"
						,type:"customize"
						,html:"<div class='projectArea'><div class='projectMent'>Project가 없습니다.</div></div>"
						,inputId:"project"
					}
				],[
					{
						title:"Sort"
						,id:"sort"
						,type:"input"
						,width:150
						,dataType:"int"
					}
				]]
			}
		];
		base.changeWithCompany("grid_column", {data: baseData});
		
		createForm.set({
			width:1000
			,title:"장비 조회"
			,makeType:"view"
			,divisionType:null
			,defaultValue:{
				seq:hash.get("seq")				
			}
			,service:"/mes/master/equipment/update"
			,formData:formData
			,beforeHandler:function(){
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					location.reload();
				},500);
			},
			data:baseData});
		setTimeout(function(){
			base.make(data)
		},100);
	},
	make:function(data){
		if(data.data[0].project){
			let projectData = JSON.parse(data.data[0].project.value);
			if(projectData.length > 0){
				$(".projectMent").hide();
				for(let i=0;i<projectData.length;i++){
					$("<div/>").appendTo($(".projectArea")).addClass("line").html(projectData[i].project_name);
				}
			}
		}
	},
	changeWithCompany: function(type, param, company) {
		if (company === undefined) {
			company = sessionStorage.getItem("company")
		}
		
		// grid column change
		if (type === "grid_column") {
			if (company === "LBD716") {
				if (param?.data?.length > 0 && param.data[0].data?.length > 0) {
					param.data[0].data[param.data[0].data.length - 1]?.splice(1, 1, {
						title: "임률 금액"
						, id: "piece_rate_price"
						, width: 150
						, type: "input"
						, dataType: "int"
					});
				}
			}
		}
	}
}
$(document).ready(base.init);