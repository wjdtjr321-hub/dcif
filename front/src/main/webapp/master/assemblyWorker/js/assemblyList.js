var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"worker_name",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	worker_category:"A",
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title:"관리",id:"manage",
				grid:{resizable:false,width:90}
			},{
				title:"작업자",id:"worker_name",
				grid:{resizable: false,width:250, sortable:true},
				excel:{width:250},
				search:{type:"input",width:200}
			},{
				title:"작업자 ID",id:"worker_id",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Shift",id:"shift_code",
				grid:{width:100,align:"center", sortable:true,resizable:false},
				excel:{width:150},
				search:{type:"select",width:200,data:common.getShiftCode}
			},{
				title:"명칭",id:"name",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200}
			},{
				title:"시작시간",id:"start_time",
				grid:{width:100, align:"center", sortable:true},
				excel:{width:200}
			},{
				title:"종료시간",id:"end_time",
				grid:{width:100, align:"center", sortable:true},
				excel:{width:200}
			},{
				title:"Remark",id:"remark",
				grid:{align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"생성자",id:"reg_user_nm",
				grid:{resizable: false,width:150, sortable:true},
				excel:{width:150},
				search:{type:"input",width:150}
			},{
				title:"생성일",id:"reg_dt",
				grid:{resizable: false,width:150, sortable:true},
				excel:{width:150}
			},{
				title:"생성일(시작)",id:"reg_dt_from",
				search:{type:"date"}
			},{
				title:"생성일(종료)",id:"reg_dt_to",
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
		//list.set(base.columns,{excel:{api:"master/worker/read",fileName:main.nowMenu.name}});
		//list.set(base.columns,{excel:{api:"apsAssembly/apsAssembly/scheduleRead",fileName:main.nowMenu.name},customize:{html:"<select class='btn middle color blue' id='worker_category' title='worker_category' style='width:150px;height:30px;'><option value='C'>기계부품</option><option value='A'>조립</option></select>"}});
		//list.set(base.columns,{excel:{api:"apsAssembly/apsAssembly/scheduleRead",fileName:main.nowMenu.name},customize:[{html:"<div class='switchTab'><label><input type='radio' class='switch_radio P' name='orderStatus' onClick='base.test(this);' value='A' ><font size='4px'>조립&nbsp;</font></label><label><input type='radio' class='switch_radio W' name='orderStatus' onClick='base.test(this);' value='C'; checked;><font size='4px'>기계부품&nbsp;</font></label></div>"}]});
		//list.set(base.columns,{excel:{api:"apsAssembly/apsAssembly/scheduleRead",fileName:main.nowMenu.name},customize:[{html:"<select class='btn middle color blue' id='worker_category' title='worker_category' style='width:150px;height:30px;'><option value='C'>기계부품&nbsp;</option><option value='A'>조립&nbsp;</option></select>"},{html:"<input type='radio' class='switch_radio P' name='orderStatus' onClick='base.test(this);' value='A' ><font size='4px'>조립&nbsp;</font><input type='radio' class='switch_radio W' name='orderStatus' onClick='base.test(this);' value='C'; checked;><font size='4px'>기계부품&nbsp;</font>"}]});
		list.set(base.columns,{excel:{api:"apsAssembly/worker/read",fileName:main.nowMenu.name},customize:[{html:"<span id='assembly_span'>&nbsp;<input type='checkbox' id='assembly_chk' value='A' onClick='base.workerCategoryChk(this);' checked><label for='assembly_chk'>조립&nbsp;</label></span>"}]});
		
		
		
		base.load();
		//base.setCustomFunction(3, "master/assemblyWorker/assemblyView&seq=");
	},
	workerCategoryChk:function(obj){
		if(!obj.checked){
			hash.set({"service":"master/assemblyWorker/list"});
		}
	},
	load:function(){		
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
			,worker_category:base.worker_category
		};
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/worker/read",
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
					var seq = base.grid.getValue(ev.rowKey, "assemb_worker_seq");
					if(seq != null) {
						hash.set({"service":baseUri+seq});
					}	
				}
	    	});
	},
	makeData:function(json){
		var result = [];
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			//result[i].manage = "<span class='btn-group'><button class='btn xsmall' assemb_worker_seq='"+data.assemb_worker_seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' assemb_worker_seq='"+data.assemb_worker_seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' assemb_worker_seq='"+data.assemb_worker_seq+"' worker_id='"+data.worker_id+"' worker_name='"+data.worker_name+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' assemb_worker_seq='"+data.assemb_worker_seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' assemb_worker_seq='"+data.assemb_worker_seq+"' worker_id='"+data.worker_id+"' worker_name='"+data.worker_name+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["worker_name", "worker_id"], "javascript:base.viewLink([[key]])", ["assemb_worker_seq"]);
		return result;
	},
	use_info:function(){
		$.alert("작업 진행중인 작업자는 <br>삭제할 수 없습니다.");
	},
	viewLink:function(seq){
		hash.set({"service":"master/assemblyWorker/assemblyView&seq="+seq});
	},
	view:function(obj){
		hash.set({"service":"master/assemblyWorker/assemblyView&seq="+$(obj).attr("assemb_worker_seq")});
	},
	update:function(obj){
		hash.set({"service":"master/assemblyWorker/assemblyUpdate&seq="+$(obj).attr("assemb_worker_seq")});
	},
	remove_confirm:function(obj){
		var worker_name = $(obj).attr("worker_name");
		popup.create({
			title:"작업자 및 자격 삭제"
			,width:350
			,height:160
			,type:"confirm"
			,message:"작업자 : "+worker_name+"을(를) 삭제하시겠습니까?"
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
		var param = {
			assemb_worker_seq:$(obj).attr("assemb_worker_seq")
			,worker_id:$(obj).attr("worker_id")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/worker/delete",
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("삭제되었습니다.");
						setTimeout(function(){
							//location.reload();
							base.load();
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