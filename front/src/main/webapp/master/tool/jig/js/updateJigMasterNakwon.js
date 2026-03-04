var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq: hash.get('seq'), 
			attach: true, 
			attachTargetSeq: hash.get('seq'), 
			attachTargetName: '/master/tool/attach', 
			history: true, 
			tool_seq: hash.get('seq')
		};
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: '/mes/tool/jigMaster/read',
			data: param,
			success: function(json, status, res){
				try{
					base.set(json);
				}catch(e){
				}
			},
			error:function(e){
			}   
		});
	},
	set:function(data){
		var formData = data.data;
		var attachData = data.files;
		var listData = data.historyData;
		var extraInfo;
		try{
			if(data.data[0].extra){
				extraInfo = JSON.parse(data.data[0].extra);
				for(var keys in extraInfo){
					formData[0][keys] = extraInfo[keys];
				}
			}
		}catch(err){
		}
		
		createForm.set({
			width: 1100,
			title: '치공구 마스터 수정',
			createBtnName: '수정하기', 
			divisionType: 'tab',
			formData: formData,
			attachData: attachData,
			service: '/mes/tool/jigMaster/update', 
			beforeHandler: function(form){
				return true;
			},
			afterHandler: function(json){
				setTimeout(function(){
					location.reload();
				}, 500);
			},
			defaultValue: {
				seq: hash.get('seq'), 
				attachDelete: 'delete' 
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
						upper: true, 
						disable: true
					}, {
						title: 'S/N',
						id: 'tool_sn',
						type: 'input',
						width: 230,
						must: true,
						upper: true, 
						disable: true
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
						must: true, 
						disable: true
					}, {
						title: 'Tool Code',
						id: 'tool_code',
						type: 'select',
						width: 272,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'jig_code', extra_code1: 'M'},
						must: true
					}, {
						title: 'Project',
						id: 'project_code',
						type: 'select',
						width: 311,
						dataType: 'all',
						data: common.getProject,
						excelValidaton: '/mes/master/project/readCode'
					}, {
						title: 'Spec',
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
						width: 632,
						height: 100,
						dataType: 'all'
					}, {
						title: '수정사유',
						id: 'change_remark',
						type: 'textarea',
						width: 418,
						height: 100,
						dataType: 'all',
						must: true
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
			}, {
				name: '치공구 이력', 
				list: true, 
				listData: listData, 
				id: 'history', 
				bodyHeight: document.documentElement.offsetHeight-340, 
				target: 'form1', 
				columns: [
				    {
					    header: '구분',
					    name: 'type_name', 
					    width: 100, 
					    type: 'input',
					    border: false, 
						align: 'center', 
						readonly: true
					}, {
						header: '사유',
						name: 'history_remark', 
						type: 'input',
						border: false, 
						align: 'center', 
						readonly: true
					}, {
						header: '위치',
						name: 'location_name', 
						width: 100,
						type: 'input',
						border: false, 
						align: 'center', 
						readonly: true
					}, {
						header: '수리/대여업체',
						name: 'rental_repair', 
						width: 100,
						type: 'input',
						border: false, 
						align: 'center', 
						readonly: true
					}, {
						header: '처리자',
						name: 'creator_name', 
						width: 100,
						type: 'input',
						border: false, 
						align: 'center', 
						readonly: true
					}, {
						header: '처리일',
						name: 'create_date', 
						width: 150,
						type: 'input',
						border: false, 
						align: 'center', 
						readonly: true
					}
				]
			}
		]});
	    $('#revision').on('keyup', function(e){
			var regExp = /^-$|^[1-9]+$/;
			if(!regExp.test(e.target.value)){
				$(e.target).val('');
				$.alert('숫자 또는 특수문자(-)만 입력 가능합니다.');
			}
		});
	},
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