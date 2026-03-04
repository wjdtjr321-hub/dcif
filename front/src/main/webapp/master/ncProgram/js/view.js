var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
			,attach:true
			,attachTargetSeq:hash.get("seq")
			,attachTargetName:"/master/ncProgram/attach"
		    ,nc_pgm_no:hash.get("nc_pgm_no")
		    ,nc_class:hash.get("nc_class")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/ncProgram/read",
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
			,title:"NC Program 조회"
			,makeType:"view"
			,divisionType:null
			,service:"/mes/master/ncProgram/update"
			,formData:formData
			,attachData:attachData
			,defaultValue:{
				seq:hash.get("seq")
				,attachDelete:"delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			,beforeHandler:function(form){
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
						title:"NC Program Number"
						,id:"nc_pgm_no"
						,type:"input"
						,width:480
						,must:true
						,maxLength:50
					},{
						title:"Class"
						,id:"nc_class"
						,type:"select"
						,width:110
						,dataType:"all"
						,must:true
					},{
						title:"의뢰내용"
						,id:"request_note"
						,type:"textarea"
						,width:970
						,height:75
					},{
						title:"형상정보"
						,id:"configuration_info"
						,type:"textarea"
						,width:970
						,height:75
					}				
				]]
			},{
				name:"고객 제공 Data Set 정보"
				,data:
				[[
					{
						title:"Part No"
						,id:"part_no"
						,type:"input"
						,width:235
						,maxLength:50
					},{
						title:"Part Name"
						,id:"part_name"
						,type:"input"
						,width:235
					},{
						title:"고객 Program No"
						,id:"customer_pgm_no"
						,type:"input"
						,width:235
						,maxLength:50
					},{
						title:"Project"
						,id:"project_name"
						,width:235
						,type:"input" 
						// ,dataType:"all"
						// ,data:common.getProject
						// ,excelValidaton:"/mes/master/project/readCode"
					},{
						title:"DWG/MBD Set Name"
						,id:"dwg_set_name"
						,type:"input"
						,width:970
						,maxLength:50
					},{
						title:"DWG/MBD Revision"
						,id:"dwg_revision"
						,type:"input"
						,width:155
						,maxLength:10
					},{
						title:"PL Revision"
						,id:"pl_revision"
						,type:"input"
						,width:155
						,maxLength:10
					},{
						title:"PIT No"
						,id:"pit_no"
						,type:"input"
						,width:150
						,maxLength:50
					},{
						title:"PIT Revision"
						,id:"pit_revision"
						,type:"input"
						,width:155
						,maxLength:10
					},{
						title:"CIS No"
						,id:"cis_no"
						,type:"input"
						,width:155
					},{
						title:"CIS Revision"
						,id:"cis_revision"
						,type:"input"
						,width:150
						,maxLength:10
					}				
				]]
			},{
				name:"NC Program 정보"
				,data:
				[[
					{
						title:"NC Revision"
						,id:"nc_revision"
						,type:"input"
						,width:155
						,maxLength:10
					},{
						title:"Program Revision"
						,id:"pgm_revision"
						,type:"input"
						,width:155
						,maxLength:10
					},{
						title:"MJS Revision"
						,id:"mjs_revision"
						,type:"input"
						,width:150
						,maxLength:10
					},{
						title:"NC Catia Data Set"
						,id:"nc_catia_data_set"
						,type:"input"
						,width:155
						,maxLength:50
					},{
						title:"NC Machine"
						,id:"nc_machine"
						,type:"input"
						,width:155
						,maxLength:10
					},{
						title:"적용공정"
						,id:"apply_op"
						,type:"input"
						,dataType:"int"
						,width:150
						,maxLength:5
					},{
						title:"Programmer"
						,id:"programmer"
						,type:"input"
						,width:150
						,maxLength:20
					},{
						title:"Program Date"
						,id:"pgm_date"
						,type:"date"
						,dataType:"date"
						,format:"yy/mm/dd"
					},{
						title:"ME"
						,id:"me"
						,type:"input"
						,width:134
						,maxLength:50
					},{
						title:"ME 부서"
						,id:"me_department"
						,type:"input"
						,width:155
						,maxLength:25
					},{
						title:"QC"
						,id:"qc"
						,type:"input"
						,width:129
						,maxLength:50
					},{
						title:"QC Date"
						,id:"qc_date"
						,type:"date"
						,dataType:"date"
						,format:"yy/mm/dd"
					},{
						title:"Source Data"
						,id:"src_data"
						,type:"input"
						,width:645
						,maxLength:50
					},{
						title:"Source Revision"
						,id:"src_revision"
						,type:"input"
						,width:129
					},{
						title:"Approval Date"
						,id:"approval_date"
						,type:"date"
						,dataType:"date"
						,format:"yy/mm/dd"
					},{
						title:"생성자"
						,id:"creator_name"
						,type:"input"
						,width:155
						,disable:true
					},{
						title:"생성일"
						,id:"create_date"
						,type:"input"
						,width:155
						,disable:true
					},{
						title:"최종 변경자"
						,id:"udt_user_name"
						,type:"input"
						,width:150
						,disable:true
					},{
						title:"최종 변경일"
						,id:"udt_dtm"
						,type:"input"
						,width:155
						,disable:true
					}
				],[
					{
						title:"첨부파일"
						,id:"attach"
						,type:"attach"
						,width:480
						,height:240
						,multiple:true
						,immediate:false
						,row:6
						,path:"/master/ncProgram/"
						,targetName:"/master/ncProgram/attach"
						,accept:"*.*"
					}
				]]
			}
		]});
		setTimeout(function(){
			base.make(data);
		},100); 
	},
	make:function(data){
		$("#nc_class").html("<option value=''><option value='NC'>NC</option></option><option value='CMM'>CMM</option>");
		$("#nc_class").val(data.data[0].nc_class);
	}
}
$(document).ready(base.init);