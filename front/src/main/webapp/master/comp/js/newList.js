var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"comp_cd",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	targetComp:null,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [
			{
				title:"seq",id:"seq",name:"seq", cursor:"pointer",
				grid:{resizable: false,width:150, sortable:true},
				excel:{width:250}
			},{
				title:"업체코드",id:"comp_cd",name:"comp_cd", cursor:"pointer",
				grid:{resizable: false,width:150, sortable:true, cursor:"pointer"},
				excel:{width:250},
				search:{id:"id", type:"input",width:150},
//				_attributes: {
					style: {
						cursor: "pointer"
					}
//				}
			},{
				title:"업체명",id:"comp_nm",name:"comp_nm", cursor:"pointer",
				grid:{width:200, align:"center", sortable:true},
				excel:{width:300},
				search:{type:"input",width:200},
//				_attributes: {
					style: {
						cursor: "pointer"
					}
//				}
			},{
				title:"담당자",id:"name",
				grid:{align:"center", sortable:true,resizable:false},
				excel:{width:300},
				search:{type:"input",width:200}
			},{
				title:"부서명",id:"depart_nm",
				grid:{align:"center", sortable:true,resizable:false},
				excel:{width:300},
				search:{type:"input",width:200}
			},{
				title:"직급",id:"positn_nm",
				grid:{align:"center", width:200, sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"연락처",id:"tel",
				grid:{align:"center", width:130, sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"E-MAIL",id:"email",
				grid:{align:"center", sortable:true,resizable:false},
				excel:{width:300},
				search:{type:"input",width:200}
			}/*,{
				title:"관리",id:"manage",
				grid:{resizable:false,width:150}
			}*/
		];  
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight-200,
			afterLoad:true,
			rowHeaders: ['checkbox'],
			rowHeight: main.rowHeight,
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
			},
			draggable: true
		});
		base.grid.setColumns(list.get(base.columns,"grid"));
		list.set(base.columns,{excel:{api:"master/comp/read",fileName:main.nowMenu.name},
								button:[{position:0,cssClass:"btn middle strong",name:"<img src=/mes/front/common/img/icon/checkbox_on_16.png> 선택 조회",handler:base.selectView},
										{position:1,cssClass:"btn middle color blue strong",name:"<img src=/mes/front/common/img/icon/checkbox_on_16.png> 선택 수정",handler:base.selectUpdate},
										{position:2,cssClass:"btn middle color red strong",name:"<img src=/mes/front/common/img/icon/checkbox_on_16.png> 선택 삭제",handler:base.selectDelete}
									]
							});
		base.load();
		//base.setCustomFunction();
		
	},
	load:function(){
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
		};
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/comp/read",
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
	setCustomFunction:function() {
		
		base.grid.hideColumn("seq");
		base.grid.on('click', function(ev) {
			if (ev.rowKey === 3) {
    			ev.stop();  
  			}
		});
	
		base.grid.on('onGridUpdated', function(colNames) {
			for(var i=0; i<base.grid.getRowCount(); i++){
				
				colNames.forEach(function(colName) {
					var col = base.grid.getElement(i, colName);
					col.style.cursor = "pointer";
					col.style.fontWeight = "700";
					col.textDecoration = "underline";
				});

/*				
				var compCd = base.grid.getElement(i, "comp_cd");
				var compNm = base.grid.getElement(i, "comp_nm");
				
				console.log("set Cursor :: " + i);
				
				compCd.style.cursor = "pointer";
				compNm.style.cursor = "pointer";
				compCd.style.fontWeight = "700";
				compNm.style.fontWeight = "700";
				compCd.style.textDecoration = "underline";
				compNm.style.textDecoration = "underline";
*/				
			}
		});
		
		base.grid.on('click', function(ev) {
				
			if(ev.columnName == "comp_cd" || ev.columnName == "comp_nm"){
				var seq = base.grid.getValue(ev.rowKey, "seq");
				if(seq != null) {
					hash.set({"service":"master/comp/newView&seq="+seq+"&type=view"});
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
			//result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' comp_cd='"+data.comp_cd+"' comp_nm='"+data.comp_nm+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["seq", "comp_cd", "comp_nm"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink:function(seq){
		//hash.set({"service":"master/comp/view&seq="+$(obj).attr("seq")});
		hash.set({"service":"master/comp/newUpdate&seq="+seq+"&type=view"});
	},
	view:function(obj){
		//hash.set({"service":"master/comp/view&seq="+$(obj).attr("seq")});
		hash.set({"service":"master/comp/newUpdate&seq="+$(obj).attr("seq")+"&type=view"});
	},
	selectView:function(){
		var list = base.grid.getCheckedRows();
		if(list.length > 0) {
			if(list.length > 1) {
				alert("조회할 항목을 한개만 선택하세요.");
				return;
			}
			console.log(list[0].comp_cd);
			hash.set({"service":"master/comp/newView&seq="+list[0].seq+"&type=view"});
		} else {
			alert("조회할 항목을 선택하세요.");
		}
		base.targetComp = null;
	},
	selectUpdate:function(){
		var list = base.grid.getCheckedRows();
		if(list.length > 0) {
			if(list.length > 1) {
				alert("수정할 항목을 한개만 선택하세요.");
				return;
			}
			console.log(list[0].comp_cd);			  			 	
			hash.set({"service":"master/comp/newUpdate&seq="+list[0].seq+"&type=update"});
		} else {
			alert("수정할 항목을 선택하세요.");
		}
		base.targetComp = null;
	},
	selectDelete:function(){
		var list = base.grid.getCheckedRows();
		if(list.length <= 0) {
			alert("삭제할 항목을 한개이상 선택하세요.");
			return;
		}
		if(confirm("선택하신" + list.length + "개의 업체정보를 삭제하시겠습니까?") == true){
			if(list.length > 0) {			  			 	
				for(var i=0;i<list.length;i++) {  
					console.log(list[i].seq);
				}
			}									  
		}
		base.targetComp = null;
	},
	update:function(obj){
		hash.set({"service":"master/comp/newUpdate&seq="+$(obj).attr("seq")+"&type=update"});
	},
	remove_confirm:function(obj){
		var comp_nm = $(obj).attr("comp_nm");
		popup.create({
			title:"업체정보 삭제"
			,width:380
			,height:180
			,type:"confirm"
			,message:"업체정보 : "+comp_nm+"을(를) 삭제 하시겠습니까?"
			,button:[{
				title:"<strong>네</strong> (계속 진행)"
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
			seq:$(obj).attr("seq")
			,comp_cd:$(obj).attr("comp_cd")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/comp/delete",
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("삭제처리가 완료되었습니다.");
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