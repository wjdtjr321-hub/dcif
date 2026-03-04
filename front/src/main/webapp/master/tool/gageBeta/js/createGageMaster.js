var base = {
	existControlNoArr: [], 
	init: function(){
		base.set();
	},
	set: function(){
		createForm.set({
			width: 1100, 
			title:'계측기 마스터 신규생성', 
			divisionType: null, 
			excelUpload: true, 
			service: '/mes/tool/gageBetaMaster/create', 
			beforeHandler: function(form){
				return true;
			}, 
			afterHandler: function(json){
				setTimeout(function(){
					hash.set({service: 'master/tool/allTypesList'});
				},500);
			}, 
			data: [{
				name: '기본정보', 
				data:
				[[
					{
						title: '관리번호', 
						id: 'tool_no',
						type: 'input', 
						width: 260,
						must: true, 
						upper: true
					}, {
						title: '모델번호',
						id: 'model_no',
						type: 'input',
						width: 260,
						must: true, 
						upper: true
					}, {
						title: '일련번호',
						id: 'tool_sn',
						type: 'input',
						width: 260,
						must: true, 
						upper: true
					}, {
						title: 'Plant',
						id: 'plant',
						type: 'select',
						width: 125,
						data: common.getPlant,
						dataType: 'all',
						must: true,
						excelValidaton: '/mes/master/plant/read'
					}, {
						title: 'revision',
						id: 'revision',
						type: 'input',
						width: 125,
						must: true
					}, {
						title: '계측기명',
						id: 'tool_code',
						type: 'select',
						width: 260,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'measuring_code'}, 
						must: true, 
						excelValidaton: '/mes/system/common/readCodeMaster'
					}, {
						title: 'Project',
						id: 'project_code',
						type:  'select',
						width: 260,
						dataType: 'all',
						data: common.getProject, 
						excelValidaton: '/mes/master/project/read'
					}, {
						title: 'Spec',
						id: 'spec',
						type: 'input',
						width: 260,
						maxLength: 500,
						dataType: 'all',
					}, {
						title: 'Description',
						id: 'description',
						type: 'input',
						width: 260,
						maxLength: 300,
						dataType: 'all'
					}, {
						title: '교정주기',
						id: 'inspection_cycle',
						type: 'input',
						width: 125,
						dataType: 'int', 
						must: true
					}, {
						title: '주기기준',
						id: 'inspection_cycle_unit',
						type: 'select',
						width: 125,
						dataType: 'all', 
						data: common.getCodeMaster,
						dataParam: {type: 'period_unit'}, 
						must: true, 
						excelValidaton: '/mes/system/common/readCodeMaster'
					}, {
						title: '교정범위',
						id: 'correction_range',
						type: 'input',
						width: 260,
						dataType: 'all'
					}, {
						title: '정밀도',
						id: 'accuracy',
						type: 'input',
						width: 260,
						dataType: 'all'
					}, {
						title: '교정점',
						id: 'correction_point',
						type: 'input',
						width: 260,
						dataType: 'all'
					}, {
						title: '담당자',
						id: 'management_user',
						type: 'input',
						width: 125,
						search: function(){base.openUserSearchPopup(base.selectUser)},
						excelValidaton: '/mes/master/user/read'
					}, {
						title: '&nbsp;',
						id: 'management_user_name',
						type: 'input',
						width: 125,
						disable: true, 
						excelHiddenHeader: true
					}, {
						title: '제조사',
						id: 'manufacturer',
						type: 'input',
						width: 125,
						dataType: 'all', 
						search: function(){base.openManufacturerSearchPopup(base.selectManufacturer)},
						dataParam: {type: 'measuring_mafr'},
						excelValidaton: '/mes/system/common/readCodeMaster'
					}, {
						title: '&nbsp;',
						id: 'measuring_mafr',
						type: 'input',
						width: 125, 
						disable: true, 
						excelHiddenHeader: true
					}, {
						title: '교정기관',
						id: 'ins_cmp',
						type: 'input',
						width: 125,
						dataType: 'all',
						search: function(){base.openCaliInstSearchPopup(base.selectCaliInst)}, 
						dataParam: {type: 'measuring_cali_auth'},
						excelValidaton: '/mes/system/common/readCodeMaster'
					}, {
						title: '&nbsp;',
						id: 'measuring_cali_auth',
						type: 'input',
						width: 125, 
						disable: true, 
						excelHiddenHeader: true
					}, {
						title: '대출공정',
						id: 'location',
						type: 'input',
						width: 125,
						dataType: 'all', 
						search: function(){base.openLocationSearchPopup(base.selectLocation)}, 
						dataParam: {type: 'measuring_location'},
						excelValidaton: '/mes/system/common/readCodeMaster'
					}, {
						title: '&nbsp;',
						id: 'measuring_location',
						type: 'input',
						width: 125, 
						disable: true, 
						excelHiddenHeader: true
					}, {
						title: '구매일자',
						id: 'purchase_date',
						type: 'date',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd'
					}, {
						title: '구매비용',
						id: 'purchase_cost',
						type: 'input',
						width: 125,
						dataType: 'int'
					}, {
						title: '교정일자',
						id: 'inspection_date',
						type: 'date',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd', 
						must: true
					}, {
						title: '교정비용',
						id: 'calibration_cost',
						type: 'input',
						width: 125,
						dataType: 'int'
					}, {
						title: '알림주기',
						id: 'alram_cycle',
						type: 'select',
						width: 125,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'alram_cycle'}, 
						excelValidaton: '/mes/system/common/readCodeMaster', 
						help:'관리되는 계측기의 교정일자를 알림 받을 주기입니다.(미설정시 60일 기준으로 안내됩니다.)'
					}, {
						title: '교정구분',
						id: 'next_cali_fg',
						type: 'select',
						width: 125,
						dataType: 'all', 
						data: common.getCodeMaster,
						dataParam: {type: 'next_calibration_flag'}, 
						excelValidaton: '/mes/system/common/readCodeMaster'
					}, {
						title: '자산소유자',
						id: 'proprietor',
						type: 'input',
						width: 125,
						dataType: 'all'
					}
				],[
					{
						title: 'Remark',
						id: 'remark',
						type: 'textarea',
						width: 1070,
						height: 70,
						dataType: 'all'
					}
				],[
					{
						title: '첨부파일',
						id: 'attach',
						type: 'attach',
						width: 1070,
						multiple: true,
						immediate: false,
						row: 6,
						path: '/gage/master/attach/general/',
						targetName: '/gage/master/general',
						accept: '*.*'
					}
				]]
			}
		]});
		// 240227: revision 타입 제한 제거 요청에 의해 주석처리
		/*
		$('#revision').on('keyup', function(e){
			var regExp = /^-$|^[1-9]+$/;
			if(!regExp.test(e.target.value)){
				$(e.target).val('');
				$.alert('숫자 또는 특수문자(-)만 입력 가능합니다.');
			}
		});*/
		base.make();
	},
	make: function(){
		base.searchControlNo();
	}, 
	// 관리번호 중복 체크
	searchControlNo: function(){
		var param = {
			
		};
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: '/mes/tool/gageBetaMaster/read',
			data: param,
			success:function(json, status, res){
				try{
					if(json.data){
					    $.each(json.data, function(index, el){
						    base.existControlNoArr[index] = el.tool_no;
					    });
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   

		});
		
	}, 
	// 제조사 검색 팝업
	openManufacturerSearchPopup: function(handler){
		popup.create({
			           title: '제조사 검색',
			           width: 600,
			           height: 500,
			           type: 'content',
			           href: '/mes/front/master/tool/gageBeta/popup/searchManufacturer.html',
			           handler: handler
			          });
	},
	selectManufacturer: function(data){
		$('#manufacturer').val(data.code);
		$('#measuring_mafr').val(data.code_name);
	},
	// 교정 기관 검색 팝업
	openCaliInstSearchPopup: function(handler){
		popup.create({
			           title: '교정 기관 검색',
			           width: 600,
			           height: 500,
			           type: 'content',
			           href: '/mes/front/master/tool/gageBeta/popup/searchCaliInst.html', 
			           handler: handler
			          });
	},
	selectCaliInst: function(data){
		$('#ins_cmp').val(data.code);
		$('#measuring_cali_auth').val(data.code_name);
	},
	// Location 검색 팝업
	openLocationSearchPopup: function(handler){
		popup.create({
			           title: 'Location 검색',
			           width: 600,
			           height: 500,
			           type: 'content',
			           href: '/mes/front/master/tool/gageBeta/popup/searchLocation.html', 
			           handler: handler
			          });
	}, 
	selectLocation: function(data){
		$('#location').val(data.code);
		$('#measuring_location').val(data.code_name);
	},
	// User 검색 팝업
	openUserSearchPopup: function(handler){
		popup.create({
			           title: 'User 검색',
			           width: 700,
			           height: 500,
			           type: 'content',
			           href: '/mes/front/master/tool/gageBeta/popup/searchUser.html', 
			           handler: handler
			          });
	}, 
	selectUser: function(data){
		$('#management_user').val(data.user_id);
		$('#management_user_name').val(data.name);
	}
}
$(document).ready(base.init);
