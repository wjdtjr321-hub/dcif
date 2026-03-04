var base = {
	leadTimeData:{},
	leadTimeEquipmentData:{},
	targetTr:null,
	change_no:null,
	routing_seq:null,
	routing_revision:null,
	assignData:null,
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1100
			,title:"Routing 신규생성"
			,divisionType:null
			,service:"/mes/master/routing/create"
			,excelUpload:true
			,defaultValue:{
				status:"C"
				,active_flag:"X"
			}
			,beforeHandler:function(form){
				if(base.gopCheck() == false) {
					$.alert("같은 GOP를 여러 범위에서 사용할 수 없습니다.");
					return false;
				}
				form.append("leadTimeData",JSON.stringify(base.leadTimeData));
				form.append("leadTimeEquipmentData",JSON.stringify(base.leadTimeEquipmentData));
				form.set("listData",JSON.stringify(base.getAllData()));							
				if(base.change_no){
					form.append("change_no",base.change_no);
				}
				return true;
			}
			,afterMessageDisplay:false
			,afterHandler:function(json){
				if(json.tvEff && json.tvEff == "X"){
					popup.create({title:"호기 선택",width:700,height:650,type:"content",href:"/mes/front/master/changeNumber/select.html?material="+$("#material").val()+"&plant="+$("#plant").val()});
					return;
				}
				setTimeout(function(){
					$.info("정상적으로 저장되었습니다.");
					hash.set({"service":"master/routing/list"});
				},500);
			},
			data:[{
				name:"Routing 기본정보"
				,excelDefaultValue:{
					status:"C"
					,materialTvEffCheck:true
					,active_flag:"X"
				}
				,excelParamList:["leadTimeData", "leadTimeEquipmentData"]
				,excelSheetMapping:[{
					title:"routing_header_seq"
					,header:"routing_header_seq"
					,id:"routing"
					,dataType:"int"
					,width:200
					,must:true
				}]
				,excelSheetHidden:[{
					title:"Type version"
					,header:"Type version"
					,excelHeaderAppend:"(호기관리 대상인 자재인 경우 필수입력)"
					,id:"tv"
					,width:450
					,excelValidaton:"/mes/master/typeVersion/read"
				},{
					title:"Effectivity"
					,header:"Effectivity"
					,excelHeaderAppend:"(호기관리 대상인 자재인 경우 필수입력)"
					,dataType:"int"
					,id:"eff"
					,width:440
				},{
					title:"생성자ID"
					,header:"생성자ID"
					,id:"id"
					,width:200
					,must:true
					,excelValidaton:"/mes/master/user/read"
				}]
				,data:
				[[
					{
						title:"Material"
						,id:"material"
						,type:"input"
						,width:410
						,dataType:"all"
						,must:true
						,excelValidaton:"/mes/master/material/read"
					},{
						title:"Plant"
						,id:"plant"
						,type:"select"
						,width:100
						,data:common.getPlant
						,dataType:"all"
						,must:true
						,code:true
						,excelValidaton:"/mes/master/plant/read"
					},{
						title:"Project"
						,id:"project_code"
						,type:"select"
						,width:320
						,data:common.getProject
						,dataType:"all"
						,must:true
						,code:true
						,excelValidaton:"/mes/master/project/readCode"
					},{
						title:"Revision"
						,id:"revision"
						,type:"input"
						,width:100
						,value:"-"
						,dataType:"all"
						,must:true
						,disable:true
					},{
						title:"공정순서대로 작업"
						,id:"sequence_operation"
						,type:"input"
						,value:"X"
						,switch:true
					}
				],[
					{
						title:"General Note"
						,id:"general_note"
						,type:"textarea"
						,width:1070
						,height:100
						,dataType:"all"
					}
				]]
			},{
				name:"공정정보"
				,list:true
				,id:"routing"
				,bodyHeight:document.documentElement.offsetHeight-560
				,target: "form1"
				,excelSheetMapping:[{
					name:"장비목록"
					,title:"leadtime_seq"
					,header:"leadtime_seq"
					,id:"leadtime"
					,excelParentId:"routing"
					,width:200
					,list:true
					,columns:[
						{header:'leadtime_seq',name:'leadtime',width:170,must:true}
						,{header:'장비',name:'equipment_code', width:200,must:true,code:true,excelValidaton:"/mes/master/equipment/read"}
						,{header:'Setup(분)',name:'setup',dataType:"int",width:130,must:true}
						,{header:'Run(분)',name:'run',dataType:"int",width:130,must:true}
						,{header:'Remove(분)',name:'remove',dataType:"int",width:130,must:true}
						,{header:'Spindle 수',name:'spindle',dataType:"int",width:130}
						,{header:'setup 최소시간',name:'setup_min',dataType:"int",width:130}
                        ,{header:'setup 최대시간',name:'setup_max',dataType:"int",width:130}
                        ,{header:'run 최소시간',name:'run_min',dataType:"int",width:130}
                        ,{header:'run 최대시간',name:'run_max',dataType:"int",width:130}
                        ,{header:'remove 최소시간',name:'remove_min',dataType:"int",width:130}
                        ,{header:'remove 최대시간',name:'remove_max',dataType:"int",width:130}
					]
				},{
					name:"COMP"
					,title:"comp_seq"
					,header:"comp_seq"
					,id:"comp_seq"
					,excelParentId:"assign"
					,width:200
					,list:true
					,columns:[
						{header:'comp_seq',name:'comp_seq', width:130,must:true}
						,{header:'item',name:'item', width:100,must:true}
						,{header:'Component',name:'component', width:200,must:true}
						,{header:'Revision',name:'revision', width:100,must:true}
					]
				},{
					name:"TOOL"
					,title:"tool_seq"
					,header:"tool_seq"
					,id:"tool_seq"
					,excelParentId:"assign"
					,width:200
					,list:true
					,columns:[
						{header:'tool_seq',name:'tool_seq', width:100,must:true}
						,{header:'Tool No.',name:'tool_no', width:130,must:true}
						,{header:'Tool S/N',name:'tool_sn', width:130,must:true}
						,{header:'Revision',name:'revision', width:100,must:true}
					]
				},{
					name:"DOC"
					,title:"doc_seq"
					,header:"doc_seq"
					,id:"doc_seq"
					,excelParentId:"assign"
					,width:200
					,list:true
					,columns:[
						{header:'doc_seq',name:'doc_seq', width:100,must:true}
						,{header:'Document No.',name:'document_no', width:150,must:true}
						,{header:'Type',name:'document_type', width:150,must:true}
						,{header:'Project',name:'project_code', width:130,must:true}
						,{header:'Revision',name:'revision', width:100,must:true}
						,{header:'Sheet',name:'sheet', width:130,must:true}
					]
				}]
				,excelSheetHidden:[{
					title:"Standard Text Code"
					,header:"Standard Text Code"
					,id:"standard_text_code"
					,excelHeaderAppend:"(공백:직접입력)"
					,width:320
					,index:5
				},{
					title:"Standard Text Revision"
					,header:"Standard Text Revision"
					,id:"standard_text_revision"
					,excelHeaderAppend:"(코드입력인 경우에만 입력)"
					,width:420
					,index:6
				},{
					title:"Standard Text"
					,header:"Standard Text"
					,id:"standard_text"
					,excelHeaderAppend:"(직접입력인 경우에만 입력)"
					,width:420
					,index:8
				},{
					title:"Setup(분)"
					,header:"Setup(분)"
					,id:"setup"
					,width:130
					,dataType:"int"
					,must:true
				},{
					title:"Run(분)"
					,header:"Run(분)"
					,id:"run"
					,width:130
					,dataType:"int"
					,must:true
				},{
					title:"Remove(분)"
					,header:"Remove(분)"
					,id:"remove"
					,width:130
					,dataType:"int"
					,must:true
				},{
                    title:"setup 최소시간"
                    ,header:"setup 최소시간"
                    ,id:"setup_min"
                    ,width:130
                    ,dataType:"int"
                },{
                    title:"setup 최대시간"
                    ,header:"setup 최대시간"
                    ,id:"setup_max"
                    ,width:130
                    ,dataType:"int"
                },{
                    title:"run 최소시간"
                    ,header:"run 최소시간"
                    ,id:"run_min"
                    ,width:130
                    ,dataType:"int"
                },{
                    title:"run 최대시간"
                    ,header:"run 최대시간"
                    ,id:"run_max"
                    ,width:130
                    ,dataType:"int"
                },{
                    title:"remove 최소시간"
                    ,header:"remove 최소시간"
                    ,id:"remove_min"
                    ,width:130
                    ,dataType:"int"
                },{
                    title:"remove 최대시간"
                    ,header:"remove 최대시간"
                    ,id:"remove_max"
                    ,width:130
                    ,dataType:"int"
                }]
				,columns:[
					{header:'<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>',name:'_checked', width:30,resizable: false}
					,{header:'OP',name:'op', width:70,resizable: false,type:"input",must:true,maxLength:4,dataType:"int",autoIncrement:10,zeroFill:4,textAlign:"center"}
					,{header:'SOP',name:'sop', width:70,resizable: false, align:"center",type:"input",must:true,maxLength:4,dataType:"int",zeroFill:4,textAlign:"center"}
					,{header:'GOP',name:'gop', width:70,resizable: false, align:"center",type:"input",must:true,textAlign:"center",onInput:function() {base.dataCheck();}} 	
					,{header:'작업장',name:'workcenter',resizable: false,width:130,type:"select",must:true,data:common.getWorkCenter,dataParam:{"sort":"ccr_flag","sortType":"ASC","sort2":"workcenter","sortType2":"ASC"},focus:true,onChange:function(){base.dataCheck(this);},code:true,excelValidaton:"/mes/master/workcenter/read"}
					,{header:'고객 OP',name:'customer_op', width:70,resizable: false,type:"input",maxLength:4,dataType:"int",textAlign:"center"}
					,{header:'고객 GOP',name:'customer_gop', width:70,resizable: false, align:"center",type:"input",textAlign:"center"}
//					,{header:'Standard Text Title',name:'standard_text_title',resizable: false,type:"input",disable:true}
					,{header:'Standard Text Title',name:'standard_text_title',resizable: false,type:"customize",html:"<input type='text' name='standard_text_title' autocomplete='off' title='Standard Text Title' disabled='' class='grid-input' style='width:76%'><button class='btn middle' onclick='base.standardText(this)' style='margin-left:2px;margin-top:-5px;'>검색</button>",attribute:true,attributeParam:{"standard_text_code":"standard_text_code","standard_text":"standard_text","standard_text_revision":"standard_text_revision"},excelHeaderAppend:"(직접입력인 경우에만 입력)"}
					,{header:'검사코드',name:'inspection_code',resizable: false,width:70,type:"select",data:common.getCommonCode,dataParam:{"type":"inspection_code","viewType":"value"}}
					,{header:'S/T관리',name:'lt_manage',resizable: false,width:85,type:"customize",html:"<button class='btn middle' onclick='base.leadTime(this)'>S/T 관리</button>",excelHiddenHeader:true}
					,{header:'Assign',name:'assign',resizable: false,width:100,type:"customize",html:"<div class='asignHeader'><span></span><span></span><span></span></div><div class='assignBody'><span type='Comp' onclick=\"base.assignPop(this)\"></span><span type='Tool' onclick=\"base.assignPop(this)\"></span><span type='Doc' onclick=\"base.assignPop(this)\"></span></div>",excelHiddenHeader:true}
					,{header:'삭제',name:'manage',resizable: false,width:60,type:"customize",html:"<button class='btn middle color red' onclick='base.remove(this);'>삭제</button>"}
				]
			}
		]});
		base.make();
	},
	changeNoSelect:function(change_no){
		base.change_no = change_no;
		createForm.submit();
	},
	assignPop:function(obj){
		var type = $(obj).attr("type");
		if(type == "Comp"){
			if($("#material").val().replace(/ /g,"") == "" || !$("#plant").val()){
				$.alert("Material / Plant를 입력해주세요.");
				return;
			}
		}
		base.targetTr = $(obj).closest("tr");
		var title = {Comp:"Component",Tool:"Tool",Doc:"Document"};
		popup.create({title:title[type]+" 관리",width:950,height:750,type:"content",href:"/mes/front/master/routing/assign"+type+".html"});
	},
	assign:function(target,array){
		if(array.length == 0){
			base.targetTr.removeAttr(target);
			base.targetTr.find(".assignBody span[type="+target+"]").removeClass("on");
		}else{
			base.targetTr.attr(target,JSON.stringify(array));
			base.targetTr.find(".assignBody span[type="+target+"]").addClass("on");
		}
	},
	getAllData:function(){
		var listData = {};
		for(var i=0;i<$(".listForm").length;i++){
			var listId = $(".listForm").eq(i).attr("listId");
			var tableObj = $(".listForm").eq(i); 
			listData[listId] = [];
			var assignType = ["Comp","Tool","Doc"];
			for(var j=0;j<tableObj.find(".tui-grid-rside-area tr.tui-grid-row").length;j++){
				var rside = tableObj.find(".tui-grid-rside-area tr.tui-grid-row").eq(j);
				var lside = tableObj.find(".tui-grid-lside-area tr.tui-grid-row").eq(j);		   
				var param = rside.serialize(lside.serialize({},{type:"hashmap"}),{type:"hashmap"});
				if(rside.find("input[name=standard_text_title]").attr("standard_text_code")) {
				 	if(rside.find("input[name=standard_text_title]").attr("standard_text_code")!="") {
						param["standard_text_code"] = rside.find("input[name=standard_text_title]").attr("standard_text_code");
						param["standard_text_revision"] = rside.find("input[name=standard_text_title]").attr("standard_text_revision");
					}
				}
				if(rside.find("input[name=standard_text_title]").attr("standard_text")) {
					param["standard_text"] = rside.find("input[name=standard_text_title]").attr("standard_text");
				}
				param["assign"] = new Array();
				for(var k=0;k<assignType.length;k++){
					if(rside.attr(assignType[k])){
						param["assign"].push({type:assignType[k],data:rside.attr(assignType[k])});
					}
				}
				listData[listId].push(param);
			}
		}
		return listData;
	},
	getRouting:function(seq){
		var param = {
			seq:seq
			,routing:true
			,leadTime:true
			,assign:true
		};
		$("#form1 .tui-grid-body-area .tui-grid-table").find("tr").remove();
//	    base.grid["routing"].dispatch('setLoadingState', 'LOADING');
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/routing/read",
			data:param,
			success:function(json, status, res){
				try{

					if(json.error) {
						base.routing_seq = null;
						base.routing_revision = null;
						base.grid["routing"].dispatch('setLoadingState', 'EMPTY');
					}else {
						if(json.data) {
							var header = json.data;
							base.routing_seq		= header[0].seq;
							base.routing_revision	= header[0].revision;
							base.assignData			= json.assign;
							$("#project_code").val(header[0].project_code);
							$("#general_note").val(header[0].general_note);
							if(header[0].sequence_operation == "X") {
								$("#sequence_operation").prop("checked",true);
							}
							for(var i=0; i<json.routing.length; i++) {
								var data = json.routing[i];   
								createForm.list.addRow(data,"form1");
							}
							base.makeAssign();
							base.setValue(base.leadTimeData, json.leadTime);
							base.setListValue(base.leadTimeEquipmentData, json.leadTimeEquipment);
						}
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	gopCheck:function() {		
		var returnCheck = true;
		var check = [];
		$("tr input[name=gop]").each(function(index, obj) {	 	
			var op = $("tr input[name=op]").eq(index).val();
			var sop = $("tr input[name=sop]").eq(index).val();
			var gop = $("tr input[name=gop]").eq(index).val();	
			var data ={
			 	"op":op
				,"sop":sop
				,"gop":gop
			};			   
			check.push(data);
		});				
		check.sort(function(a, b) {
			return a.sop < b.sop ? -1 : a.sop > b.sop ? 1 : 0;			
		});		
		check.sort(function(a, b) {
			return a.op < b.op ? -1 : a.op > b.op ? 1 : 0;			
		});
		var gopCheck = {};
		var prevGop = "";
		for(var i=0; i<check.length; i++) {
		 	var data = check[i];
			if(prevGop != data.gop) {
				if(gopCheck[data.gop]) {
					returnCheck = false;
					break;					
				}else {
					gopCheck[data.gop] = "X";
					prevGop = data.gop;
				}
			}
		}
		return returnCheck;
	}, 
	dataCheck:function(targetObj) {
		var check = {};
		$("tr input[name=gop]").each(function(index, obj) {	 	
			if(!check[$(obj).val()]){	  
				$("tr select[name=workcenter]").eq(index).attr("disabled",false);					 
				$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled",false);	
				check[$(obj).val()] = $("tr select[name=workcenter]").eq(index).val();
			}else {
				$("tr select[name=workcenter]").eq(index).val(check[$(obj).val()]);		 
				$("tr select[name=workcenter]").eq(index).attr("disabled",true);					
				$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled",true);	
			}
		});     
		
		if(targetObj) {
			var gop = $(targetObj).closest("tr").find("input[name=gop]").val();
			delete base.leadTimeEquipmentData[gop];	
		}
	},
	remove:function(obj){
		createForm.list.remove(obj);
		base.dataCheck();			
	},
	standardText:function(obj) {				 
		base.targetTr = $(obj).closest("tr");
		popup.create({title:"Standard Text 관리",width:700,height:650,type:"content",href:"/mes/front/master/routing/standardText.html"});
	}, 
	leadTime:function(obj) {				 		
		base.targetTr = $(obj).closest("tr");
		if($(obj).closest("tr").find("select[name=workcenter]").val() == "") {
			$.alert("작업장을 선택해 주세요.");
			$(obj).closest("tr").find("select[name=workcenter]").focus();
			return;
		}
		popup.create({title:"S/T 관리",width:1200,height:700,type:"content",href:"/mes/front/master/routing/leadTime.html"});
	},          
	make:function(){
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("공정추가");
		add.click(function(){
			createForm.list.addRow(null,"form1");													 
			var op = $("tr input[name=op]").eq(($("tr input[name=op]").length -1)).val();
			$("tr input[name=gop]").eq(($("tr input[name=gop]").length -1)).val(parseInt(op,10));
		});
		
		var routingAdd = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").css("right", "80px").html("Routing 불러오기");
		routingAdd.click(function(){
			popup.create({title:"Routing 목록",width:700,height:650,type:"content",href:"/mes/front/master/routing/routingList.html"});
		});
	},
	makeAssign:function(){
		for(var i=0;i<$(".tui-grid-rside-area tr.tui-grid-row").length;i++){
			var tr = $(".tui-grid-rside-area tr.tui-grid-row").eq(i);
			var op = tr.find("input[name=op]").val();
			var sop = tr.find("input[name=sop]").val();
			for(var j=0;j<base.assignData.length;j++){
				if(parseInt(op,10) == base.assignData[j].op && parseInt(sop,10) == base.assignData[j].sop){
					base.assign(base.assignData[j].assign_key, JSON.parse(base.assignData[j].assign_value.value), tr);
				}
			}
		}
	},
	assign:function(target,array,tr){
		var tr = tr?tr:base.targetTr;
		if(array.length == 0){
			tr.removeAttr(target);
			tr.find(".assignBody span[type="+target+"]").removeClass("on");
		}else{
			tr.attr(target,JSON.stringify(array));
			tr.find(".assignBody span[type="+target+"]").addClass("on");
		}
	},
	setValue:function(target, data){ 
		for(var i=0; i<data.length; i++) {
			target[data[i]["gop"]+"|"+data[i]["workcenter"]] = data[i];
		}
	},
	setListValue:function(target, data){ 		
		var prevGop = "";	 
		for(var i=0; i<data.length; i++) {	  										
			var gop = data[i].gop+"|"+data[i].workcenter;			  			 	
			if(prevGop != gop) {
				target[gop] = [];
				prevGop = gop;	 
			}		  			
			target[gop].push(data[i]);			
		}
	},
}
$(document).ready(base.init);