var base = {
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"NC Program 생성"
			,divisionType:null
			,service:"/mes/master/ncProgram/create"
			,excelUpload:true
			,excelCombineSheet:true
			,beforeHandler:function(form){
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/ncProgram/list"});
				},500);
			}
			,restoreHandler:function(json){
				setTimeout(function(){
					base.restore(json);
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
						,upper:true
					},{
						title:"Class"
						,id:"nc_class"
						,type:"select"
						,width:110
						,dataType:"all"
						,data:common.getCommonCode
						,dataParam:{"type":"nc_class"}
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
						,maxLength:30
					},{
						title:"고객 Program No"
						,id:"customer_pgm_no"
						,type:"input"
						,width:235
						,maxLength:50
					},{
						title:"Project"
						,id:"project_code"
						,width:235
						,type:"select" 
						,dataType:"all"
						,data:common.getProject
						,excelValidaton:"/mes/master/project/readCode"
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
						,maxLength:10
					},{
						title:"Approval Date"
						,id:"approval_date"
						,type:"date"
						,dataType:"date"
						,format:"yy/mm/dd"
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
		base.make();
	},
	findProgramNumber:function(){
		popup.create({title:"NC Program 검색",width:800,height:700,type:"content",href:"/mes/front/master/common/findProgramNumber.html"});
	},
	make:function(){
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("NC Program 가져오기");
		add.click(function(){
			base.findProgramNumber();
			$($("input[name=component]")[$("input[name=component]").length-1]).css({'cursor':'pointer','box-shadow':'inset 0 1px 2px hsl(0deg 0% 4% / 6%) !important','border-bottom': '1px solid #D0D0D0 !important','border-right': '1px solid #D0D0D0 !important','border-left': '1px solid #A0A0A0 !important','border-top': '1px solid #A0A0A0 !important','background-position': 'calc(100% - 5px) center','background-repeat':'no-repeat','background-image':'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAMAAABhEH5lAAAASFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACrhKybAAAAGHRSTlMAf0AEbRxhc1sYFA8IeE06KGhVUD0wDB9AMjuyAAAAa0lEQVQY07WNXQ6AIAyDV+cGAgL+3/+mEsGEA+j3sHVNm9EfHGrs1LSPMV6UsCVF85yqZsZepNquNsGVmUy9WETOgFzktrwB4KDVZLdjaCnvPVNYgXmZhXqCBLbVc2PlaVjDZZ1Dpf2iT7kBNCkDKn95YuEAAAAASUVORK5CYII=)'});
		});
	},
	selectProgramNumber:function(data){
		$("#nc_class").val(data["nc_class"]);
		$("#project_code").val(data["project_code"]);
		$("#part_no").val(data["part_no"]);
		$("#part_name").val(data["part_name"]);
		$("#customer_pgm_no").val(data["customer_pgm_no"]);
		$("#dwg_set_name").val(data["dwg_set_name"]);
		$("#dwg_revision").val(data["dwg_revision"]);
		$("#pl_revision").val(data["pl_revision"]);
		$("#pit_no").val(data["pit_no"]);
		$("#pit_revision").val(data["pit_revision"]);
		$("#cis_no").val(data["cis_no"]);
		$("#cis_revision").val(data["cis_revision"]);
		$("#nc_revision").val(data["nc_revision"]);
		$("#pgm_revision").val(data["pgm_revision"]);
		$("#mjs_revision").val(data["mjs_revision"]);
		$("#nc_catia_data_set").val(data["nc_catia_data_set"]);
		$("#nc_machine").val(data["nc_machine"]);
		$("#apply_op").val(data["apply_op"]);
		$("#programmer").val(data["programmer"]);
		$("#pgm_date").val(data["pgm_date"]);
		$("#me").val(data["me"]);
		$("#me_department").val(data["me_department"]);
		$("#qc").val(data["qc"]);
		$("#qc_date").val(data["qc_date"]);
		$("#src_data").val(data["src_data"]);
		$("#src_revision").val(data["src_revision"]);
		$("#approval_date").val(data["approval_date"]);
	}
	
}
$(document).ready(base.init);
