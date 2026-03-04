var base = {
	costAuth: ((sessionStorage.getItem('company') == 'L02460' && (sessionStorage.getItem('depart_cd') == 'T043' || sessionStorage.getItem('depart_cd') == 'T022') || sessionStorage.getItem('company') != 'L02460') ? true : false),  
	init:function(){
		base.load();
	},
	load: function(){
		var param = {
			seq: hash.get('seq'),
			attach: true,			   
			attachTargetSeq: hash.get('seq'),
			attachTargetName: '/gage/master/general', 
			tool_seq: hash.get('seq'), 
			exceptDelete: true
		};
		$.ajax({ 
			type:'POST',
			dataType:'json',
			url:'/mes/tool/gageBetaMaster/read',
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
		var extraInfo = JSON.parse(data.data[0].extra);
		for(var keys in extraInfo){
			formData[0][keys] = extraInfo[keys];
		}
		createForm.set({
			width: 1100,
			title: '계측기 마스터 수정',
			divisionType: 'tab',
			createBtnName: '수정하기',
			service: '/mes/tool/gageBetaMaster/update',
			defaultValue: {
				seq: hash.get('seq'),
				attachDelete: 'delete', 
				costAuth: base.costAuth
			},
			formData: formData,
			attachData: attachData,
			beforeHandler: function(form){
				return true;
			},
			afterHandler:function(json){
				setTimeout(function(){
					document.location.reload();
				},500);
			},
			data:[{
				name:'기본정보', 
				data:
				[[
					{
						title: '관리번호', 
						id: 'tool_no',
						type: 'input', 
						width: 260,
						must: true, 
						disable: true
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
						disable: true
					}, {
						title: 'Plant',
						id: 'plant',
						type: 'select',
						width: 125,
						data: common.getPlant,
						dataType: 'all',
						must: true, 
						disable: true
					}, {
						title: 'revision',
						id: 'revision',
						type: 'input',
						width: 125,
						must: true, 
						disable: true
					}, {
						title: '계측기명',
						id: 'tool_code',
						type: 'select',
						width: 260,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'measuring_code'},
						must: true
					}, {
						title: 'Project',
						id: 'project_code',
						type:  'select',
						width: 260,
						dataType: 'all',
						data: common.getProject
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
						data: common.getCodeMaster,
						dataParam: {'type': 'period_unit'}, 
						must: true
					}, {
						title: '교정범위',
						id: 'correction_range',
						type: 'input',
						width: 260
					}, {
						title: '정밀도',
						id: 'accuracy',
						type: 'input',
						width: 260
					}, {
						title: '교정점',
						id: 'correction_point',
						type: 'input',
						width: 260
					}, {
						title: '담당자',
						id: 'management_user',
						type: 'input',
						width: 125,
						search: function(){base.openUserSearchPopup(base.selectUser)}
					}, {
						title: '&nbsp;',
						id: 'management_user_name',
						type: 'input',
						width: 125,
						disable: true
					}, {
						title: '제조사',
						id: 'manufacturer',
						type: 'input',
						width: 125,
						dataType: 'all', 
						search: function(){base.openManufacturerSearchPopup(base.selectManufacturer)}
					}, {
						title: '&nbsp;',
						id: 'measuring_mafr',
						type: 'input',
						width: 125,
						disable: true
					}, {
						title: '교정기관',
						id: 'ins_cmp',
						type: 'input',
						width: 125,
						dataType: 'all',
						search: function(){base.openCaliInstSearchPopup(base.selectCaliInst)}
					}, {
						title: '&nbsp;',
						id: 'measuring_cali_auth',
						type: 'input',
						width: 125,
						disable: true
					}, {
						title: '대출공정',
						id: 'location',
						type: 'input',
						width: 125,
						dataType: 'all', 
						search: function(){base.openLocationSearchPopup(base.selectLocation)}
					}, {
						title: '&nbsp;',
						id: 'measuring_location',
						type: 'input',
						width: 125,
						disable: true
					}, {
						title: '구매일자',
						id: 'purchase_date',
						type: 'date',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd', 
						disable: true
					}, {
						title: '구매비용',
						id: 'purchase_cost',
						type: 'input',
						width: 125,
						dataType: 'all', 
						disable: true
					}, {
						title: '교정일자',
						id: 'inspection_date',
						type: 'date',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd', 
						disable: true
					}, {
						title: '차기교정일자',
						id: 'next_cali_date',
						type: 'date',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd', 
						disable: true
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
						help:'관리되는 계측기의 차기교정일자를 알림 받을 주기입니다.(미설정시 60일 기준으로 안내됩니다.)'
					}, {
						title: '교정구분',
						id: 'next_cali_fg',
						type: 'select',
						width: 125,
						dataType: 'all', 
						data: common.getCodeMaster,
						dataParam: {type: 'next_calibration_flag'}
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
						width: 632,
						height: 70,
						dataType: 'all'
					}, {
						title: '수정사유',
						id: 'change_remark',
						type: 'textarea',
						width: 418,
						height: 70,
						dataType: 'all',
						must: true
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
		base.setCostValue();
	},
	setCostValue: function(){		
		//snk일 경우 품질관리팀 및 관리자만 비용관련 데이터 조회 가능
		if(base.costAuth){
	        $('#purchase_cost').closest('span').css('display', 'inline-block');
	        $('#calibration_cost').closest('span').css('display', 'inline-block');
		}else{
			$('#purchase_cost').closest('span').css('display', 'none');
	        $('#calibration_cost').closest('span').css('display', 'none');
		}
	}, 
	// 제조사 검색 팝업
	openManufacturerSearchPopup: function(handler){
		popup.create({
			           title: '제조사 검색',
			           width: 600,
			           height: 500,
			           type: 'content',
			           href: '/mes/front/master/tool/gage/popup/searchManufacturer.html',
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
			           href: '/mes/front/master/tool/gage/popup/searchCaliInst.html', 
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
			           href: '/mes/front/master/tool/gage/popup/searchLocation.html', 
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