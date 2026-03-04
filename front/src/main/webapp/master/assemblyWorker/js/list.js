var base = {	
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"worker_name",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	worker_category:$("#worker_category").val(),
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
				title:"작업자 ID",id:"worker",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Category",id:"worker_category",
				// grid:{width:150, align:"center", sortable:true},
				excel:{width:100},
				search:{type:"select",width:200,data:common.getCommonCode,dataParam:{"type":"worker_category"}}
			},{
				title:"Category",id:"worker_category_name",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:100}
			},{
				title:"Shift",id:"shift",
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
		list.set(base.columns,{excel:{api:"apsAssembly/worker/readSnk",fileName:main.nowMenu.name}});
		
		
		//list.set(base.columns,{excel:{api:"master/worker/read",fileName:main.nowMenu.name},customize:[{html:"<span id='assembly_span'>&nbsp;<input type='checkbox' id='assembly_chk' value='A' onClick='base.workerCategoryChk(this);'><label for='assembly_chk'>조립&nbsp;</label></span>"}]});
		
		
		//list.set(base.columns,{excel:{api:"master/worker/read",fileName:main.nowMenu.name},cust:[{type:"input",switch:true,value:"X",id:"tttttttt"}]});
		
				
		//search:{type:"input",switch:true,value:"X"}	
		
		base.load();
		//base.setCustomFunction(3);
	},
	workerCategoryChk:function(obj){
		if(obj.checked){
			hash.set({"service":"master/assemblyWorker/assemblyList"});			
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
			url:"/mes/apsAssembly/worker/readSnk",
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
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
//			result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.seq+"' seq='"+data.seq+"' category='"+data.worker_category+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' category='"+data.worker_category+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' worker='"+data.worker+"' worker_name='"+data.worker_name+"'  category='"+data.worker_category+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.seq+"' seq='"+data.seq+"' category='"+data.worker_category+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' worker='"+data.worker+"' worker_name='"+data.worker_name+"'  category='"+data.worker_category+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["worker_name", "worker"], "javascript:base.viewLink([[key]])", ["seq", "worker_category"]);		
		return result;
	},
	use_info:function(){
		$.alert("작업 진행중인 작업자는 <br>삭제할 수 없습니다.");
	},
	viewLink:function(seq, category){
		if(category == 'A'){
			hash.set({"service":"master/assemblyWorker/assemblyView&seq="+seq});
		}else{
			hash.set({"service":"master/assemblyWorker/view&seq="+seq});
		}		
	},
	view:function(obj){
		if($(obj).attr("category") == 'A'){
			hash.set({"service":"master/assemblyWorker/assemblyView&seq="+$(obj).attr("seq")});
		}else{
			hash.set({"service":"master/assemblyWorker/view&seq="+$(obj).attr("seq")});
		}		
	},
	update:function(obj){
		if($(obj).attr("category") == 'A'){
			hash.set({"service":"master/assemblyWorker/assemblyUpdate&seq="+$(obj).attr("seq")});			
		}else{
			hash.set({"service":"master/assemblyWorker/update&seq="+$(obj).attr("seq")});			
		}		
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
		var url = "";
		if($(obj).attr("category") == 'A'){
			url = "/mes/apsAssembly/worker/delete";
		}else{
			url = "/mes/master/worker/delete";
		}
		
		
		var param = {
			seq:$(obj).attr("seq")
			,worker:$(obj).attr("worker")
			,worker_id:$(obj).attr("worker")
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