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
			service: '/mes/tool/gageManagement/gageMasterCreate', 
			beforeHandler: function(form){
				if(base.validData()){
				    return true;	
				}
			}, 
			afterHandler: function(json){
				setTimeout(function(){
					hash.set({'service':'master/tool/list'});
				},500);
			}, 
			data: [{
				name: "기본정보", 
				data:
				[[
					{
						title: 'Control No.', 
						id: 'tool_no',
						type: 'input', 
						width: 260,
						must: true
					},{
						title: 'Model No.',
						id: 'model_no',
						type: 'input',
						width: 260,
						must: true
					},{
						title: 'S/N',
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
						dataType: 'all',
						must: true
					},{
						title: 'revision',
						id: 'revision',
						type: 'input',
						width: 125,
						must: true
					},{
						title: '장비 Code',
						id: 'tool_code',
						type: 'select',
						width: 260,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {'type': 'measuring_code'}, 
						must: true
					},{
						title: 'Project',
						id: 'project_code',
						type:  'select',
						width: 260,
						dataType: 'all',
						data: common.getProject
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
						dataType: 'int', 
						must: true
					},{
						title: '주기기준',
						id: 'inspection_cycle_unit',
						type: 'select',
						width: 125,
						dataType: 'all', 
						data: common.getCodeMaster,
						dataParam: {'type': 'period_unit'}, 
						must: true
					},{
						title: 'Range(Spec. )',
						id: 'correction_range',
						type: 'input',
						width: 260,
						dataType: 'all'
					},{
						title: 'Accuracy',
						id: 'accuracy',
						type: 'input',
						width: 260,
						dataType: 'all'
					},{
						title: 'Calibration Set Point',
						id: 'correction_point',
						type: 'input',
						width: 260,
						dataType: 'all'
					},{
						title: "교정일자",
						id: "inspection_date",
						type: "date",
						width: 125,
						dataType: "date",
						format: "yy/mm/dd", 
						must: true
					},{
						title: '자산소유자',
						id: 'proprietor',
						type: 'input',
						width: 125,
						dataType: 'all'
					},{
						title: "제조사",
						id: "manufacturer",
						type: "input",
						width: 125,
						dataType: "all", 
						search: function(){base.searchManufacturer(base.selectManufacturer)}
					},{
						title: "&nbsp;",
						id: "measuring_mafr",
						type: "input",
						width: 125, 
						disable: true
					},{
						title: "교정기관",
						id: "ins_cmp",
						type: "input",
						width: 125,
						dataType: "all",
						search: function(){base.searchCaliInst(base.selectCaliInst)}
					},{
						title: "&nbsp;",
						id: "measuring_cali_auth",
						type: "input",
						width: 125, 
						disable: true
					},{
						title: "Location",
						id: "location",
						type: "input",
						width: 125,
						dataType: "all", 
						search: function(){base.searchLocation(base.selectLocation)}
					},{
						title: "&nbsp;",
						id: "measuring_location",
						type: "input",
						width: 125, 
						disable: true
					},{
						title: "구매일자",
						id: "purchase_date",
						type: "date",
						width: 125,
						dataType: "date",
						format: "yy/mm/dd"
					},{
						title: '구매비용',
						id: 'purchase_cost',
						type: 'input',
						width: 125,
						dataType: 'int'
					},{
						title: '교정비용',
						id: 'calibration_cost',
						type: 'input',
						width: 125,
						dataType: 'int'
					},{
						title: "Alram",
						id: "alram_cycle",
						type: 'select',
						width: 125,
						dataType: 'all',
						data: common.getCodeMaster,
						dataParam: {'type': 'alram_cycle'}, 
						help:"관리되는 계측기의 교정일자를 알림 받을 주기입니다.(미설정시 60일 기준으로 안내됩니다.)"
					},{
						title: "교정구분",
						id: "next_cali_fg",
						type: 'select',
						width: 125,
						dataType: 'all', 
						data: common.getCodeMaster,
						dataParam: {type: 'next_calibration_flag'}
					}
				],[
					{
						title: "Remark",
						id: "remark",
						type: "textarea",
						width: 1070,
						height: 70,
						dataType: "all"
					}
				],[
					{
						title: "첨부파일",
						id: "attach",
						type: "attach",
						width: 1070,
						height: 240,
						multiple: true,
						immediate: false,
						row: 6,
						path: "/gage/master/attach/general/",
						targetName: "/gage/master/general",
						accept: "*.*"
					}
				]]
			}
		]});
		base.make();
	},
	make: function(){
		base.searchControlNo();
		//model_no, serial_no, control_no 입력 시 대문자로 제한
		$('#tool_no, #model_no, #tool_sn').addClass('upperInput');
		$('#tool_no, #model_no, #tool_sn').on('keyup', function(e){
			$(e.target).val($(e.target).val().toUpperCase());
		});
		$('#tool_no').on('blur', function(){
			if(base.existControlNoArr.indexOf($('#tool_no').val()) > -1){
				$.alert("이미 존재하는 Control No입니다.");
			}else{
				if($('#tool_no').val() == null || $('#tool_no').val() == ''){
					$.alert("Control No를 입력하세요.");
				}else{
				    $.info("사용 가능한 Control No입니다.");	
				}
			}
		});
	}, 
	// 데이터 검증
	validData: function(){
		if(base.existControlNoArr.indexOf($('#tool_no').val()) > -1){
			$.alert("이미 존재하는 Control No입니다.");
			return false;
		}else{
			return true;
		}
		
	}, 
	// 관리번호 중복 체크
	searchControlNo: function(){
		var param = {
			
		};
		$.ajax({ 
			type: 'POST',
			dataType: 'json',
			url: '/mes/tool/gageManagement/gageMasterRead',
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
	searchManufacturer:function(handler){
		popup.create({
			           title: "제조사 검색",
			           width: 600,
			           height: 500,
			           type: "content",
			           href: "/mes/nfront/gage/master/popup/searchManufacturer.html",
			           handler: handler
			          });
	},
	selectManufacturer:function(data){
		$("#manufacturer").val(data.code);
		$("#measuring_mafr").val(data.code_name);
	},
	// 교정 기관 검색 팝업
	searchCaliInst: function(handler){
		popup.create({
			           title: "교정 기관 검색",
			           width: 600,
			           height: 500,
			           type: "content",
			           href: "/mes/nfront/gage/master/popup/searchCaliInst.html", 
			           handler: handler
			          });
	},
	selectCaliInst: function(data){
		$("#ins_cmp").val(data.code);
		$("#measuring_cali_auth").val(data.code_name);
	},
	// Location 검색 팝업
	searchLocation: function(handler){
		popup.create({
			           title: "Location 검색",
			           width: 600,
			           height: 500,
			           type: "content",
			           href: "/mes/nfront/gage/master/popup/searchLocation.html", 
			           handler: handler
			          });
	}, 
	selectLocation: function(data){
		$("#location").val(data.code);
		$("#measuring_location").val(data.code_name);
	}
}
$(document).ready(base.init);
