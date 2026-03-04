var base = {
	company: sessionStorage.getItem("company"),
	baseData: null,
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, attach: true
			, attachTargetSeq: hash.get("seq")
			, attachTargetName: "/master/material/attach,/master/material/photo"
			, material: $("#material").val()
			, plant: hash.get("plant")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/material/read",
			data: param,
			success: function (json, status, res) {
				try {
					base.set(json);
					//고도화 업체인 경우 특정 필드 및 탭 display
					if (mesConfig.is_noncore()) {
						$('.stock_account').parent().css('display', 'inline-block');
						$('.warehouse').parent().css('display', 'inline-block');
						$('.bin').parent().css('display', 'inline-block');
						$('button.tab:nth(2)').css('display', 'inline-block');
						$('button.tab:nth(3)').css('display', 'inline-block');
					} else {
						$('.stock_account').parent().css('display', 'none');
						$('.warehouse').parent().css('display', 'none');
						$('.bin').parent().css('display', 'none');
						$('button.tab:nth(2)').css('display', 'none');
						$('button.tab:nth(3)').css('display', 'none');
					}
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	set: function (data) {
		var formData = data.data;
		var attachData = data.files;
		var listData = data.itemData;
		var extraM, extraP;
		//snk 데이터 치환(코드 -> 명칭)
		try {
			extraM = JSON.parse(formData[0].extra_m);
			for (var keys in extraM) {
				if (keys == 'stock_account') {
					var stockAccountData = common.getNCommonCodeSync({ 'type': keys, 'code': extraM[keys] });
					formData[0][keys] = stockAccountData.data[0].code_name;
				} else {
					formData[0][keys] = extraM[keys];
				}
			}
			extraP = JSON.parse(formData[0].extra_p);
			for (var keys in extraP) {
				if (keys == 'warehouse') {
					var warehouseData = common.getWarehouseSync({ 'warehouse': extraP[keys] });
					formData[0][keys] = warehouseData.data[0].name
				} else {
					formData[0][keys] = extraP[keys];
				}
			}
		} catch (e) {

		}

		base.baseData = [{
			name: "자재 기본정보"
			, data:
				[[
					{
						title: "Material"
						, id: "material"
						, type: "input"
						, width: (mesConfig.is_noncore() ? 230 : 430)
						, dataType: "all"
						, must: true
					}, {
						title: "Plant"
						, id: "plant"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 150 : 200)
						, data: common.getPlant
						, dataType: "all"
						, must: true
					}, {
						title: "자재구분"
						, id: "material_type_name"
						, type: "select"
						, width: 210
						, data: common.getCommonCode
						, dataParam: { "type": "material_type" }
						, dataType: "all"
					}, {
						title: "기본 단위(UOM)"
						, id: "uom"
						, type: "select"
						, width: 100
						, data: common.getUomCode
						, dataType: "all"
					}, {
						title: "입고계정"
						, id: "stock_account"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, dataParam: { 'code_type': 'stock_account' }
						, dataType: "all"
					}
				], [
					{
						title: "Description"
						, id: "description"
						, type: "input"
						, width: 480
						, dataType: "all"
					}, {
						title: "Spec"
						, id: "spec"
						, type: "input"
						, width: 480
						, dataType: "all"
					}
				], [
					{
						title: "사이즈(Thickness)"
						, id: "thickness"
						, type: "input"
						, width: 160
						, dataType: "decimal"
						, point: 3
					}, {
						title: "사이즈(Width)"
						, id: "width"
						, type: "input"
						, width: 160
						, dataType: "decimal"
						, point: 3
					}, {
						title: "사이즈(Length)"
						, id: "length"
						, type: "input"
						, width: 160
						, dataType: "decimal"
						, point: 3
					}, {
						title: "사이즈 단위(UOM)"
						, id: "size_uom"
						, type: "select"
						, width: 140
						, data: common.getUomCode
						, dataParam: { "category": "L" }
						, dataType: "all"
					}, {
						title: "무게(Weight)"
						, id: "weight"
						, type: "input"
						, width: 160
						, dataType: "decimal"
						, point: 3
					}, {
						title: "무게 단위(UOM)"
						, id: "weight_uom"
						, type: "select"
						, width: 140
						, data: common.getUomCode
						, dataParam: { "category": "W" }
						, dataType: "all"
					}
				], [
					{
						title: "TR"
						, id: "tr"
						, type: "input"
						, width: 235
						, dataType: "text"
					}, {
						title: "IR"
						, id: "ir"
						, type: "input"
						, width: 235
						, dataType: "text"
					}, {
						title: "EFC"
						, id: "efc"
						, type: "input"
						, width: 235
						, dataType: "text"
					}, {
						title: "MFC"
						, id: "mfc"
						, type: "input"
						, width: 235
						, dataType: "text"
					}
				], [
					{
						title: "Remark"
						, id: "remark"
						, type: "textarea"
						, width: 970
						, height: 100
					}
				], [
					{
						title: "작업안전보고수칙"
						, id: "work_safety_report_rule"
						, type: "textarea"
						, width: 970
						, height: 100
					}
				], [
					{
						title: "첨부파일"
						, id: "attach"
						, type: "attach"
						, width: 480
						, height: 240
						, multiple: true
						, immediate: false
						, row: 6
						, path: "/master/material/"
						, targetName: "/master/material/attach"
						, accept: "*.*"
					}, {
						title: "형상정보"
						, id: "attach_photo"
						, type: "attach"
						, width: 480
						, height: 240
						, preview: true
						, multiple: true
						, immediate: false
						, row: 6
						, path: "/master/material/"
						, targetName: "/master/material/photo"
						, maxSize: 100
						, accept: ".jpg,.png,.gif"
					}
				]]
		}, {
			name: "PLANT 정보"
			, data:
				[[
					{
						title: "Project"
						, id: "project_name"
						, type: "select"
						, data: common.getProject
						, width: 230
						, dataType: "all"
					}, {
						title: "W/H"
						, id: "warehouse"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, dataType: "all"
					}, {
						title: "BIN"
						, id: "bin"
						, type: "input"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, dataType: "all"
					}, {
						title: "호기관리"
						, id: "tv_eff_flag"
						, type: "input"
						, titleAlign: "center"
						, switch: true
						, checked: (formData[0].tv_eff_flag == "X") ? true : false
						, value: "X"
						, margin: "0 20px"
					}
				], [
					{
						title: "Remark"
						, id: "plant_remark"
						, type: "textarea"
						, width: 970
						, height: 100
					}
				]]
		}, { // MRP 자재 정보 탭추가. 재고관리 > MRP > MRP 자재 생성 메뉴 참고 (2023.05.31)
			name: "MRP 자재 정보"
			, data:
				[[
					{
						title: "MRP Type"
						, id: "mrp_type_name"
						, type: "input"
						, width: 280
					},
					{
						title: "Safety Stock"
						, id: "safety_stock"
						, type: "input"
						, width: 220
					},
					{
						title: "Round Value"
						, id: "round_value"
						, type: "input"
						, width: 220
					},
					{
						title: "Reorder Point"
						, id: "reorder_point"
						, type: "input"
						, width: 200
					}
				], [
					{
						title: "Lot Size"
						, id: "lot_size_name"
						, type: "input"
						, width: 280
					},
					{
						title: "Min"
						, id: "lot_size_min"
						, type: "input"
						, width: 105
					},
					{
						title: "Max"
						, id: "lot_size_max"
						, type: "input"
						, width: 105
					},
					{
						title: "FOQ"
						, id: "lot_size_foq"
						, type: "input"
						, width: 105
					},
					{
						title: "Period"
						, id: "period"
						, type: "input"
						, width: 105
					},
					{
						title: "Period Unit"
						, id: "period_unit_name"
						, type: "input"
						, width: 200
					}

				], [
					{
						title: "M/B Code"
						, id: "mb_code_name"
						, type: "input"
						, width: 280
					},
					{
						title: "GR L/T"
						, id: "gr_processing_time"
						, type: "input"
						, width: 180
					},
					{
						title: "In-House Production L/T"
						, id: "in_house_time"
						, type: "input"
						, width: 180
					},
					{
						title: "Planned Delivery L/T"
						, id: "delivery_lead_time"
						, type: "input"
						, width: 180
					},
					{
						title: "L/T Unit"
						, id: "lead_time_unit"
						, type: "input"
						, width: 90
					}
				], [
					{
						title: "Remark"
						, id: "mrp_remark"
						, type: "textarea"
						, width: 950
						, height: 150
					}
				]]
		}, {
			name: "품질"
			, list: true
			, id: "plan"
			, bodyHeight: document.documentElement.offsetHeight - 360
			, target: "form3"
			, listData: listData
			, columns: [
				{ header: '<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>', name: '_checked', width: 30, resizable: false }
				, { header: 'OP', name: 'op', width: 70, resizable: false, type: "input", maxLength: 4, dataType: "int", autoIncrement: 10, zeroFill: 4, textAlign: "center" }
				, { header: '분류', name: 'type_name', resizable: false, type: "input", width: 120, textAlign: "center" }
				, { header: '특성코드', name: 'code', resizable: false, type: "input", width: 200, textAlign: "center" }
				, { header: 'Revision', name: 'revision', width: 100, resizable: false, type: "input", textAlign: "center" }
				, { header: '검사특성', name: 'title', resizable: false, type: "input" }
				, { header: '검사판정코드', name: 'decision_code_name', resizable: false, type: "input", width: 100, textAlign: "center" }
			]
		}];

		if ("LZ0006" !== sessionStorage.getItem("company")) {
			base.baseData[0].data.splice(5, 1);
			base.baseData[0].data.splice(3, 1);
		}

		if (mesConfig.is_snk()) {
			if (base.baseData?.[0]?.data?.[0]?.[2]?.width !== undefined && base.baseData?.[0]?.data?.[0]?.[4]?.width !== undefined) {
				base.baseData[0].data[0][2].width -= 55;
				base.baseData[0].data[0][4].width -= 55;
			}

			base.baseData?.[0]?.data?.[0].splice(2, 0, {
				title: "TV"
				, id: "type_version"
				, type: "input"
				, width: 100
			});
		}

		createForm.set({
			width: 1000
			, title: "자재 조회"
			, makeType: "view"
			, divisionType: "tab"
			, service: "/mes/master/material/update"
			, defaultValue: {
				seq: hash.get("seq")
				, attachDelete: "delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			, formData: formData
			, attachData: attachData
			, beforeHandler: function (form) {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					location.reload();
				}, 500);
			},
			data: base.baseData
		});
	}
}
$(document).ready(base.init);