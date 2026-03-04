var base = {
	init:function(){
		base.set();		
	},
	setAssembly:function(){
		createForm.set({
			width:1000
			,title:"작업장 생성"
			,divisionType:null
			,service:"/mes/apsAssembly/workcenter/create"
			,beforeHandler:function(){
				if($("#ccr_flag").prop("checked") == true && createForm.list.getCount() == 0){
					$.alert("CCR일 경우 장비는 반드시 1대 이상 등록되어야 합니다.");
					$.lineEffect({target:$(".tui-grid-layer-state"),color:"#a94442",speed:300});
					return false;
				}												 
				if(base.equipmentCheck() == false) {
					$.alert("동일한 장비가 등록되어 있습니다. 수정해 주세요.");
					return false;
				}									 
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/workcenter/assemblyList"});					
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Category"
						,id:"workcenter_category"
						,type:"select"
						,width:200
						,data:common.getCommonCode
						,dataParam:{"type":"workcenter_category","value":"A"}
					},{
						title:"작업장코드"
						,id:"workct_code"
						,type:"input"
						,width:200
						,maxLength:10
						,must:true
					},{
						title:"작업장명"
						,id:"workct_nm"
						,type:"input"
						,width:550
						,maxLength:300
						,must:true
					}
				],[
					{
						title:"L/T (일)"
						,id:"lt_day"
						,type:"input"
						,width:150
						,value:1
						,dataType:"decimal"
						,point:3
						,maxLength:4					
					},{
						title:"Worktime Factor(%)"
						,id:"work_time_factor_val"
						,type:"input"
						,width:150
						,value:"100"
						,dataType:"decimal"
						,point:3    
						,maxLength:4
					}
				],[
					{
						title:"Remark"
						,id:"remark"
						,type:"textarea"
						,width:970
						,height:100
					}
				]]
			}
		]});
		//base.make();
		$("#workcenter_category").change(function(){			
			if($("#workcenter_category").val() == 'A'){
				//hash.set({"service":"master/workcenter/list"});
				createForm.reset();
				base.setAssembly();				
			}else{
				createForm.reset();
				base.set();
				//hash.set({"service":"master/workcenter/create"});
			}
		});
		
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"작업장 생성"
			,divisionType:null
			,service:"/mes/master/workcenter/create"
			,excelUpload:true
			,beforeHandler:function(){
				if($("#ccr_flag").prop("checked") == true && createForm.list.getCount() == 0){
					$.alert("CCR일 경우 장비는 반드시 1대 이상 등록되어야 합니다.");
					$.lineEffect({target:$(".tui-grid-layer-state"),color:"#a94442",speed:300});
					return false;
				}												 
				if(base.equipmentCheck() == false) {
					$.alert("동일한 장비가 등록되어 있습니다. 수정해 주세요.");
					return false;
				}									 
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/workcenter/list"});
				},500);
			},
			data:[{
				name:"기본정보"
				,id:"workcenter"
				,excelSheetMapping:[{
					title:"workcenter_equipment_seq"
					,header:"workcenter_equipment_seq"
					,id:"workcenter_equipment"
					,dataType:"int"
					,width:200
				}]
				,data:
				[[
					{
						title:"Category"
						,id:"workcenter_category"
						,type:"select"
						,width:200
						,data:common.getCommonCode
						,dataParam:{"type":"workcenter_category"}
						,dataType:"all"
						,excelValidaton:"/mes/master/common/getCommonCode"
					},{
						title:"작업장코드"
						,id:"workcenter"
						,type:"input"
						,width:200
						,maxLength:10
						,must:true
					},{
						title:"작업장명"
						,id:"name"
						,type:"input"
						,width:550
						,maxLength:300
						,must:true
					}
				],[
					{
						title:"L/T (일)"
						,id:"lead_time"
						,type:"input"
						,width:150
						,value:1
						,dataType:"decimal"
						,point:3
						,maxLength:4
					},{
						title:"CCR"
						,id:"ccr_flag"
						,type:"input"
						,titleAlign:"center"
						,switch:true
						,value:"X"
						,margin:"0 20px"
						,onChange:function(obj){
							form.make.must($("#worktime_factor"),$(this).prop("checked"));
							form.make.must($("#grouping_period"),$(this).prop("checked"));
						}
					},{
						title:"Worktime Factor(%)"
						,id:"worktime_factor"
						,type:"input"
						,width:150
						,value:"100"
						,dataType:"int"
						,maxLength:3
					},{
						title:"APS Grouping 기간(일)"
						,id:"grouping_period"
						,type:"input"
						,width:150
						,dataType:"int"
						,maxLength:4
					}
				],[
					{
						title:"Remark"
						,id:"remark"
						,type:"textarea"
						,width:970
						,height:100
					}
				]]
			},{
				name:"소속장비 관리"
				,list:true
				,id:"workcenter_equipment"
				,excelTabSheet:true // Tab은 아니지만 엑셀 업로드 시 필수가 아니기 위해 사용
				,bodyHeight:document.documentElement.offsetHeight-650
				,target:"form1"
				,columns:[
					{header:'<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>',name:'_checked', width:30,resizable: false}
					,{header:'장비명',name:'equipment_seq',resizable: false,type:"select",data:common.getEquipment,maxLength:50,must:true,focus:true,onChange:function(){$(this).closest("tr").find("input[name=spindle]").val($(this).find("option:selected").attr('spindle'));},excelValidaton:"/mes/master/equipment/read"}
					,{header:'Spindle 수',name:'spindle',resizable: false,width:90,type:"input",dataType:"int",maxLength:2,must:true}
					,{header:'삭제',name:'manage',resizable: false,width:70,type:"customize",html:"<button class='btn middle color red' onclick='createForm.list.remove(this)'>삭제</button>"}
				]
			}
		]});
		$("#workcenter_category").change(function(){
			const selectCategory = $("#workcenter_category").val();
			if($("#workcenter_category").val() == 'A'){
				//hash.set({"service":"master/workcenter/list"});
				createForm.reset();
				base.setAssembly();
			}else{
				createForm.reset();
				base.set();
				setTimeout(()=>{
					$("#workcenter_category").val(selectCategory);
				},100);
				//hash.set({"service":"master/workcenter/create"});
			}
		});
		base.make();
	},
	equipmentCheck:function(){	   
		var check = true;		   
		var array = new Array();   
		for(var i=0;i<$("select[name=equipment_seq]").length;i++ ) {
			array.push($("select[name=equipment_seq]").eq(i).val());
		}
		const set = new Set(array);
		if(set.size != array.length) {
			check = false;			  
		}		  
		return check;
	},
	make:function(){
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("장비추가");
		add.click(function(){
			createForm.list.addRow(null,"form1");
		});
	}
}
$(document).ready(base.init);