var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"workcenter",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	workcenter_category:"C",
	init:function(){
		try{
			var windowHeight = document.documentElement.offsetHeight;
			base.columns = [{
					title:"관리",id:"manage",
					grid:{resizable:false,width:90}
				},{
					title:"작업장코드",id:"workcenter",
					grid:{resizable: false,width:180, sortable:true},
					excel:{width:250},
					search:{type:"input",width:200}
				},{
					title:"작업장명",id:"name",
					grid:{width:200, align:"center", sortable:true},
					excel:{width:300},
					search:{type:"input",width:200}
				},{
					title:"Category",id:"category_name",
					grid:{width:120, align:"center", sortable:true},
					excel:{width:150},
					search:{id:"category",type:"datalist",width:200,data:common.getCommonCode,dataParam:{"type":"workcenter_category"}, datalistPaste:true}
				},{
					title:"CCR",id:"ccr_flag",
					grid:{width:80, align:"center", sortable:true},
					excel:{width:100},
					search:{type:"input",switch:true,value:"X"}
				},{
					title:"L/T(일)",id:"lead_time",
					grid:{width:100, align:"center", sortable:true},
					excel:{width:140},
					search:{type:"input",width:200,dataType:"int"}
				},{
					title:"Factor (%)",id:"worktime_factor",
					grid:{width:100, align:"center", sortable:true},
					excel:{title:"Factor",width:140},
					search:{type:"input",width:200,dataType:"int"}
				},{
					title:"Grouping 기간(일)",id:"grouping_period",
					grid:{width:150, align:"center", sortable:true},
					excel:{width:160}
				},{
					title:"자원수(장비)",id:"multi_work_count",
					grid:{width:120, align:"center", sortable:true},
					excel:{width:150}
				},{
					title:"장비",id:"equipment_code",
					search:{type:"datalist",width:200,data:common.getEquipment, datalistPaste:true}
				},{
					title:"Remark",id:"remark",
					grid:{align:"center", sortable:true},
					excel:{width:300},
					search:{type:"input",width:200}
				},{
					title:"생성자",id:"creator_name",
					grid:{resizable: false,width:150, sortable:true},
					excel:{width:150},
					search:{type:"input",width:150}
				},{
					title:"생성일",id:"create_date",
					grid:{resizable: false,width:150, sortable:true},
					excel:{width:150}
				},{
					title:"생성일(시작)",id:"create_date_from",
					search:{type:"date"}
				},{
					title:"생성일(종료)",id:"create_date_to",
					search:{type:"date"}
				}
			];  
			base.grid = new tui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: windowHeight-200,
				afterLoad:true,
				rowHeaders: ['checkbox'],
				rowHeight:main.rowHeight,
				minRowHeight:main.rowHeight,
				scrollX: true,
				scrollY: true,
				columns:[],
				sortDefault:[base.sort,base.sortType],
				sortHandler:function(data){
					if(data[0].columnName != "sortKey"){
						hash.add({"sort":data[0].columnName,"sortType":data[0].ascending==true?"ASC":"DESC"});
					}
				},
				columnOptions: {
					frozenCount: 2,
					frozenBorderWidth: 1,
					virtualScrolling: true,
					resizable: true
				}
			});
			base.grid.setColumns(list.get(base.columns,"grid"));
			//list.set(base.columns,{excel:{api:"master/workcenter/read",fileName:main.nowMenu.name},customize:[{html:"<span id='assembly_span'>&nbsp;<input type='checkbox' id='assembly_chk' value='A' onClick='base.workerCategoryChk(this);'><label for='assembly_chk'>조립&nbsp;</label></span>"}]});
			list.set(base.columns,{excel:{api:"apsAssembly/workcenter/readSnk",fileName:main.nowMenu.name}});
			//list.set(base.columns,{excel:{api:"master/workcenter/read",fileName:main.nowMenu.name},customize:[{html:"<span id='assembly_span'><select class='btn middle color blue' id='assembly_chk' title='assembly_chk' style='width:80px;height:30px;'><option value='all'>전체</option><option value='machine'>기계가공</option><option value='assembly'>조립</option></select></span>"}]});
						
			$("#assembly_chk").change(function(){
				base.load($("#assembly_chk").val());				
			});
																							
			base.load('all');
			//base.setCustomFunction(2);
		}catch(e){
			setTimeout(base.init,100);
		}
	},
	workerCategoryChk:function(obj){
		if(obj.checked){
			hash.set({"service":"master/assemblyWorkcenter/assemblyList"});
		}
		//base.load();
	},
	load:function(type){
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
			,use_check:true
			,workcenter_category:base.workcenter_category
			,workcenterType:type
		};
		
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/workcenter/readSnk",
			data:param,
			success:function(json, status, res){
				try{
					base.grid.resetData(base.makeData(json.data));
					$("#pageArea").paging({
						total:json.total
						,pageSize:base.pageSize
						,page:base.page
					});
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   

		});
	},
	setCustomFunction:function(frozenCount) {
		var idArr = [];
		for(i=0 ;i<frozenCount ; i++){
			idArr.push(base.columns[i].grid.name);
		}
		base.grid.on('onGridUpdated', function() {
			for(var i=0; i<base.grid.getRowCount(); i++){
				for(var j=0;j<frozenCount;j++){
					if(idArr[j] == "manage"){
						continue;
					}
					base.grid.getElement(i, idArr[j]).style.cursor = "pointer";
					base.grid.getElement(i, idArr[j]).style.fontWeight = "700";
					base.grid.getElement(i, idArr[j]).style.textDecoration = "underline";
				}
			}
		});
		base.grid.on('click', ev => {
				if(idArr.includes(ev.columnName)){
					if(ev.columnName == "manage"){
						return;
					}
					var seq = base.grid.getValue(ev.rowKey, "seq");
					if(seq != null) {
						//hash.set({"service":baseUri+seq});
						base.view($("#view_button_"+seq));
					}	
				}
	    	});
	},
	makeData:function(json){
		var result = [];
		var data = null;
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			
			result[i].ccr_flag = (result[i].ccr_flag == "X")?"<img src='/mes/front/common/img/icon/ccr_icon.png'>":"";

			if(Number(data.use_count)>0){
				//result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.seq+"' seq='"+data.seq+"' category='"+data.category+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' category='"+data.category+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' title='사용중인 작업장은 삭제할 수 없습니다.' onclick=base.use_info()>삭제</button></span>";
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.seq+"' seq='"+data.seq+"' category='"+data.category+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' title='사용중인 작업장은 삭제할 수 없습니다.' onclick=base.use_info()>삭제</button></span>";
			}else{
				//result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.seq+"' seq='"+data.seq+"' category='"+data.category+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' category='"+data.category+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' workcenter='"+data.workcenter+"' category='"+data.category+"' onclick='base.remove_confirm(this)'>삭제</button></span>";	
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.seq+"' seq='"+data.seq+"' category='"+data.category+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' workcenter='"+data.workcenter+"' category='"+data.category+"' onclick='base.remove_confirm(this)'>삭제</button></span>";	
			}
		}
		gridColumnLink(base.grid, result, ["workcenter", "name"], "javascript:base.viewLink([[key]])", ["seq", "category"]);
		return result;
	},
	use_info:function(){
		$.alert("사용중인 작업장은 <br>삭제할 수 없습니다.");
	},
	viewLink:function(seq, category){
		if(category == 'A'){
			hash.set({"service":"master/assemblyWorkcenter/assemblyView&seq="+seq});
		}else{
			hash.set({"service":"master/assemblyWorkcenter/view&seq="+seq});	
		}		
	},
	view:function(obj){
		if($(obj).attr("category") == 'A'){
			hash.set({"service":"master/assemblyWorkcenter/assemblyView&seq="+$(obj).attr("seq")});
		}else{
			hash.set({"service":"master/assemblyWorkcenter/view&seq="+$(obj).attr("seq")});	
		}
		
	},
	modify:function(obj){
		
		if($(obj).attr("category") == 'A'){
			hash.set({"service":"master/assemblyWorkcenter/assemblyUpdate&seq="+$(obj).attr("seq")});
		}else{
			hash.set({"service":"master/assemblyWorkcenter/update&seq="+$(obj).attr("seq")});	
		}
	},
	remove_confirm:function(obj){
		var workcenter = $(obj).attr("workcenter");
		popup.create({
			title:"작업장 삭제"
			,width:320
			,height:160
			,type:"confirm"
			,message:"작업장 : "+workcenter+"을(를) 삭제하시겠습니까?"
			,button:[{
				title:"<strong>네</strong> (삭제)"
					,keyCode:13
					,handler:function(){
						base.remove(obj);
						popup.close();
					}
					,cssClass:"btn color red middle"
				},{
					title:"<strong>아니오</strong> (취소)"
					,keyCode:27
					,handler:function(){
						popup.close();
					}
					,cssClass:"btn middle"
				}						
			]
		});
	},
	remove:function(obj){
		
		var url = "";
		if($(obj).attr("category") == 'A'){
			url = "/mes/apsAssembly/workcenter/delete";
		}else{
			url = "/mes/master/workcenter/delete";
		}
		
		var param = {
			seq:$(obj).attr("seq")
			,workcenter:$(obj).attr("workcenter")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:url,
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("삭제되었습니다.");
						setTimeout(function(){
							location.reload();
						},500);
					}else{
						$.alert(json.error);
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}
		});
	}
}
$(document).ready(base.init);
$(window).resize(function(){
	if(base.grid){
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight-200);
	}
});