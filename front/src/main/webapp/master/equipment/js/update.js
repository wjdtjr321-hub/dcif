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
						,maxLength:10
						,must:true
						,disable:true
					},{
						title:"장비명"
						,id:"equipment_name"
						,type:"input"
						,width:550
						,maxLength:40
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
						,html:"<div class='projectSelect'><select class='customize' id='project'></select><button class='btn middle color blue' onclick='base.addProject()'>추가</button></div><div class='projectArea'><div class='projectMent'>Project를 추가해주세요.</div></div>"
						,inputId:"project"
						,data:common.getProject
						,help:"추가 시 해당 프로젝트의 자재만 스케줄링 됩니다."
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
			,title:"장비 수정"
			,createBtnName:"수정하기"
			,divisionType:null
			,defaultValue:{
				seq:hash.get("seq")
			}
			,service:"/mes/master/equipment/update"
			,formData:formData
			,beforeHandler:function(form){
				var projectData = new Array();
				for(var i=0;i<$(".projectArea .line").length;i++){
					var project = $(".projectArea .line").eq(i);
					var map = {
						"project_code":project.attr("project_code")
						,"project_name":project.attr("project_name")
					}
					projectData.push(map);
				}
				form.set("projectData",JSON.stringify(projectData));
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
				for(let i=0;i<projectData.length;i++){
					$("#project").val(projectData[i].project_code);
					base.addProject();
				}
			}
		}
	},
	addProject:function(){
		if($("#project").val()){
			$(".projectMent").hide();
			var line = $("<div/>").appendTo($(".projectArea")).addClass("line").attr({"project_code":$("#project").val()}).html("<span class='del' onclick='base.delProject(this)'></span>"+$("#project option:selected").text());
			$(line).attr("project_name",$("#project option:selected").text());
			$("#project option:selected").prop("disabled",true);
			$("#project").val("");
		}else{
			$.alert("Project를 선택해주세요");
			$("#project").focus();
		}
	},
	delProject:function(obj){
		var code = $(obj).parent().attr("project_code");
		$("#project option[value="+code+"]").prop("disabled",false);
		$(obj).parent().remove();
		if($(".projectArea .line").length == 0) $(".projectMent").fadeIn();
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