var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"mtrl_cd",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title:"관리",id:"manage",
				grid:{resizable:false,width:90}
			},{
				title:"자재",id:"mtrl_cd",
				grid:{width:300, resizable: false, sortable:true},
				excel:{width:300},
				search:{type:"input",width:200}
			},{
				title:"작업장명",id:"workcenter_name",
				grid:{width:200, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"datalist",width:200,data:common.getWorkCenterName, datalistPaste:true}
			},{
				title:"장비명",id:"equipment_name",
				grid:{width:200, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"datalist",width:200,data:common.getEquipmentName, datalistPaste:true}
			},{
				title:"GMAX",id:"gmax_val",
				grid:{width:100, align:"center", sortable:true},
				excel:{width:100},
				search:{type:"input",width:200}
			},{
				title:"적용순서",id:"frst_sort_val",
				grid:{width:100, align:"center", sortable:true},
				excel:{width:100},
				search:{type:"input",width:200}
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
		list.set(base.columns,{excel:{api:"master/materialEquipment/read",fileName:(main.nowMenu.name).replaceAll("/","-")}});
		base.load();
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
			url:"/mes/master/materialEquipment/read",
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
	makeData:function(json){
		var result = [];
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' mtrl_cd='"+data.mtrl_cd+"' equipment_name='"+data.equipment_name+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["mtrl_cd","workcenter_name","equipment_name"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink:function(seq){
		hash.set({"service":"master/composite/materialEquipment/view&seq="+seq});
	},
	view:function(obj){
		hash.set({"service":"master/composite/materialEquipment/view&seq="+$(obj).attr("seq")});
	},
	update:function(obj){
		hash.set({"service":"master/composite/materialEquipment/update&seq="+$(obj).attr("seq")});
	},
	remove_confirm:function(obj){
		var materialEquipment = $(obj).attr("mtrl_cd")+" / "+$(obj).attr("equipment_name");
		popup.create({
			title:"자재 & 장비 삭제"
			,width:320
			,height:170
			,type:"confirm"
			,message:"자재 & 장비 : "+materialEquipment+" <br>삭제하시겠습니까?"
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
		};
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/materialEquipment/delete",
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