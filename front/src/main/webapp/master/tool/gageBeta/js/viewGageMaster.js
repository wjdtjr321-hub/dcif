var base = {
	costAuth: ((sessionStorage.getItem('company') == 'L02460' && (sessionStorage.getItem('depart_cd') == 'T043' || sessionStorage.getItem('depart_cd') == 'T022') || sessionStorage.getItem('company') != 'L02460') ? true : false),  
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq: hash.get('seq'),
			attach: true,			   
			attachTargetSeq: hash.get('seq'),
			attachTargetName: '/gage/master/general', 
			tool_seq: hash.get('seq'), 
			exceptDelete: true, 
			history: true,   
		};
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: '/mes/tool/gageBetaMaster/read',
			data: param,
			success: function(json, status, res){
				try{
					base.set(json);
				}catch(e){
					console.log(e);
				}
			},
			error: function(e){
				console.log(e);
			}   
		});
	},
	set:function(data){
		var formData = data.data;
		var attachData = data.files;
		var listData = data.historyData;
		if(listData){
			for(var i=0; i<listData.length; i++){
				listData[i].repair_or_rental_company = listData[i].repair_or_rental_company ? listData[i].repair_or_rental_company.replaceAll('"', '') : listData[i].repair_or_rental_company;
			}
		}
		createForm.set({
			width: 1100, 
			makeType: 'view',   
			title: '계측기 마스터 상세 조회', 
			divisionType: 'tab', 
			defaultValue: {
				seq: hash.get('seq'), 
				attachDelete: 'delete' 
			}, 
			formData: formData, 
			attachData: attachData, 
			beforeHandler: function(form){
				return true;
			}, 
			afterHandler: function(json){
			},
			data:[{
				name:'기본정보', 
				data:
				[[
					{
						title: '관리번호', 
						id: 'tool_no',
						type: 'input', 
						width: 260
					},{
						title: '모델번호',
						id: 'model_no',
						type: 'input',
						width: 260
					},{
						title: '일련번호',
						id: 'tool_sn',
						type: 'input',
						width: 260,
						must: true
					},{
						title: 'Plant',
						id: 'plant',
						type: 'select',
						width: 125,
						data: common.getPlant,
						dataType: 'all'
					},{
						title: 'revision',
						id: 'revision',
						type: 'input',
						width: 125,
						must: true,
					},{
						title: '계측기명',
						id: 'measuring_code',
						type: 'select',
						width: 260,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {type: 'measuring_code'}
					},{
						title: 'Project',
						id: 'project_code',
						type:  'select',
						width: 260,
						dataType: 'all',
						data: common.getProject,
						excelValidaton: '/mes/master/project/readCode',
					},{
						title: 'Spec',
						id: 'spec',
						type: 'input',
						width: 260,
						maxLength: 500,
						dataType: 'all',
					},{
						title: 'Description',
						id: 'description',
						type: 'input',
						width: 260,
						maxLength: 300,
						dataType: 'all'
					},{
						title: '교정주기',
						id: 'inspection_cycle',
						type: 'input',
						width: 125,
						dataType: 'int'
					},{
						title: '주기기준',
						id: 'inspection_cycle_unit_name',
						type: 'input',
						width: 125,
						dataType: 'all', 
						must: true
						
					},{
						title: '교정범위',
						id: 'correction_range',
						type: 'input',
						width: 260,
						dataType: 'all'
					},{
						title: '정밀도',
						id: 'accuracy',
						type: 'input',
						width: 260,
						dataType: 'int'
					},{
						title: '교정점',
						id: 'correction_point',
						type: 'input',
						width: 260,
						dataType: 'int'
					}, {
						title: '담당자',
						id: 'management_user',
						type: 'input',
						width: 125
					}, {
						title: '&nbsp;',
						id: 'management_user_name',
						type: 'input',
						width: 125,
						disable: true
					},{
						title: '제조사',
						id: 'manufacturer',
						type: 'input',
						width: 125,
						dataType: 'all'
					},{
						title: '&nbsp;',
						id: 'measuring_mafr',
						type: 'input',
						width: 125,
						disable: true
					},{
						title: '교정기관',
						id: 'ins_cmp',
						type: 'input',
						width: 125,
						dataType: 'all'
					},{
						title: '&nbsp;',
						id: 'measuring_cali_auth',
						type: 'input',
						width: 125,
						disable: true
					},{
						title: '대출공정',
						id: 'location',
						type: 'input',
						width: 125,
						dataType: 'all'
					},{
						title: '&nbsp;',
						id: 'measuring_location',
						type: 'input',
						width: 125,
						disable: true
					},{
						title: '구매일자',
						id: 'purchase_date',
						type: 'input',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd'
					},{
						title: '구매비용',
						id: 'purchase_cost',
						type: 'input',
						width: 125,
						dataType: 'all'
					},{
						title: '교정일자',
						id: 'inspection_date',
						type: 'input',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd'
					},{
						title: '차기교정일자',
						id: 'next_cali_date',
						type: 'input',
						width: 125,
						dataType: 'date',
						format: 'yy/mm/dd'
					},{
						title: '교정비용',
						id: 'calibration_cost',
						type: 'input',
						width: 125,
						dataType: 'int',
						hidden: true
					},{
						title: '알림주기',
						id: 'alram_cycle_value',
						type: 'select',
						width: 125,
						dataType: 'all', 
						data: common.getCodeMaster,
						dataParam: {type: 'alram_cycle'}, 
						help:'관리되는 계측기의 교정일자를 알림 받을 주기입니다.(미설정시 60일 기준으로 안내됩니다.)'
					},{
						title: '교정구분',
						id: 'next_cali_fg',
						type: 'input',
						width: 125
					},{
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
						height: 240,
						multiple: true,
						immediate: false,
						row: 6,
						targetName: '/gage/master/general'
					}
				]]
			},{
				name:'계측기 이력',
				list: true,
				listData: listData,
				id: 'history',
				bodyHeight: document.documentElement.offsetHeight-340,
				target: 'form1',
				columns:[
					{header:'구분',name:'type_name', width:100, type:'input', border:false, textAlign:'center'},
					{header:'사유',name:'history_remark', type:'input', border:false},
					{header:'위치',name:'location_name', width:150, type:'input', border:false, textAlign:'center'},
					{header:'수리/대여업체', name:'repair_or_rental_company', width:100, type:'input', border:false, textAlign:'center'},
					{header:'처리자', name:'creator_name', width:100, type:'input', border:false, textAlign:'center'},
					{header:'처리일', name:'create_date', width:150, type:'input', border:false, textAlign:'center'}
				]
			}
		]});
		base.processThousandUnitComma('#purchase_cost', data.data[0].purchase_cost);
		base.processThousandUnitComma('#calibration_cost', data.data[0].calibration_cost);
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
	processThousandUnitComma: function(targetObj, originalVal){
		if(originalVal){
			var resultValue = Number(originalVal).toLocaleString('ko-KR');
			$(targetObj).val(resultValue);
		}
	}
}
$(document).ready(base.init);