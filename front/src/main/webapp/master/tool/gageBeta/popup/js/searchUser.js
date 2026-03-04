var base = {
	pageSize: 5,
	page: (hash.get('page'))?hash.get('page'): 1,
	columns: null, 
	sort: (hash.get('sort'))?hash.get('sort'): 'user_id',
	sortType: (hash.get('sortType'))?hash.get('sortType'): 'ASC',
	grid: null,
	data: null,
	init: function(){
		try{
			base.columns = [
				{
					title: '사용자 ID ',
					id: 'id',
					grid: {
						width: 120, 
						align: 'center', 
						sortable: true
					},
				}, {
					title: '사용자 이름',
					id: 'name',
					grid: {
						width: 120, 
						align: 'center', 
						sortable: true
					},
				}, {
					title: '부서 코드',
					id: 'depart_cd',
					grid: {
						width: 120, 
						align: 'center', 
						sortable: true
					},
				}, {
					title: '부서명',
					id: 'department',
					grid: {
						width: 120, 
						align: 'center', 
						sortable: true
					},
				}, {
					title: '직책',
					id: 'position',
					grid: {
						width: 100, 
						align: 'center', 
						sortable: true
					},
				}, {
					title: '선택',id: 'manage',
					grid: {resizable: false,width: 100, sortable: true}
				}
			]; 		
			base.grid = new ntui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: document.documentElement.offsetHeight-200,
				afterLoad: true,
				rowHeight: 45,
				scrollX: true,
				scrollY: true,
				columns: [],
				sortDefault: [base.sort,base.sortType],
				sortHandler: function(data){
					if(data[0].columnName != 'sortKey'){
						hash.add({'sort': data[0].columnName,'sortType': data[0].ascending==true?'ASC': 'DESC'});
					}
				},
				columnOptions: {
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
			id_like: $("#user_id").val(),
			name_like: $("#name").val(),
			department_like: $('#department').val(),
			depart_cd_like: $('#depart_cd').val(),
			position: $('#position').val()
		};

		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: '/mes/master/user/read',
			data: param,
			success: function(json, status, res){
				try{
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
			result[i].manage = '<button class="btn middle" onclick="base.select(' + i + ')">선택</button>';	
		}
		return result;
	},
	select: function(index){
		var data = base.data[index];
		if(parent.popup){
			if(parent.popup.handler[parent.popup.cnt-1] != null){
				parent.popup.handler[parent.popup.cnt-1].call(this, data);
			}
			parent.popup.close();	
		}
	}
}
$(document).ready(base.init);
$(window).on('hashchange',function(){location.reload();});