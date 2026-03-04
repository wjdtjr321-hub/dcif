var base = {
	company: sessionStorage.getItem("company"),
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, attach: true
			, attachTargetSeq: hash.get("seq")
			, attachTargetName: "/master/material/attach,/master/material/photo"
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
						, disable: true
					}, {
						title: "Plant"
						, id: "plant"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 150 : 200)
						, data: common.getPlant
						, dataType: "all"
						, must: true
						, disable: true
					}, {
						title: "자재구분"
						, id: "material_type"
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
						, data: (mesConfig.is_noncore() ? common.getNCommonCode : null)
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
						, id: "project_code"
						, type: "select"
						, data: common.getProject
						, width: 230
						, dataType: "all"
						, dataParam: { "sort": "project_name", "sortType": "ASC" }
					}, {
						title: "W/H"
						, id: "warehouse"
						, type: "select"
						, width: (mesConfig.is_noncore() ? 240 : 0)
						, data: (mesConfig.is_noncore() ? common.getWarehouse : null)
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
			, excelTabSheet: true
			, data:
				[[
					{
						title: "MRP Type"
						, id: "mrp_type"
						, type: "select"
						, width: 280
						, data: common.getNCommonCode
						, dataParam: { "code_type": "mrp_type", "viewType": "codeName" }
						, help: "자재소요 계산구분"
						, onChange: base.mrpTypeChange
						, must: (base.nvl(formData[0].mrp_type, '') == '') ? false : true
					},
					{
						title: "Safety Stock"
						, id: "safety_stock"
						, type: "input"
						, width: 220
						, dataType: "int"
						, maxLength: 10
						, help: "안전재고량"
					},
					{
						title: "Round Value"
						, id: "round_value"
						, type: "input"
						, width: 220
						, dataType: "int"
						, maxLength: 10
						, help: "배수묶음 기준"
						, disable: (base.nvl(formData[0].round_value, '') == '') ? true : false
					},
					{
						title: "Reorder Point"
						, id: "reorder_point"
						, type: "input"
						, width: 200
						, dataType: "int"
						, maxLength: 10
						, help: "재 주문점"
						, disable: (base.nvl(formData[0].reorder_point, '') == '') ? true : false
					}
				], [
					{
						title: "Lot Size"
						, id: "lot_size"
						, type: "select"
						, width: 280
						, data: common.getNCommonCode
						, dataParam: { "code_type": "lot_size", "viewType": "codeName" }
						, onChange: base.mrpLotSizeChange
						, must: (base.nvl(formData[0].lot_size, '') == '') ? false : true
					},
					{
						title: "Min"
						, id: "lot_size_min"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, help: "최소 수량"
						, disable: (base.nvl(formData[0].lot_size_min, '') == '') ? true : false
					},
					{
						title: "Max"
						, id: "lot_size_max"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, help: "최대 수량"
						, disable: (base.nvl(formData[0].lot_size_max, '') == '') ? true : false
					},
					{
						title: "FOQ"
						, id: "lot_size_foq"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, help: "고정요청수량"
						, disable: (base.nvl(formData[0].lot_size_foq, '') == '') ? true : false
					},
					{
						title: "Period"
						, id: "period"
						, type: "input"
						, width: 105
						, dataType: "int"
						, maxLength: 10
						, help: "요청 Grouping 기간"
						, disable: (base.nvl(formData[0].period, '') == '') ? true : false
					},
					{
						title: "Period Unit"
						, id: "period_unit"
						, type: "select"
						, width: 200
						, data: common.getNCommonCode
						, dataParam: { "code_type": "period_unit", "viewType": "codeName" }
						, help: "요청 Grouping 기간 단위"
						, disable: (base.nvl(formData[0].period_unit, '') == '') ? true : false
					}

				], [
					{
						title: "M/B Code"
						, id: "mb_code"
						, type: "select"
						, width: 280
						, data: common.getNCommonCode
						, dataParam: { "code_type": "mb_code", "viewType": "codeName" }
						, help: "Make OR Buy"
						, onChange: base.mrpMbCodeChange
						, must: (base.nvl(formData[0].mb_code, '') == '') ? false : true
					},
					{
						title: "GR L/T"
						, id: "gr_processing_time"
						, type: "input"
						, width: 180
						, dataType: "int"
						, maxLength: 10
						, help: "Goods Receipt Lead Time - 생산 및 구매완료 이후 입고까지 걸리는 시간"
						, disable: (base.nvl(formData[0].gr_processing_time, '') == '') ? true : false
					},
					{
						title: "In-House Production L/T"
						, id: "in_house_time"
						, type: "input"
						, width: 180
						, dataType: "int"
						, maxLength: 10
						, help: "생산 Lead Time"
						, disable: (base.nvl(formData[0].in_house_time, '') == '') ? true : false
					},
					{
						title: "Planned Delivery L/T"
						, id: "delivery_lead_time"
						, type: "input"
						, width: 180
						, dataType: "int"
						, maxLength: 10
						, help: "구매 Lead Time"
						, disable: (base.nvl(formData[0].delivery_lead_time, '') == '') ? true : false
					},
					{
						title: "L/T Unit"
						, id: "lead_time_unit"
						, type: "input"
						, width: 90
						, maxLength: 1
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
			name: "품질"
			, list: true
			, id: "tdt"
			, bodyHeight: document.documentElement.offsetHeight - 660
			, target: "form3"
			, listData: listData
			, buttonArea: { position: "top", height: 40 }
			, columns: [
				{ header: '<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>', name: '_checked', width: 30, resizable: false }
				, { header: 'OP', name: 'op', must: true, width: 70, resizable: false, type: "input", maxLength: 4, dataType: "int", autoIncrement: 10, zeroFill: 4, textAlign: "center" }
				, { header: '분류', name: 'type', must: true, resizable: false, type: "select", width: 120, disable: true, data: common.getNCommonCode, dataParam: { "code_type": "inspection_type", "viewType": "name" } }
				, { header: '특성코드', name: 'code', must: true, resizable: false, type: "select", width: 200, disable: true, data: base.getCharacteristic, dataParam: { "sort": "code", "sortType": "asc" } }
				, { header: 'Revision', name: 'revision', must: true, width: 100, resizable: false, type: "input", textAlign: "center", disable: true }
				, { header: '검사특성', name: 'title', resizable: false, type: "customize", html: "<input type='text' name='title' autocomplete='off' title='검사특성' readonly class='grid-input' style='width:80%'><button class='btn middle' onclick='base.characteristic(this)' style='margin-left:2px;margin-top:-5px;'>검색</button>", attr: ["content"] }
				, { header: '검사판정코드', name: 'decision_code', must: true, resizable: false, type: "select", width: 100, data: common.getNCommonCode, dataParam: { "code_type": "inspection_decision", "viewType": "name" } }
				, { header: '삭제', name: 'manage', resizable: false, width: 60, type: "customize", html: "<button class='btn middle color red' onclick='base.remove(this);'>삭제</button>" }
			]
		}];


		if ("LZ0006" !== sessionStorage.getItem("company")) {
			base.baseData[0].data.splice(5, 1);
			base.baseData[0].data.splice(3, 1);
		}
		var extraM, extraP;
		try {
			extraM = JSON.parse(formData[0].extra_m);
			for (var keys in extraM) {
				formData[0][keys] = extraM[keys];
			}

			extraP = JSON.parse(formData[0].extra_p);
			for (var keys in extraP) {
				formData[0][keys] = extraP[keys];
			}
		} catch (e) {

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
			, title: "자재 수정"
			, createBtnName: "수정하기"
			, divisionType: "tab"
			, service: "/mes/master/material/update"
			, defaultValue: {
				seq: hash.get("seq")
				, attachDelete: "delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			, formData: formData
			, attachData: attachData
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
					location.reload();
				}, 500);
			},
			data: base.baseData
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
					$(obj).html("<option value=''>직접입력</option>");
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

		setTimeout(function () {
			base.mrpTypeChange();
			base.mrpMbCodeChange;
			base.mrpLotSizeChange();
		}, 500);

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

		// if (sessionStorage.getItem("company") == "L53830") {
		// 	$(".createTitle div.btn-group").prepend("<button class='btn xlarge color red' onclick='base.split();'>Plant 변경</button>");
		// }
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
		form.make.must($("#gr_processing_time"), false);
		form.make.must($("#in_house_time"), false);
		form.make.must($("#delivery_lead_time"), false);
		//$("#gr_processing_time").val("");
		//$("#in_house_time").val("");
		//$("#delivery_lead_time").val("");				
		if ($("#mb_code").val() == "M") {
			$("#gr_processing_time").prop("disabled", false);
			$("#in_house_time").prop("disabled", false);
			$("#delivery_lead_time").val("");
			$("#delivery_lead_time").prop("disabled", true);
			form.make.must($("#gr_processing_time"), true);
			form.make.must($("#in_house_time"), true);
		} else if ($("#mb_code").val() == "B") {
			$("#gr_processing_time").prop("disabled", false);
			$("#in_house_time").val("");
			$("#in_house_time").prop("disabled", true);
			$("#delivery_lead_time").prop("disabled", false);
			form.make.must($("#gr_processing_time"), true);
			form.make.must($("#delivery_lead_time"), true);
		} else {
			$("#gr_processing_time").val("");
			$("#in_house_time").val("");
			$("#delivery_lead_time").val("");
			$("#gr_processing_time").prop("disabled", true);
			$("#in_house_time").prop("disabled", true);
			$("#delivery_lead_time").prop("disabled", true);
		}
	},
	mrpTypeChange: function () {
		form.make.must($("#mb_code"), false);
		form.make.must($("#lot_size"), false);
		form.make.must($("#reorder_point"), false);
		form.make.must($("#mrp_type"), false);
		//$("#reorder_point").val("");		  

		if ($("#mrp_type").val() == "ND") {
			form.make.must($("#mrp_type"), true);
		} else if ($("#mrp_type").val() == "VB") {
			form.make.must($("#mrp_type"), true);
			form.make.must($("#reorder_point"), true);
			form.make.must($("#mb_code"), true);
			form.make.must($("#lot_size"), true);
			$("#reorder_point").prop("disabled", false);
		} else if ($("#mrp_type").val() == "PD") {
			form.make.must($("#mrp_type"), true);
			form.make.must($("#mb_code"), true);
			form.make.must($("#lot_size"), true);
			$("#reorder_point").val("");
			$("#reorder_point").prop("disabled", true);
		} else {
			form.make.must($("#mrp_type"), false);
			form.make.must($("#reorder_point"), false);
			$("#reorder_point").val("");
			$("#reorder_point").prop("disabled", true);
		}
	},
	mrpLotSizeChange: function () {
		form.make.must($("#lot_size_foq"), false);
		form.make.must($("#period"), false);
		form.make.must($("#period_unit"), false);

		//$("#lot_size_min").val("");
		//$("#lot_size_max").val("");
		//$("#lot_size_foq").val("");
		//$("#period").val("");
		//$("#period_unit").val("");
		//$("#round_value").val("");
		//$("#lot_size_min").prop("disabled", true);
		//$("#lot_size_max").prop("disabled", true);
		//$("#lot_size_foq").prop("disabled", true);
		//$("#period").prop("disabled", true);
		//$("#period_unit").prop("disabled", true);
		//$("#round_value").prop("disabled", true);

		if ($("#lot_size").val() == "FX") {
			form.make.must($("#lot_size_foq"), true);

			$("#lot_size_min").val("");
			$("#lot_size_max").val("");
			$("#period").val("");
			$("#period_unit").val("");
			$("#round_value").val("");

			$("#lot_size_min").prop("disabled", true);
			$("#lot_size_max").prop("disabled", true);
			$("#lot_size_foq").prop("disabled", false);
			$("#period").prop("disabled", true);
			$("#period_unit").prop("disabled", true);
			$("#round_value").prop("disabled", true);
		} else if ($("#lot_size").val() == "LL") {
			$("#lot_size_min").prop("disabled", false);
			$("#lot_size_max").prop("disabled", false);
			$("#lot_size_foq").prop("disabled", false);
			$("#period").prop("disabled", false);
			$("#period_unit").prop("disabled", false);
			$("#round_value").prop("disabled", false);
		} else if ($("#lot_size").val() == "PS") {
			form.make.must($("#period"), true);
			form.make.must($("#period_unit"), true);

			$("#lot_size_foq").val("");

			$("#lot_size_min").prop("disabled", false);
			$("#lot_size_max").prop("disabled", false);
			$("#lot_size_foq").prop("disabled", true);
			$("#period").prop("disabled", false);
			$("#period_unit").prop("disabled", false);
			$("#round_value").prop("disabled", false);
		}
	},
	nvl: function (str, defaultStr) {
		var checkStr = str + "";
		if (checkStr == "" || checkStr == null || checkStr == "null") {
			return defaultStr;
		}

		var type = typeof (checkStr);
		if (type == undefined || type == "undefined" || checkStr == undefined || checkStr == "undefined") {
			return defaultStr;
		}

		return str;
	}
}
$(document).ready(base.init);