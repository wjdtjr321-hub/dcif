var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"code",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		try{
			var windowHeight = document.documentElement.offsetHeight;
			base.columns = [{
					title:"관리",id:"manage",
					grid:{resizable:false,width:90}
				},{
					title:"Standard Text Code",id:"code",
					grid:{resizable: false,width:200, sortable:true},
					excel:{width:200},
					search:{title:"Code",type:"input",width:200}
				},{
					title:"Revision",id:"revision",
					grid:{width:120, align:"center", sortable:true},
					excel:{width:200},
					search:{type:"input",width:100}
				},{
					title:"Standard Text Title",id:"title",
					grid:{width:200, align:"center", sortable:true},
					excel:{width:200},
					search:{title:"Title",type:"input",width:200}
				},{
					title:"Standard Text",id:"standard_text",
					grid:{align:"center", sortable:true,resizable:false},
					excel:{width:400}
				},{
					title:"검사코드",id:"inspection_code_name",
					grid:{width:150, align:"center", sortable:true,resizable:false},
					excel:{width:400},
					search:{id:"inspection_code",type:"datalist",width:150,data:common.getCommonCode,dataParam:{"type":"inspection_code"},datalistPaste:true}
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
					frozenCount: 4,
					frozenBorderWidth: 1,
					virtualScrolling: true,
					resizable: true
				}
			});
			base.grid.setColumns(list.get(base.columns,"grid"));
			list.set(base.columns,{excel:{api:"master/standardText/read",active_flag:"X",fileName:main.nowMenu.name}});
			base.load();
			//base.setCustomFunction(2, "master/standardText/view&seq=");
		}catch(e){
			setTimeout(base.init,100);
		}
	},
	load:function(){
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
			,use_check:true
			,active_flag:"X"
		};
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/standardText/read",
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
	setCustomFunction:function(frozenCount, baseUri) {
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
					var seq = base.grid.getValue(ev.rowKey, "seq");
					if(ev.columnName == "manage"){
						return;
					}
					if(seq != null) {
						hash.set({"service":baseUri+seq});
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
			if(Number(data.use_count)>0){
//				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' onclick=base.use_info()>삭제</button></span>";	
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' onclick=base.use_info()>삭제</button></span>";	
			}else{
//				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' code='"+data.code+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' code='"+data.code+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
			}
		}
		gridColumnLink(base.grid, result, ["code"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	use_info:function(){
		$.alert("사용중인 Standard Text는 <br>삭제할 수 없습니다.");
	},
	viewLink:function(seq){
		hash.set({"service":"master/standardText/view&seq="+seq});
	},
	view:function(obj){
		hash.set({"service":"master/standardText/view&seq="+$(obj).attr("seq")});
	},
	modify:function(obj){
		hash.set({"service":"master/standardText/update&seq="+$(obj).attr("seq")});
	},
	remove_confirm:function(obj){
		var code = $(obj).attr("code");
		popup.create({
			title:"Standard Text 삭제"
			,width:320
			,height:160
			,type:"confirm"
			,message:"Standard Text : "+code+"을(를) 삭제하시겠습니까?"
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
			seq:$(obj).attr("seq")
			,code:$(obj).attr("code")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/standardText/delete",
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