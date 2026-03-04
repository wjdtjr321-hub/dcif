var base = {
	init:function(){
		base.set();
	},
	set:function(){
		const data = [{
			name:"기본정보"
			,excelSheetHidden:[{
				title:"생성자ID"
				,header:"생성자ID"
				,id:"id"
				,width:200
				,must:true
				,excelValidaton:"/mes/master/user/read"
			}]
			,data:[[
				{
					title:"Document No"
					,id:"document_no"
					,type:"input"
					,width:310
					,dataType:"all"
					,maxLength:100
					,must:true
				},{
					title:"Type"
					,id:"document_type"
					,type:"select"
					,width:200
					,data:common.getCommonCode
					,dataParam:{"type":"document_type"}
					,dataType:"all"
					,must:true
					,excelValidaton:"/mes/master/common/getCommonCode"
				},{
					title:"Sheet"
					,id:"sheet"
					,type:"input"
					,width:210
					,maxLength:10
					,dataType:"all"
					,must:true
				},{
					title:"Revision"
					,id:"revision"
					,type:"input"
					,width:220
					,maxLength:10
					,dataType:"all"
					,must:true
					,upper:true
					// ,notKor:true
				}							
			],[
				{
					title:"Project"
					,id:"project_code"
					,type:"select"
					,width:(sessionStorage.getItem("company")=='L02460'?210:580)
					,data:common.getProject
					,dataType:"all"
					,must:true
					,excelValidaton:"/mes/master/project/readCode"
				},					{
					title:"Customer Revision"
					,id:"customer_revision"
					,type:"input"
					,width:200
					,maxLength:50
					,dataType:"all"
				},{
					title:"만료일"
					,id:"expiration_date"
					,type:"date"
					,dataType:"date"
					,format:"yy/mm/dd"
				}    
			],[
				{
					title:"Name"
					,id:"document_name"
					,type:"input"
					,width:970
					,maxLength:300
					,dataType:"all"
				} 
			],[
				{
					title:"Remark"
					,id:"remark"
					,type:"input"
					,width:970
					,dataType:"all"
				}
			],[
				{
					title:"첨부파일"
					,id:"attach"
					,type:"attach"
					,width:970
					,height:180
					,multiple:true
					,immediate:false
					,row:4
					,path:"/master/document/"
					,targetName:"/master/document/attach"
					,accept:"*.*"
				}
			]]
		}];

		if (sessionStorage.getItem("company") === "L02460") {
			data[0].data[1].push({
				title: "Sub Project"
				, id: "sub_project_customize"
				, type: "customize"
				, html: "<div class='subProjectSelect'><select class='customize' id='subProject'></select><button class='btn middle color blue' onclick='base.addSubProject()'>추가</button></div><div class='subProjectArea'><div class='subProjectMent'>Sub Project를 추가해주세요.</div></div>"
				, inputId: "subProject"
				, data: common.getProject
				// , help: "Sub Project."
			});
		}

		createForm.set({
			width:1000
			,title:"문서 생성"
			,divisionType:null
			,service:"/mes/master/document/create"
			,excelUpload:true
			,beforeHandler:function(form){
				let subProjectData = new Array();
				for (let i = 0; i < $(".subProjectArea .line").length; i++) {
					let subProject = $(".subProjectArea .line").eq(i);
					let map = {
						"project_code": subProject.attr("project_code")
						, "project_name": subProject.attr("project_name")
					}
					subProjectData.push(map);
				}
				form.set("subProjectData", JSON.stringify(subProjectData));
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/document/list"});
				},500);
			},
			data:data
		});
	},
	addSubProject: function () {
		if ($("#subProject").val()) {
			$(".subProjectMent").hide();
			var line = $("<div/>").appendTo($(".subProjectArea")).addClass("line").attr({ "project_code": $("#subProject").val() }).html("<span class='del' onclick='base.delSubProject(this)'></span>" + $("#subProject option:selected").text());
			$(line).attr("project_name", $("#subProject option:selected").text());
			$("#subProject option:selected").prop("disabled", true);
			$("#subProject").val("");
		} else {
			$.alert("Sub Project를 선택해주세요");
			$("#subProject").focus();
		}
	},
	delSubProject: function (obj) {
		var code = $(obj).parent().attr("project_code");
		$("#subProject option[value=" + code + "]").prop("disabled", false);
		$(obj).parent().remove();
		if ($(".subProjectArea .line").length == 0) $(".subProjectMent").fadeIn();
	}
}
$(document).ready(base.init);
