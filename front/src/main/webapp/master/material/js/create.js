var base = {
	company: sessionStorage.getItem("company"),
	baseData: null,
	excelSheetMappingArr: null,
	init: function () {
		base.excelSheetMappingArr = new Array();
		var plant_info = {
			title: "plant_seq"
			, header: "plant_seq"
			, id: "plant_info"
			, mappingTarget: "plant_info"
			, dataType: "int"
			, width: 200
		}
		var mrp_info = {
			title: "mrp_seq"
			, header: "mrp_seq"
			, id: "mrp_info"
			, mappingTarget: "mrp_info"
			, dataType: "int"
			, width: 200
		}
		var tdt_info = {
			title: "tdt_seq"
			, header: "tdt_seq"
			, id: "tdt_info"
			, mappingTarget: "tdt_info"
			, dataType: "int"
			, width: 200
		}

		base.excelSheetMappingArr.push(plant_info);
		if (mesConfig.is_noncore()) {
			base.excelSheetMappingArr.push(mrp_info);
			base.excelSheetMappingArr.push(tdt_info);
		}

		base.set();
	},
	makeData: function () {
		base.baseData = [{
			name: "자재 기본정보"
			, id: "material_info"
			, excelSheetMapping: base.excelSheetMappingArr
			, excelSheetHidden: [{
				title: "생성자ID"
				, header: "생성자ID"
				, id: "id"
				, width: 200
				, must: true
				, excelValidaton: "/mes/master/user/read"
			}]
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
						, excelValidaton: "/mes/master/plant/read"
					}, {
						title: "자재구분"
						, id: "material_type"
						, type: "select"
						, width: 210
						, data: common.getCommonCode
						, dataParam: { "type": "material_type" }
						, dataType: "all"
						, excelValidaton: "/mes/master/common/getCommonCode"
					}, {
						title: "기본 단위(UOM)"
						, id: "uom"
						, type: "select"
						, width: 100
						, data: common.getUomCode
						, dataType: "all"
						, excelValidaton: "/mes/master/common/getUomCode"
					}, {
						title: "입고계정"
						, id: "stock_account"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, data: (mesConfig.is_noncore() ? common.getNCommonCode : null)
						, dataParam: { 'code_type': 'stock_account' }
						, dataType: "all"
						, excelHiddenHeader: (mesConfig.is_noncore() ? null : true)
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
						, excelValidaton: "/mes/master/common/getUomCode"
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
						, excelValidaton: "/mes/master/common/getUomCode"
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
			, id: "plant_info"
			, excelTabSheet: true
			, data:
				[[
					{
						title: "Project"
						, id: "project_code"
						, type: "select"
						, data: common.getProject
						, width: 230
						, dataType: "all"
						, excelValidaton: "/mes/master/project/readCode"
						, dataParam: { "sort": "project_name", "sortType": "ASC" }
					}, {
						title: "W/H"
						, id: "warehouse"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, data: (mesConfig.is_noncore() ? common.getWarehouse : null)
						, dataType: "all"
						, excelHiddenHeader: (mesConfig.is_noncore() ? null : true)
					}, {
						title: "BIN"
						, id: "bin"
						, type: "input"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, dataType: "all"
						, excelHiddenHeader: (mesConfig.is_noncore() ? null : true)
					}, {
						title: "호기관리"
						, id: "tv_eff_flag"
						, type: "input"
						, titleAlign: "center"
						, switch: true
						, value: "X"
						, margin: "0 20px"
						, onChange: base.tvEffFlagChange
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
			, id: "mrp_info"
			, excelTabSheet: true
			, data:
				[[
					{
						title: "MRP Type"
						, id: "mrp_mrp_type"
						, type: "select"
						, width: 280
						, data: common.getNCommonCode
						, dataParam: { "code_type": "mrp_type", "viewType": "codeName" }
						, help: "자재소요 계산구분"
						, onChange: base.mrpTypeChange
						, excelValidaton: "/mes/nfront/common/getCommonCode"
					},
					{
						title: "Safety Stock"
						, id: "mrp_safety_stock"
						, type: "input"
						, width: 220
						, dataType: "int"
						, maxLength: 10
						, help: "안전재고량"
					},
					{
						title: "Round Value"
						, id: "mrp_round_value"
						, type: "input"
						, width: 220
						, dataType: "int"
						, maxLength: 10
						, help: "배수묶음 기준"
						, disable: true
					},
					{
						title: "Reorder Point"
						, id: "mrp_reorder_point"
						, type: "input"
						, width: 200
						, dataType: "int"
						, maxLength: 10
						, help: "재 주문점"
						, disable: true
					}
				], [
					{
						title: "Lot Size"
						, id: "mrp_lot_size"
						, type: "select"
						, width: 280
						, data: common.getNCommonCode
						, dataParam: { "code_type": "lot_size", "viewType": "codeName" }
						, onChange: base.mrpLotSizeChange
						, excelValidaton: "/mes/nfront/common/getCommonCode"
					},
					{
						title: "Min"
						, id: "mrp_lot_size_min"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, disable: true
						, help: "최소 수량"
					},
					{
						title: "Max"
						, id: "mrp_lot_size_max"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, disable: true
						, help: "최대 수량"
					},
					{
						title: "FOQ"
						, id: "mrp_lot_size_foq"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, help: "고정요청수량"
						, disable: true
					},
					{
						title: "Period"
						, id: "mrp_period"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, help: "요청 Grouping 기간"
						, disable: true
					},
					{
						title: "Period Unit"
						, id: "mrp_period_unit"
						, type: "select"
						, width: 200
						, data: common.getNCommonCode
						, dataParam: { "code_type": "period_unit", "viewType": "codeName" }
						, help: "요청 Grouping 기간 단위"
						, disable: true
						, excelValidaton: "/mes/nfront/common/getCommonCode"
					}

				], [
					{
						title: "M/B Code"
						, id: "mrp_mb_code"
						, type: "select"
						, width: 280
						, data: common.getNCommonCode
						, dataParam: { "code_type": "mb_code", "viewType": "codeName" }
						, help: "Make OR Buy"
						, onChange: base.mrpMbCodeChange
						, excelValidaton: "/mes/nfront/common/getCommonCode"
					},
					{
						title: "GR L/T"
						, id: "mrp_gr_processing_time"
						, type: "input"
						, width: 180
						, dataType: "int"
						, maxLength: 10
						, help: "Goods Receipt Lead Time - 생산 및 구매완료 이후 입고까지 걸리는 시간"
						, disable: true
					},
					{
						title: "In-House Production L/T"
						, id: "mrp_in_house_time"
						, type: "input"
						, width: 180
						, dataType: "int"
						, maxLength: 10
						, help: "생산 Lead Time"
						, disable: true
					},
					{
						title: "Planned Delivery L/T"
						, id: "mrp_delivery_lead_time"
						, type: "input"
						, width: 180
						, dataType: "int"
						, maxLength: 10
						, help: "구매 Lead Time"
						, disable: true
					},
					{
						title: "L/T Unit"
						, id: "mrp_lead_time_unit"
						, type: "input"
						, width: 90
						, maxLength: 1
						, value: "D"
						, disable: true
					}
				], [
					{
						title: "Remark"
						, id: "mrp_remark"
						, type: "textarea"
						, width: 950
						, height: 150
						, dataType: "all"
					}
				]]
		}, {
			name: "품질" // TDT에서 품질로 명칭 변경 (2023.05.31)
			, list: true
			, id: "tdt_info"
			, excelTabSheet: true
			, bodyHeight: document.documentElement.offsetHeight - 360
			, target: "form3"
			, buttonArea: { position: "top", height: 40 }
			, columns: [
				{ header: '<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>', name: '_checked', width: 30, resizable: false }
				, { header: 'OP', name: 'op', must: true, width: 70, resizable: false, type: "input", maxLength: 4, dataType: "int", autoIncrement: 10, zeroFill: 4, textAlign: "center" }
				, { header: '분류', name: 'type', must: true, resizable: false, type: "select", width: 120, disable: true, data: common.getNCommonCode, dataParam: { "code_type": "inspection_type", "viewType": "name" }, excelValidaton: "/mes/nfront/common/getCommonCode" }
				, { header: '특성코드', name: 'code', must: true, resizable: false, type: "select", width: 200, disable: true, data: base.getCharacteristic, dataParam: { "sort": "code", "sortType": "asc" }, excelValidaton: "/mes/quality/characteristic/read" }
				, { header: 'Revision', name: 'revision', must: true, width: 100, resizable: false, type: "input", textAlign: "center", disable: true }
				, { header: '검사특성', name: 'title', resizable: false, type: "customize", html: "<input type='text' name='title' autocomplete='off' title='검사특성' readonly class='grid-input' style='width:80%'><button class='btn middle' onclick='base.characteristic(this)' style='margin-left:2px;margin-top:-5px;'>검색</button>" }
				, { header: '검사판정코드', name: 'decision_code', resizable: false, must: true, type: "select", width: 100, data: common.getNCommonCode, dataParam: { "code_type": "inspection_decision", "viewType": "name" }, excelValidaton: "/mes/nfront/common/getCommonCode" }
				, { header: '삭제', name: 'manage', resizable: false, width: 60, type: "customize", html: "<button class='btn middle color red' onclick='base.remove(this);'>삭제</button>" }
			]
		}
		]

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

		//고도화 업체가 아닌 경우 TDT 탭 데이터 삭제(excel 다운로드 시 해당 시트 제거를 위함)
		if (!mesConfig.is_noncore()) {
			base.baseData.splice(2, 2);
		}

		if ("LZ0006" !== sessionStorage.getItem("company")) {
			base.baseData[0].data.splice(5, 1);
			base.baseData[0].data.splice(3, 1);
		}
	},
	set: function () {
		base.makeData();
		createForm.set({
			width: 1000
			, title: "자재 신규 생성"
			, divisionType: "tab"
			, service: "/mes/master/material/create"
			, excelUpload: true
			, beforeHandler: function (form) {
				var check = true;
				$(".tui-grid-rside-area tr.tui-grid-row input[name=title]").each(function () {
					if ($(this).val() == "") {
						check = false;
						return false;
					}
				});
				if (check == false) {
					$.alert("검사특성이 입력되지 않은 항목이 존재합니다.");
					return false;
				}
				form.set("listData", JSON.stringify(base.getAllData()));
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/material/list" });
				}, 500);
			}
			, data: base.baseData
		});

		setTimeout(base.make, 100);
	},
	getAllData: function () {
		var listData = {};
		var hash = {};
		for (var i = 0; i < $(".listForm").length; i++) {
			var listId = $(".listForm").eq(i).attr("listId");
			var tableObj = $(".listForm").eq(i);
			listData[listId] = [];
			for (var j = 0; j < tableObj.find(".tui-grid-rside-area tr.tui-grid-row").length; j++) {
				var rside = tableObj.find(".tui-grid-rside-area tr.tui-grid-row").eq(j);
				var lside = tableObj.find(".tui-grid-lside-area tr.tui-grid-row").eq(j);
				var param = rside.serialize(lside.serialize({}, { type: "hashmap" }), { type: "hashmap" });
				if (rside.find("input[name=title]").closest("td").attr("content")) {
					param["content"] = rside.find("input[name=title]").closest("td").attr("content");
				}
				if (hash[param["op"]]) {
					$.alert("이미 사용중인 OP번호 입니다. 중복되지 않는 번호를 입력해 주세요.");
					rside.find("input[name=op]").focus();
					break;
				} else {
					hash[param["op"]] = "X";
				}
				listData[listId].push(param);
			}
		}
		return listData;
	},
	getCharacteristic: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/quality/characteristic/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.code + "' content='" + data.content + "' title='" + data.title + "' revision='" + data.revision + "' decision_code='" + data.decision_code + "'>" + data.code + " (" + data.revision + ")" + ((data.active_flag) ? " - Active" : "") + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	make: function () {
		var preventAdd = $("<button/>").appendTo($("#form3 .listButtonArea")).addClass("btn middle addBtn").html("검사계획 항목추가");
		preventAdd.click(function () {
			createForm.list.addRow(null, "form3");
		});
		//고도화 업체인 경우 특정 필드 및 탭 display
		if (mesConfig.is_noncore()) {
			$('.stock_account').parent().css('display', 'inline-block');
			$('.warehouse').parent().css('display', 'inline-block');
			$('.bin').parent().css('display', 'inline-block');
			$('button.tab:nth(2)').css('display', 'inline-block');
		} else {
			$('.stock_account').parent().css('display', 'none');
			$('.warehouse').parent().css('display', 'none');
			$('.bin').parent().css('display', 'none');
			$('button.tab:nth(2)').css('display', 'none');
		}

		$("#material_type option[value='MEQ']").prop("disabled", true);
	},
	remove: function (obj) {
		createForm.list.remove(obj);
		if ($("tr.tui-grid-row").length == 0) {
			$("#type").attr("disabled", false);
		}
	},
	characteristic: function (obj) {
		base.target = $(obj).closest("tr");
		popup.create({ title: "검사특성선택", width: 700, height: 650, type: "content", href: "/mes/nfront/quality/plan/characteristic.html?popgbn=popup&material=X" });
	},
	tvEffFlagChange: function () {
		$("#mrp_safety_stock").val("");

		if ($("#tv_eff_flag").prop("checked")) {
			$("#mrp_safety_stock").prop("disabled", true);
		} else {
			$("#mrp_safety_stock").prop("disabled", false);
		}
	},
	mrpMbCodeChange: function () {
		form.make.must($("#mrp_gr_processing_time"), false);
		form.make.must($("#mrp_in_house_time"), false);
		form.make.must($("#mrp_delivery_lead_time"), false);
		$("#mrp_gr_processing_time").val("");
		$("#mrp_in_house_time").val("");
		$("#mrp_delivery_lead_time").val("");
		if ($("#mrp_mb_code").val() == "M") {
			$("#mrp_gr_processing_time").prop("disabled", false);
			$("#mrp_in_house_time").prop("disabled", false);
			$("#mrp_delivery_lead_time").prop("disabled", true);
			form.make.must($("#mrp_gr_processing_time"), true);
			form.make.must($("#mrp_in_house_time"), true);
		} else if ($("#mrp_mb_code").val() == "B") {
			$("#mrp_gr_processing_time").prop("disabled", false);
			$("#mrp_in_house_time").prop("disabled", true);
			$("#mrp_delivery_lead_time").prop("disabled", false);
			form.make.must($("#mrp_gr_processing_time"), true);
			form.make.must($("#mrp_delivery_lead_time"), true);
		} else {
			$("#mrp_gr_processing_time").prop("disabled", true);
			$("#mrp_in_house_time").prop("disabled", true);
			$("#mrp_delivery_lead_time").prop("disabled", true);
		}
	},
	mrpTypeChange: function () {
		form.make.must($("#mrp_mrp_type"), false);
		form.make.must($("#mrp_mb_code"), false);
		form.make.must($("#mrp_lot_size"), false);
		form.make.must($("#mrp_reorder_point"), false);
		$("#mrp_reorder_point").val("");

		if ($("#mrp_mrp_type").val() == "ND") {
			form.make.must($("#mrp_mrp_type"), true);
		} else if ($("#mrp_mrp_type").val() == "VB") {
			form.make.must($("#mrp_mrp_type"), true);
			form.make.must($("#mrp_reorder_point"), true);
			form.make.must($("#mrp_mb_code"), true);
			form.make.must($("#mrp_lot_size"), true);
			$("#mrp_reorder_point").prop("disabled", false);
		} else if ($("#mrp_mrp_type").val() == "PD") {
			form.make.must($("#mrp_mrp_type"), true);
			form.make.must($("#mrp_mb_code"), true);
			form.make.must($("#mrp_lot_size"), true);
			$("#mrp_reorder_point").prop("disabled", true);
		} else {
			form.make.must($("#mrp_mrp_type"), false);
			form.make.must($("#mrp_reorder_point"), false);
			$("#mrp_reorder_point").prop("disabled", true);
		}
	},
	mrpLotSizeChange: function () {
		form.make.must($("#mrp_lot_size_foq"), false);
		form.make.must($("#mrp_period"), false);
		form.make.must($("#mrp_period_unit"), false);

		$("#mrp_lot_size_min").val("");
		$("#mrp_lot_size_max").val("");
		$("#mrp_lot_size_foq").val("");
		$("#mrp_period").val("");
		$("#mrp_period_unit").val("");
		$("#mrp_round_value").val("");

		$("#mrp_lot_size_min").prop("disabled", true);
		$("#mrp_lot_size_max").prop("disabled", true);
		$("#mrp_lot_size_foq").prop("disabled", true);
		$("#period").prop("disabled", true);
		$("#mrp_period_unit").prop("disabled", true);
		$("#mrp_round_value").prop("disabled", true);

		if ($("#mrp_lot_size").val() == "FX") {
			$("#mrp_lot_size_foq").prop("disabled", false);
			form.make.must($("#mrp_lot_size_foq"), true);
		} else if ($("#mrp_lot_size").val() == "LL") {
			$("#mrp_lot_size_min").prop("disabled", false);
			$("#mrp_lot_size_max").prop("disabled", false);
			$("#mrp_lot_size_foq").prop("disabled", false);
			$("#mrp_period").prop("disabled", false);
			$("#mrp_period_unit").prop("disabled", false);
			$("#mrp_round_value").prop("disabled", false);
		} else if ($("#mrp_lot_size").val() == "PS") {
			$("#mrp_lot_size_min").prop("disabled", false);
			$("#mrp_lot_size_max").prop("disabled", false);
			$("#mrp_period").prop("disabled", false);
			$("#mrp_period_unit").prop("disabled", false);
			$("#mrp_round_value").prop("disabled", false);
			form.make.must($("#mrp_period"), true);
			form.make.must($("#mrp_period_unit"), true);
		}
	}
}
$(document).ready(base.init);