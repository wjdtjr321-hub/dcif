var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
			,attach:true
			,attachTargetSeq:hash.get("seq")
			,attachTargetName:"/master/document/attach,/master/document/photo"
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/document/read",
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
		
		const baseData = [{
			name:"기본정보"
			,data:
			[[
				{
					title:"Document No"
					,id:"document_no"
					,type:"input"
					,width:300
					,dataType:"all"
					,must:true
					,disable:true
				},{
					title:"Type"
					,id:"document_type"
					,type:"select"
					,width:180
					,data:common.getCommonCode
					,dataParam:{"type":"document_type"}
					,dataType:"all"
					,must:true
					,disable:true
				},{
					title:"Sheet"
					,id:"sheet"
					,type:"input"
					,width:140
					,dataType:"all"
					,must:true
					,disable:true
				},{
					title:"Revision"
					,id:"revision"
					,type:"input"
					,width:100
					,dataType:"all"
					,must:true
					,disable:true
				},{
					title:"Rev 변경"
					,id:"changeRevision"
					,type:"input"
					,width:70
					,dataType:"all"
					,titleAlign:"center"
					,switch:true
					,onChange:function(obj){
						base.revisionChange();
						form.make.must($("#newRevision"),$(this).prop("checked"));
					}
				},{
					title:"변경할 Revision"
					,id:"newRevision"
					,type:"input"
					,width:130
					,dataType:"all"
					,maxLength:10
					,disable:true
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
				},{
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
			baseData[0].data[1].push({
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
			,title:"문서 수정"
			,createBtnName:"수정하기"
			,divisionType:null
			,service:"/mes/master/document/update"
			,defaultValue:{
				seq:hash.get("seq")
				,attachDelete:"delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			,formData:formData
			,attachData:attachData
			,beforeHandler:function(form){
				if($("#changeRevision").prop("checked") == true){
					if($("#revision").val().trim() == $("#newRevision").val().trim()) {
						$.alert("변경전 Revision과 다른정보를 입력해 주세요.");
						$("#newRevision").focus();
						return false;                                 
					}
				}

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
					if(json.seq) {
						hash.add({"seq":json.seq});
					}else {
						location.reload();
					}
				},500);
			},
			data:baseData
		});

		setTimeout(function(){
			base.make(data);
		},500);
	},
	make:function(data) {
		if (data.data[0].sub_project_json) {
			let subProjectData = JSON.parse(data.data[0].sub_project_json.value);
			if (subProjectData.length > 0) {
				for (let i = 0; i < subProjectData.length; i++) {
					$("#subProject").val(subProjectData[i].project_code);
					base.addSubProject();
				}
			}
		}
	},
	revisionChange:function(){
		if($("#changeRevision").prop("checked") == true){
			$("#newRevision").prop("disabled",false);
		}else{
			$("#newRevision").prop("disabled",true);
			$("#newRevision").val("");						
		}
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