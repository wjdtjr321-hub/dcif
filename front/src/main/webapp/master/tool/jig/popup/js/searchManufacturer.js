var base = {
	pageSize: 7,
	sort: (hash.get('sort'))?hash.get('sort'): 'code',
	sortType: (hash.get('sortType'))?hash.get('sortType'): 'ASC',
	page: (hash.get('page'))?hash.get('page'): 1,
	columns: null, 
	grid: null,
	data: null,
	init: function(){
		try{
			base.columns = [{
					title: '제조사코드',
					id: 'mfc_code',
					grid: {
					    resizable: false,
					    width: 100, 
					    align: 'center', 
					    sortable: true
					},
				},{
					title: '제조사명',
					id: 'mfc_name',
					grid: {
						resizable: false,
						width: 460, 
						align: 'center', 
						sortable: true
					},
				},{
					title: '선택',
					id: 'mfc_selected',
					grid: {
						resizable: false,
						width: 90
					}
				}];
				
			base.grid = new ntui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: 320,
				afterLoad: true,
				rowHeaders: ['rowNum'],
				rowHeight: 45,
				scrollX: false,
				scrollY: false,
				columns: [],
				sortDefault: [base.sort, base.sortType],
				sortHandler: function(data){
					if(data[0].columnName != 'sortKey'){
						hash.add({sort: data[0].columnName, sortType: (data[0].ascending == true) ? 'ASC' : 'DESC'});
					}
				},
				columnOptions: {
					frozenCount: -1,
					frozenBorderWidth: 1,
					virtualScrolling: true,
					resizable: true
				}
			});
			base.grid.setColumns(nlist.get(base.columns, 'grid'));
			nlist.set(base.columns);
			base.load();
		}catch(e){
			console.log(e);
			setTimeout(base.init,100);
		}
	},
	search: function(){
		base.load();
	},
	load: function(){
		var param = {
			paging: true,
			page: base.page,
			pageSize: base.pageSize,
			sort: base.sort,
			sortType: base.sortType,
			type: 'jig_vendor',
			extra_code1: 'M', 
			code: $('#search_mfc_code').val(), 
			code_name: $('#search_mfc_name').val()
		};

		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: '/mes/system/common/readCodeMaster',
			data: param,
			success: function(json, status, res){
				try{
					console.log(json)
					base.grid.resetData(base.makeData(json.data));
					$('#pageArea').npaging({
						total: json.total, 
						pageSize: base.pageSize, 
						page: base.page
					});
				}catch(e){
					console.log(e);
				}
			},
			error: function(e){
				console.log(e);
			}   

		});
	},
	makeData: function(json){
		var result = [];
		var data = null;
		base.data = json;
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			result[i].mfc_code = data.code;
			result[i].mfc_name = data.code_name;
			result[i].mfc_selected = '<button class="btn middle" onclick="base.select(' + i + ')">선택</button>';	
		}
		return result;
	},
	select: function(index){
		var data = base.data[index];
		if(parent.popup.handler[parent.popup.cnt-1] != null){
			parent.popup.handler[parent.popup.cnt-1].call(this,data);
			parent.popup.close();
		}
		
		if(parent.npopup.handler[parent.npopup.cnt-1] != null){
			parent.npopup.handler[parent.npopup.cnt-1].call(this,data);
			parent.npopup.close();
		}
	}
}
$(document).ready(base.init);
$(window).on('hashchange',function(){location.reload();});