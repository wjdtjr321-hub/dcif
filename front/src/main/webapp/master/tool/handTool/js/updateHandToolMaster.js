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
			type:"POST",
			dataType:"json",
			url:"/mes/tool/handToolMaster/read",
			data:param,
			success:function(json, status, res){
				try{
					base.set(json);
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	set:function(data){
		var formData = data.data;
		var attachData = data.files;
		var listData = data.historyData;
		var extraInfo;
		try{
			extraInfo = JSON.parse(data.data[0].extra);
			for(var keys in extraInfo){
				formData[0][keys] = extraInfo[keys];
			}	
		}catch(err){
			console.log('Error : ', err.message);
		}
		createForm.set({
			width: 1100,
			title: '수공구 마스터 수정', 
			createBtnName: '수정하기', 
			divisionType: 'tab', 
			formData: formData,
			attachData: attachData,
			service: '/mes/tool/handToolMaster/update', 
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
						must: true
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
						dataParam: {type: 'tool_code', extra_code1: 'H'},
						must: true,
						help: '수공구에 해당하는 Tool Code만 나열됩니다.'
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
						data: common.getCommonCode,
						dataParam: {type: 'inspection_cycle_unit'}
					}, {
						title: '공구수명(Hr)',
						id: 'tool_life',
						type: 'input',
						width: 132,
						dataType: 'int'
					}, {
						title: '구매일자',
						id: 'purchase_date',
						type: 'date',
						dataType: 'date',
						format: 'yy/mm/dd'
					}, {
						title: 'Location',
						id: 'location',
						type: 'select',
						width: 241,
						maxLength: 400,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'tool_location', extra_code1: 'B'}
					}, {
						title: '공구 경(D)',
						id: 'tool_diameter',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: '공구 R or A',
						id: 'tool_r',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: '공구 날수(F)',
						id: 'tool_knife',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: '제조사',
						id: 'manufacturer',
						type: 'input',
						width: 130,
						maxLength: 500,
						dataType: 'all',
						search: function(){base.openManufacturerSearchPopup(base.selectManufacturer)}
					}, {
						title: '&nbsp;',
						id: 'vendor_name',
						type: 'input',
						width: 278,
						disable: true
					}, {
						title: 'O.D',
						id: 'tool_od',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: 'ID',
						id: 'tool_id',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: 'W',
						id: 'tool_width',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: '공구길이(L)',
						id: 'tool_length',
						type: 'input',
						width: 204,
						maxLength: 500,
						dataType: 'decimal'
					}, {
						title: '낱장(FL)',
						id: 'tool_fl',
						type: 'input',
						width: 204,
						maxLength: 500,
						dataType: 'decimal'
					}, {
						title: '공구가격',
						id: 'tool_price',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: 'INSERT 가격',
						id: 'insert_price',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: '연마가격',
						id: 'grind_price',
						type: 'input',
						width: 204,
						maxLength: 400,
						dataType: 'decimal',
					}, {
						title: '재종',
						id: 'tool_kind',
						type: 'input',
						width: 204,
						maxLength: 500,
						dataType: 'all'
					}
				], [
					{
						title: 'Remark',
						id: 'remark',
						type: 'textarea',
						width: 632,
						height: 100,
						dataType: 'all'
					},{
						title:'수정사유',
						id:'change_remark',
						type:'textarea',
						width:418,
						height:100,
						dataType:'all',
						must:true
					}
				],[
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
				name: '공구 이력', 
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
						name: 'histoy_remark', 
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
		href: '/mes/front/master/tool/handTool/popup/searchManufacturer.html?popgbn=popup', handler: handler});
	},
	selectManufacturer: function(data){
		$('#manufacturer').val(data.code);
		$('#vendor_name').val(data.code_name);
		$('#form2 input, #form2 select').each(function(){
			$(this).val(data[$(this).attr('id')]);
		});
	}
}
$(document).ready(base.init);