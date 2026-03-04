var base = {
	pageSize:25,
	sort:(hash.get("sort"))?hash.get("sort"):"material",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	grid:null,
	data:null,
	changeNo:urlParam.get("changeNo"),
	init:function(){
		try{
			base.columns = [{
					title:"Material",id:"material",
					grid:{resizable: false,width:180, sortable:true},
				},{
					title:"Plant",id:"plant",
					grid:{resizable: false,width:80, align:"center", sortable:true},
				},{
					title:"자재구분",id:"material_type_name",
					grid:{resizable: false,width:150, align:"center", sortable:true},
				},{
					title:"자재명",id:"description",
					grid:{align:"center", sortable:true,resizable:false},
				},{
					title:"상세 정보",id:"spec"
				},{
					title:"Component",id:"component"
				},{ 
					title:"project", id:"project_code"
				},{
					title:"UOM",id:"uom",
					grid:{align:"center",width:80, sortable:true,resizable:false},
				},{
					title:"선택",id:"manage",
					grid:{resizable:false,width:70}
				}
			];
			base.grid = new tui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: 505,
				afterLoad:true,
				rowHeaders: ['checkbox'],
				rowHeight:45,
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
					frozenCount: 0,
					frozenBorderWidth: 1,
					virtualScrolling: true,
					resizable: true
				}
			});
			base.grid.setColumns(list.get(base.columns,"grid"));
			list.set(base.columns);
			base.load();
			parent.common.getPlant($("#plant"));
			parent.common.getUomCode($("#uom"));
			parent.common.getCommonCode($("#material_type"),{"type":"material_type"});
			$("#material").focus();
			$("#material, #description").keydown(function(e){
				if(e.which == 13){
					base.load();
				}
			});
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
			,material:$("#material").val()
			,plant:$("#plant").val()
			,uom:$("#uom").val()
			,material_type:$("#material_type").val()
			,description:$("#description").val()
		};
		if(base.changeNo){
			param["changeNo"] = base.changeNo;
		}
		param = Object.assign(param,hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/material/read",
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
		var data = null;
		base.data = json;
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			/**
			if(data.uom) {
				result[i].manage = "<button class='btn middle' onclick='base.select("+i+")'>선택</button>";
			}else {
				result[i].manage = "<button class='btn middle disabled' onclick='base.info()'>선택</button>";
			}
			 */
			result[i].manage = "<button class='btn middle' onclick='base.select("+i+")'>선택</button>";
		}
		return result;
	},
	info:function() {
		parent.$.alert("선택할 수 없습니다.");
	},
	select:function(index){
		var data = base.data[index];
		if(parent.popup.handler[parent.popup.cnt-1] != null){
			parent.popup.handler[parent.popup.cnt-1].call(this,data);
		}
		
		parent.popup.close();
	}
}
$(document).ready(base.init);
$(window).on('hashchange',function(){location.reload();});