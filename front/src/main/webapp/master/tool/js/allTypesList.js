var base = {
	columns: null, 
	grid: null, 
	pageSize: (hash.get('page_size')) ? hash.get('page_size') : 25,
	sort: (hash.get('sort')) ? hash.get('sort') : 'A.create_date',
	sortType: (hash.get('sortType')) ? hash.get('sortType') : 'DESC',
	page: (hash.get('page')) ? hash.get('page') : 1,
	init: function(){
		try{
			base.makeGrid();
		}catch(e){
			setTimeout(base.init, 100);
		}
	},
	// 그리드 생성
	makeGrid: function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title: '관리',
				id: 'manage',
				grid: {
				    resizable: false,
				    width: 90
				}
			}, {
				title: 'Tool No',
				id: 'tool_no',
				grid: {
					width: 200, 
					resizable: false, 
					sortable: true,
				    className: 'bold-underline', 
				    onClick: { 
				        handler: base.viewDetails, 
				        args: ['tool_type', 'seq']
					}
				},
				excel: {
					width: 250
				},
				search:{ 
					id: 'tool_no_like', 
					type: 'input', 
					width: 200
				}
			}, {
				title: 'S/N',
				id: 'tool_sn',
				grid: {
					width: 150, 
					align: 'center', 
					sortable: true
				},
				excel: {
					width: 200
				},
				search: {
					id: 'tool_sn_like', 
					type: 'input',
					width: 200
				}
			}, {
				title: 'Revision',
				id: 'revision',
				grid: {
					width: 80, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 150
				},
				search: {
					id: 'revision_like', 
					type: 'input', 
					width: 200
				}
			}, {
				title: '구분', 
				id: 'division', 
				data:  common.getCodeMaster,
				search: {
					id: 'tool_type', 
					type: 'datalist', 
					width: 200, 
					data: common.getCodeMaster, 
					dataParam: {type: 'tool_type', sort: 'sort'}, 
					datalistPaste: true
				}
			}, {
				title: 'Jig Code',
				search: {
					id: 'jig_code',
					type: 'datalist',
					width: 200,
					data: common.getCodeMaster,
					dataParam: {type: 'jig_code'}, 
					datalistPaste: true
				}
			}, {
				title: 'Tool Code',
				id: 'tool_code_name',
				grid: {
					width: 200, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 150
				},
				search: {
					id: 'tool_code',
					type: 'datalist',
					width: 200,
					data: common.getCodeMaster,
					dataParam: {type: 'tool_code'}, 
					datalistPaste: true
				}
			}, {
				title: 'Gage Code',
				search: {
					id: 'gage_code',
					type: 'datalist',
					width: 200,
					data: common.getCodeMaster,
					dataParam: {type: 'measuring_code'}, 
					datalistPaste: true
				}
			}, {
				title: 'Tool Type',
				id: 'tool_type_name',
				grid: {
					width: 80, 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 150
				}
			}, {
				title: 'Class',
				id: 'tool_class',
				grid: {
					width: 80, 
					align: 'center', 
					sortable: true,
					resizable: false},
				excel: {
					width: 150
				},
				search: {
					type: 'datalist',
					width: 200,
					data: common.getCommonCode,
					dataParam: {type: 'tool_class'}, 
					datalistPaste: true
				}
			}, {
				title: '검사주기',
				id: 'inspection_cycle',
				grid: {
					width: 80, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 150
				},
				search: {
					type: 'input',
					width: 200,
					dataType: 'int'
				}
			}, {
				title: '주기기준',
				id: 'inspection_cycle_unit_name',
				grid: {
					width: 80, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 150
				},
				search: {
					id: 'inspection_cycle_unit',
					type: 'datalist',
					width: 200,
					data: common.getCommonCode,
					dataParam: {type: 'inspection_cycle_unit'}, 
					datalistPaste: true
				}
			}, {
				title: 'Spec',
				id: 'spec',
				grid: {
					width: 300, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 300
				},
				search: {
					id: 'spec_like', 
					type: 'input',
					width: 200
				}
			}, {
				title: 'Description',
				id: 'description',
				grid: {
					width: 300, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 300
				},
				search: {
					id: 'description_like', 
					type: 'input',
					width: 200
				}
			}, {
				title: 'Project',
				id: 'project_name',
				grid: {
					width: 200, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 200
				},
				search: {
					id: 'project_code', 
					type: 'datalist',
					width: 200,
					data: common.getProject, 
					datalistPaste: true
				}
			}, {
				title: 'Location',
				id: 'location_name',
				grid: {
					width: 200, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 200
				},
				search: {
					type: 'input',
					width: 200
				}
			}, {
				title: 'Remark',
				id: 'remark',
				grid: {
					width: 200, 
					align: 'center', 
					sortable: true,
					resizable: false
				},
				excel: {
					width: 200
				},
				search: {
					id: 'remark_like', 
					type: 'input',
					width: 200
				}
			}, {
				title: '생성자',
				id: 'creator_name',
				grid: {
					resizable: false,
					width: 150, 
					sortable: true
				},
				excel: {
					width: 150
				},
				search: {
					type: 'input',
					width: 200
				}
			}, {
				title: '생성일',
				id: 'create_date',
				grid: {
					resizable:  false,
					width: 150, 
					sortable: true
				},
				excel: {
					width: 150
				}
			}, {
				title: '생성일(시작)',
				id: 'create_date_from',
				search: {
					type: 'date',
					width: 200
				}
			}, {
				title: '생성일(종료)',
				id: 'create_date_to',
				search: {
					type: 'date',
					width: 200
				}
			}
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight-200,
			afterLoad: true,
			rowHeight: main.rowHeight,
			minRowHeight: main.rowHeight,
			scrollX: true,
			scrollY: true,
			columns: [],
			sortDefault: [base.sort, base.sortType],
			sortHandler: function(data){
				if(data[0].columnName != 'sortKey'){
					hash.add({sort: data[0].columnName,
					          sortType: data[0].ascending==true ? 'ASC' : 'DESC'});
				}
			},
			columnOptions: {
				frozenCount: 4,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns, 'grid'));
		list.set(base.columns, {excel: {api: 'master/tool/allTypesToolRead', exceptDelete: true, fileName: (main.nowMenu.name).replaceAll('/', '-')}});
		base.load();
		base.setSearchOptionEvent();
	}, 
	// 선택한 공구 구분에 따라 검색 옵션 변경
	setSearchOptionEvent: function(){
		if($('#tool_type').val()){
			if($('#tool_type').val() == 'M'){
			    $('.wrap_jig_code').parents('.searchLine').css('display', 'block');
				$('.wrap_tool_code').parents('.searchLine').css('display', 'none');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'none');
			}else if($('#tool_type').val() == 'H'){
				$('.wrap_tool_code').parents('.searchLine').css('display', 'block');
				$('.wrap_jig_code').parents('.searchLine').css('display', 'none');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'none');
			}else if($('#tool_type').val() == 'G'){
				$('.wrap_gage_code').parents('.searchLine').css('display', 'block');
				$('.wrap_jig_code').parents('.searchLine').css('display', 'none');
				$('.wrap_tool_code').parents('.searchLine').css('display', 'none');
			}else{
				
			}
		}else{
			$('.wrap_jig_code').parents('.searchLine').css('display', 'none');
		    $('.wrap_tool_code').parents('.searchLine').css('display', 'none');
			$('.wrap_gage_code').parents('.searchLine').css('display', 'none');
		}
		$('.wrap_tool_type').find('.multiBtn').css('display', 'none');
		$('#tool_type').on('change', function(){
			var selectedDivision = $('#tool_type').val();
			
			if(selectedDivision == 'M'){
				delete search.paste.datas['tool_code'];
				delete search.datalistPaste.datas['tool_code'];
				
				delete search.paste.datas['gage_code'];
				delete search.datalistPaste.datas['gage_code'];
				
				$('#tool_code').val('');
				$('#gage_code').val('');
				
				$('.wrap_tool_code').parents('.searchLine').css('display', 'none');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'none');

				$('.wrap_jig_code').parents('.searchLine').css('display', 'block');
			}else if(selectedDivision == 'H'){
				delete search.paste.datas['jig_code'];
				delete search.datalistPaste.datas['jig_code'];
				
				delete search.paste.datas['gage_code'];
				delete search.datalistPaste.datas['gage_code'];
				
				$('#jig_code').val('');
				$('#gage_code').val('');
				
				$('.wrap_jig_code').parents('.searchLine').css('display', 'none');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'none');

				$('.wrap_tool_code').parents('.searchLine').css('display', 'block');
			}else if(selectedDivision == 'G'){
				delete search.paste.datas['jig_code'];
				delete search.datalistPaste.datas['jig_code'];
				
				delete search.paste.datas['tool_code'];
				delete search.datalistPaste.datas['tool_code'];
				
				$('#jig_code').val('');
				$('#tool_code').val('');
				
				$('.wrap_jig_code').parents('.searchLine').css('display', 'none');
				$('.wrap_tool_code').parents('.searchLine').css('display', 'none');

				$('.wrap_gage_code').parents('.searchLine').css('display', 'block');
			}else{
				
			}
		});
	}, 
	load:function(){
		var param = {
			paging: true,
			page: base.page,
			pageSize: base.pageSize,
			sort: base.sort,
			sortType: base.sortType, 
			exceptDelete: true,
			except_extra_code:"C",
		};
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:'POST',
			dataType:'json',
			url:'/mes/master/tool/allTypesToolRead',
			data:param,
			success:function(json, status, res){
				try{
					base.grid.resetData(base.makeData(json.data));
					$('#pageArea').paging({
						total: json.total, 
						pageSize: base.pageSize, 
						page: base.page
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
	makeData: function(json){
		var result = [];
		var updateBtn = '<button class="btn xsmall" onclick="base.updateTool(this)">수정</button>' ;
		for(var i=0; i<json.length; i++){
			data = json[i];
			result[i] = data;
			if(result[i].management_flag == 'X'){
				if(result[i].status != 'A' && result[i].status != 'B'){
					updateBtn = '<button class="btn xsmall disabled" onclick="$.alert(\'생성 또는 보관 상태의 Tool만 수정 가능합니다.\')">수정</button>' ;
				}else{
					updateBtn = '<button class="btn xsmall" onclick="base.updateTool(this)">수정</button>' ;
				}
			    result[i].manage = '<span class="btn-group" tool_type="' + data.tool_type + '" seq=' + data.seq + ' tool_no="' + data.tool_no + '" tool_sn="' + data.tool_sn + '" revision="' + data.revision + '">' 
				                     + updateBtn
							         + '<button class="btn xsmall color red disabled" onclick="$.alert(\'관리중인 Tool마스터는 삭제할수 없습니다.\')">삭제</button>'
				                   '</span>';
			}else{
				result[i].manage = '<span class="btn-group" tool_type="' + data.tool_type + '" seq=' + data.seq + ' tool_no="' + data.tool_no + '" tool_sn="' + data.tool_sn + '" revision="' + data.revision + '">' 
				                     + updateBtn
							         + '<button class="btn xsmall color red" onclick="base.openRemovePopup(this)">삭제</button>'
				                   '</span>';
			}
		}		
		return result;
	},
	// Tool No 클릭 이벤트: Tool 상세 정보 조회 화면으로 이동
	viewDetails: function(tool_type, seq){
		
		var serviceUrl = '';
		if(tool_type == 'M'){
			if(sessionStorage.getItem("company") == "LZ0006"){
				serviceUrl = 'master/tool/jig/viewJigMasterNakwon&seq=' + seq;
			}else{
				serviceUrl = 'master/tool/jig/viewJigMaster&seq=' + seq;
			}
		}else if(tool_type == 'H'){
			serviceUrl = 'master/tool/handTool/viewHandToolMaster&seq=' + seq;
	    }else if(tool_type == 'G'){
		    serviceUrl = 'master/tool/gageBeta/viewGageMaster&seq=' + seq;
		}else{
			
		}
		hash.set({service: serviceUrl});
	},
	// 관리 컬럼의 수정 버튼 클릭 이벤트: Tool 정보 수정 화면으로 이동
	updateTool: function(obj){
		var target = $(obj).closest('span');
		var tool_type = $(target).attr('tool_type');
		var seq = $(target).attr('seq');
		var serviceUrl = '';
		
		if(tool_type =='M'){
			if(sessionStorage.getItem("company") == "LZ0006"){
				serviceUrl = 'master/tool/jig/updateJigMasterNakwon&seq=' + seq;
			}else{
				serviceUrl = 'master/tool/jig/updateJigMaster&seq=' + seq;
			}
		}else if(tool_type =='H'){
			serviceUrl = 'master/tool/handTool/updateHandToolMaster&seq=' + seq;
		}else if(tool_type == 'G'){
			serviceUrl = 'master/tool/gageBeta/updateGageMaster&seq=' + seq;
		}else{
		}
		hash.set({service: serviceUrl});	
	},
	//삭제 팝업 오픈 이벤트
	openRemovePopup: function(obj){
		var target = $(obj).closest('span');
		var tool_no = $(target).attr('tool_no');
		var tool_sn = $(target).attr('tool_sn');
		var revision = $(target).attr('revision');
		
		popup.create({
			title: 'Tool 마스터 삭제', 
			width: 320,
			height: 202,
			type: 'confirm',
			message: 'Tool No : ' + tool_no +
			         ' <br> Serial No : ' + tool_sn + 
			         ' <br> Revision :  ' + revision + 
			         ' <br>해당 Tool 데이터를 삭제하시겠습니까?',
			button: [{
				title: '<strong>네</strong> (삭제)', 
					keyCode: 13, 
					handler: function(){
						base.removeTool(target);
						popup.close();
					}, 
					cssClass: 'btn color red middle'
				},{
					title: '<strong>아니오</strong> (취소)', 
					keyCode: 27, 
					handler: function(){
						popup.close();
					}, 
					cssClass: 'btn middle'
				}						
			]
		});
	},
	//Tool Master 삭제
	removeTool: function(obj){
		var tool_sort = $(obj).attr('tool_type');
		var deleteUrl = '';
		
		var param = {
			tool_no: $(obj).attr('tool_no'),
			tool_sn: $(obj).attr('tool_sn'),
			revision: $(obj).attr('revision')
		};
		
		if(tool_sort == 'M'){
			deleteUrl = '/mes/tool/jigMaster/delete';
		}else if(tool_sort == 'H'){
			deleteUrl = '/mes/tool/handToolMaster/delete';
		}else if(tool_sort == 'G'){
			deleteUrl = '/mes/tool/gageBetaMaster/delete';
		}
		
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: deleteUrl,
			data: param,
			success: function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info('삭제되었습니다.');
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
		base.grid.setBodyHeight(windowHeight - 200);
	}
});