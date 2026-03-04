var base = {
	pageSize:25,
	sort:(hash.get("sort"))?hash.get("sort"):"rule_name",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	grid:null,
	data:null,
	init:function(){
		try{
			base.columns = [{
					title:"규칙명",id:"rule_name",
					grid:{resizable: false,width:150, sortable:true},
				},{
					title:"전체 자릿수",id:"sequence_digits",
					grid:{resizable: false,width:80, align:"center", sortable:true},
				},{
					title:"접두사",id:"prefix",
					grid:{resizable: false,width:150, align:"center", sortable:true},
				},{
					title:"날짜 패턴",id:"date_pattern",
					grid:{align:"center", sortable:true,resizable:false},
				},{
					title:"현재 시퀀스",id:"current_sequence_value",
					grid:{align:"center", sortable:true,resizable:false},
				},{
					title:"Order Category",id:"order_category",
					grid:{align:"center", sortable:true,resizable:false},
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
			parent.common.getOrderCategory($("#order_category"),{"type":"SO"});

			setTimeout(() => {
				$("#order_category").val(parent.$("#order_category").val());
				base.load();
			}, 200);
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
			,rule_name:$("#rule_name").val()
			,order_category:$("#order_category").val()
		};
		param = Object.assign(param,hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/product/numberGenerationRule/read",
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