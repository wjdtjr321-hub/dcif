var base = {
	init: function(){
		base.set();
	},
	set: function(){
		createForm.set({
			width: 1100,
			title: '치공구 마스터 신규생성',
			divisionType: null,
			service: '/mes/tool/jigMaster/create',
			beforeHandler: function(form){
				return true;
			},
			afterHandler: function(json){
				setTimeout(function(){
					hash.set({service: 'master/tool/allTypesList'});
				}, 500);
			},
			data: [{
				name: '기본정보',
				data: 
				[[
					{
						title: 'Tool No', 
						id: 'tool_no', 
						type: 'input', 
						width: 229,
						must: true,
						upper: true
					}, {
						title: 'S/N',
						id: 'tool_sn',
						type: 'input',
						width: 230,
						must: true,
						upper: true
					}, {
						title: 'Plant',
						id: 'plant',
						type: 'select',
						width: 153,
						data: common.getPlant,
						dataType: 'all',
						must: true,
					}, {
						title: 'revision',
						id: 'revision',
						type: 'input',
						width: 136,
						must: true
					}, {
						title: 'Tool Code',
						id: 'tool_code',
						type: 'select',
						width: 272,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'jig_code', extra_code1: 'M'},
						must: true,
						help: '치공구에 해당하는 Tool Code만 나열됩니다.'
					}, {
						title: 'Project',
						id: 'project_code',
						type: 'select',
						width: 311,
						dataType: 'all',
						data: common.getProject,
						excelValidaton: '/mes/master/project/readCode'
					}, {
						title: 'Part No.',
						id: 'spec',
						type: 'input',
						width: 311,
						maxLength: 500,
						dataType: 'all'
					}, {
						title: 'Description',
						id: 'description',
						type: 'input',
						width: 418,
						maxLength: 300,
						dataType: 'all'
					}, {
						title: 'Class',
						id: 'tool_class',
						type: 'select',
						width: 204,
						dataType: 'all',
						data: common.getCommonCode,
						dataParam: {type: 'tool_class'},
						excelValidaton: '/mes/master/common/getCommonCode'
					}, {
						title: '검사주기',
						id: 'inspection_cycle',
						type: 'input',
						width: 133,
						dataType: 'int'
					}, {
						title: '주기기준',
						id: 'inspection_cycle_unit',
						type: 'select',
						width: 132,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'period_unit'}
					}, {
						title: '대여자산',
						id: 'rental_comp_nm',
						type: 'input',
						width: 180,
						dataType: 'all'
					}, {
						title: 'CTL No.',
						id: 'control_no',
						type: 'input',
						width: 180,
						dataType: 'all'
					}, {
						title: 'Tool Maker',
						id: 'manufacturer',
						type: 'input',
						width: 180,
						search: function(){base.openManufacturerSearchPopup(base.selectManufacturer)}
					}, {
						title: '위치',
						id: 'location',
						type: 'select',
						width: 272,
						maxLength: 400,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'jig_location', extra_code1: 'B'}
					}
				], [
					{
						title: 'Remark',
						id: 'remark',
						type: 'textarea',
						width: 1060,
						height: 100,
						dataType: 'all'
					}
				], [
					{
						title: '첨부파일',
						id: 'attach',
						type: 'attach',
						width: 1060,
						height: 240,
						multiple: true,
						immediate: false,
						row: 6,
						path: '/master/tool/',
						targetName: '/master/tool/attach',
						accept: '*.*'
					}
				]]
			}
		]});
		/*$('#revision').on('keyup', function(e){
			var regExp = /^-$|^[1-9]+$/;
			if(!regExp.test(e.target.value)){
				$(e.target).val('');
				$.alert('숫자 또는 특수문자(-)만 입력 가능합니다.');
			}
		});*/
	},
	// 제조사 검색 팝업
	openManufacturerSearchPopup: function(handler){
		popup.create({title: '제조사 검색', width: 700, height: 550, type: 'content', 
		href: '/mes/front/master/tool/jig/popup/searchManufacturer.html', handler: handler});
	},
	selectManufacturer: function(data){
		$('#manufacturer').val(data.code);
		$('#vendor_name').val(data.code_name);
	}
}
$(document).ready(base.init);
