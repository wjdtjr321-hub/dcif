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
			title: '절삭공구 마스터 수정', 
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
						title: '물품번호', 
						id: 'tool_no', 
						type: 'input', 
						width: 229,
						must: true,
						upper: true
					}, {
						title: '대분류',
						id: 'tool_code',
						type: 'select',
						width: 230,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'tool_code', extra_code1: 'C'},
						must: true,
						help: '절삭공구에 해당하는 대분류만 나열됩니다.'
					}, {
						title: '중분류',
						id: 'mid_category',
						type: 'input',
						width: 204,
						dataType: 'all',
					}, {
						title: '소분류',
						id: 'tool_subcategory',
						type: 'input',
						width: 204,
						dataType: 'all',
					},{
						title: 'revision',
						id: 'revision',
						type: 'input',
						width: 136,
						must: true,
					},{
						title: 'Name',
						id: 'tool_sn',
						type: 'input',
						width: 130,
						dataType: 'all',
						must: true,
					}, {
						title: 'Cutter Dia.(D)',
						id: 'cutter_diameter',
						type: 'input',
						width: 120,
						maxLength: 400,
						dataType: 'all'
					}, {
						title: 'Shank Dia.(d1)',
						id: 'shank_diameter',
						type: 'input',
						width: 120,
						maxLength: 400,
						dataType: 'all'
					}, {
						title: 'Neck Dia.(d2)',
						id: 'neck_diameter',
						type: 'input',
						width: 120,
						maxLength: 400,
						dataType: 'all'
					} , {
						title: 'Flute LH(FL)',
						id: 'flute_lh',
						type: 'input',
						width: 120,
						maxLength: 500,
						dataType: 'all'
					}, {
						title: 'Corner R(R)',
						id: 'corner_radius',
						type: 'input',
						width: 120,
						maxLength: 500,
						dataType: 'all'
					}, {
						title: 'OVA LH(L)',
						id: 'ova_lh',
						type: 'input',
						width: 120,
						maxLength: 500,
						dataType: 'all'
					}, {
						title: 'Flute No.(Fn)',
						id: 'flute_no',
						type: 'input',
						width: 120,
						maxLength: 500,
						dataType: 'all'
					}, {
						title: 'DWG No.',
						id: 'dwg_no',
						type: 'input',
						width: 154,
						dataType: 'all'
					},{
						title: 'Material',
						id: 'material',
						type: 'input',
						width: 134,
						dataType: 'all'
					},{
						title: 'Specify',
						id: 'spec',
						type: 'input',
						width: 311,
						maxLength: 500,
						dataType: 'all',
						upper: true
					},{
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
					}
				]
				,[
					{
						title: 'Holder류 항목정의',
						id: 'description',
						type: 'input',
						width: 418,
						maxLength: 300,
						dataType: 'all'
					},{
						title: 'TYPE',
						id: 'holder_type',
						type: 'input',
						width: 204,
						maxLength: 500,
						dataType: 'all'
					},{
						title: 'HOLDER 규격',
						id: 'holder_spec',
						type: 'input',
						width: 204,
						maxLength: 500,
						dataType: 'all'
					}
				]
				,[
					{
						title: '단가',
						id: 'tool_price',
						type: 'input',
						width: 184,
						maxLength: 400,
						dataType: 'decimal'
					}, {
						title: 'MOQ',
						id: 'min_order_qty',
						type: 'input',
						width: 184,
						maxLength: 500,
						dataType: 'int'
					}, {
						title: '재연마횟수',
						id: 'grind_qty',
						type: 'input',
						width: 184,
						maxLength: 400,
						dataType: 'int',
					}, {
						title: '재연마가격',
						id: 'grind_price',
						type: 'input',
						width: 184,
						maxLength: 400,
						dataType: 'decimal',
					},{
						title: 'Location',
						id: 'location',
						type: 'select',
						width: 288,
						maxLength: 400,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'tool_location', extra_code1: 'B'}
					}, 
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