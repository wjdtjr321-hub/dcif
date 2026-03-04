var base = {
	targetTr: null,
	routing_seq: null,
	routing_revision: null,
	wcList: null,
	revision: null,
	init: function () {
		base.getWCList();
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, routing: true
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/kst/read",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.data.length == 0) {
						$.alert("존재하지 않는 제조수순입니다.");
						window.history.back();
						return;
					}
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
		createForm.reset();
		var formData = data.data;
		base.revision = formData[0].revision;
		var listData = data.routing;
		createForm.set({
			width: 1100
			, title: "제조수순 수정"
			, createBtnName: "수정하기"
			, divisionType: null
			, defaultValue: {
				seq: hash.get("seq")
				, active_flag: "X"
			}
			, service: "/mes/master/routing/kst/update"
			, formData: formData
			, beforeHandler: function (form) {
				// 데이터 로딩 완료 후 수정 가능
				if (main.ajaxRequests.filter(x => x.readyState != 4).length != 0) {
					$.alert("데이터가 로딩되지 않았습니다.<br>잠시 후 다시 시도해 주세요.");
					return false;
				}
				if (createForm.list.getCount() <= 0) {
					$.alert("수순정보를 등록 하세요.");
					$.lineEffect({ target: $(".tui-grid-layer-state"), color: "#a94442", speed: 300 });
					return false;
				}
				if (base.gopCheck() == false) {
					$.alert("동일한 순번을 사용할 수 없습니다.");
					return false;
				}
				if (!$("#revision").attr("disabled")) {
					if ($("#revision").val() == base.revision) {
						$.alert("변경할 제조수순 Revision을 입력해 주세요.");
						$("#revision").focus();
						return false;
					}
				}
				form.set("listData", JSON.stringify(base.getAllData()));
				return true;
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "Part No"
							, id: "material"
							, type: "input"
							, width: 270
							, dataType: "all"
							, must: true
							, disable: true
						}, {
							title: "Part Name"
							, id: "material_name"
							, type: "input"
							, width: 290
							, must: true
							, disable: true
						}, {
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 80
							, data: common.getPlant
							, dataType: "all"
							, must: true
							, code: true
							, disable: true
						}, {
							title: "Plant No"
							, id: "plant_number"
							, type: "input"
							, dataType: "decimal"
							, width: 100
							, disable: true
							, must: true
							, maxLength: 4
						}, {
							title: "Revision"
							, id: "revision"
							, type: "input"
							, width: 100
							, dataType: "all"
							, disable: true
							, must: true
						}, {
							title: "Rev 변경"
							, id: "changeRevision"
							, type: "input"
							, width: 70
							, dataType: "all"
							, titleAlign: "center"
							, switch: true
							, onChange: function (obj) {
								base.revisionChange();
								form.make.must($("#newRevision"), $(this).prop("checked"));
							}
						}, {
							title: "변경할 Revision"
							, id: "newRevision"
							, type: "input"
							, width: 100
							, dataType: "all"
							, maxLength: 5
							, disable: true
							, upper: true
							, notKor: true
						}
					], [
						{
							title: "작업장 구분"
							, id: "workct_flag"
							, type: "select"
							, width: 110
							, data: common.getCommonCode
							, dataParam: { "type": "workct_flag" }
							, dataType: "all"
							, must: true
						}, {
							title: "Project"
							, id: "project_code"
							, type: "select"
							, width: 100
							, data: common.getProject
							, dataType: "all"
							, code: true
						}, {
							title: "규격"
							, id: "standard"
							, type: "input"
							, width: 200
							, maxLength: 50
						}, {
							title: "제조패턴"
							, id: "pattern"
							, type: "input"
							, width: 260
							, maxLength: 50
						}, {
							title: "시작일자"
							, id: "start_dt"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
						}, {
							title: "종료일자"
							, id: "end_dt"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
						}
					], [
						{
							title: "Remark"
							, id: "remark"
							, type: "input"
							, width: 1070
							, maxLength: 200
							, dataType: "all"
						}
					]]
			}, {
				name: "수순정보"
				, list: true
				, id: "routing"
				, listData: listData
				, bodyHeight: document.documentElement.offsetHeight - 605
				, target: "form1"
				, columns: [
					{ header: '순번', name: 'gop', width: 70, resizable: false, align: "center", type: "input", must: true, maxLength: 3, dataType: "int", autoIncrement: 10, zeroFill: 3 }
					, { header: 'W/C', name: 'workcenter', width: 220, resizable: false, type: "select", must: true, data: base.makeWCList, focus: true }
					, { header: 'SMWI 코드', name: 'smwi_code', width: 150, resizable: false, align: "left", type: "input", must: true, disable: true }
					, { header: 'SMWI 명', name: 'smwi_nm', width: 350, resizable: false, align: "left", type: "input", disable: true }
					, { header: '기타 출력 문구', name: 'extra_smwi_nm', resizable: false, type: "customize", html: "<input type='text' name='extra_smwi_nm' autocomplete='off' title='기타 출력 문구' disabled='' class='grid-input' style='width:68%'><button class='btn middle' onclick='base.extraSmwiNm(this)' style='margin-left:2px;margin-top:-5px;'>관리</button>", attribute: true, attributeParam: { "extra_smwi_nm": "extra_smwi_nm", "print_bg_color": "print_bg_color" } }
					, { header: '관리', name: 'manage', resizable: false, width: 110, type: "customize", html: "<button class='btn middle color blue' onclick='base.searchSmwi(this);'>수순</button> <button class='btn middle color red' onclick='base.remove(this);'>삭제</button>" }
				]
			}],
			afterHandler: function (json) {
				setTimeout(function () {
					hash.add({ "seq": json.seq });
				}, 500);
			}
		}

		);
		setTimeout(function () {
			base.make(data);
		}, 100);
	},
	revisionChange: function () {
		if ($("#changeRevision").prop("checked") == true) {
			$("#newRevision").prop("disabled", false);
		} else {
			$("#newRevision").prop("disabled", true);
		}
	},
	extraSmwiNm: function (obj) {
		base.targetTr = $(obj).closest("tr");
		popup.create({ title: "기타 출력 문구 관리", width: 700, height: 300, type: "content", href: "/mes/front/master/production/extraSmwiNm.html" });
	},
	getAllData: function () {
		var listData = {};
		for (var i = 0; i < $(".listForm").length; i++) {
			var listId = $(".listForm").eq(i).attr("listId");
			var tableObj = $(".listForm").eq(i);
			listData[listId] = [];
			for (var j = 0; j < tableObj.find(".tui-grid-rside-area tr.tui-grid-row").length; j++) {
				var rside = tableObj.find(".tui-grid-rside-area tr.tui-grid-row").eq(j);
				var lside = tableObj.find(".tui-grid-lside-area tr.tui-grid-row").eq(j);
				var param = rside.serialize(lside.serialize({}, { type: "hashmap" }), { type: "hashmap" });
				if (rside.find("input[name=extra_smwi_nm]").attr("print_bg_color")) {
					param["print_bg_color"] = rside.find("input[name=extra_smwi_nm]").attr("print_bg_color");
				}
				listData[listId].push(param);
			}
		}
		return listData;
	},
	getRouting: function (seq) {
		var param = {
			seq: seq
			, routing: true
		};
		$("#form1 .tui-grid-body-area .tui-grid-table").find("tr").remove();
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/kst/read",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						base.routing_seq = null;
						base.routing_revision = null;
						base.grid["routing"].dispatch('setLoadingState', 'EMPTY');
					} else {
						if (json.data) {
							var header = json.data;
							base.routing_seq = header[0].seq;
							base.routing_revision = header[0].revision;
							$("#project_code").val(header[0].project_code);
							for (var i = 0; i < json.routing.length; i++) {
								var data = json.routing[i];
								createForm.list.addRow(data, "form1");
							}
						}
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
	gopCheck: function () {
		var returnCheck = true;
		var gopCheck = {};
		$("tr input[name=gop]").each(function (index, obj) {
			var gop = $("tr input[name=gop]").eq(index).val();
			if (gopCheck[gop]) {
				returnCheck = false;
			} else {
				gopCheck[gop] = "X";
			}
		});
		return returnCheck;
	},
	getWCList: function () {
		var param = {
			"sort": "ccr_flag"
			, "sortType": "ASC"
			, "sort2": "workcenter"
			, "sortType2": "ASC"
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/read",
			data: param,
			async: false,
			success: function (json, status, res) {
				try {
					base.wcList = json.data;
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	makeWCList: function (obj, dataParam) {
		try {
			var param = common.makeParam(dataParam);
			$(obj).html("<option value=''></option>");
			for (var i = 0; i < base.wcList.length; i++) {
				var data = base.wcList[i];
				if (data.ccr_flag == 'X') {
					$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "'>[CCR] " + data.workcenter + (data.name ? " (" + data.name + ")" : "") + "</option>"));
				} else {
					$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "'>" + data.workcenter + (data.name ? " (" + data.name + ")" : "") + "</option>"));
				}
			}
			$(obj).val(param.value);
		} catch (e) {
			console.log(e);
		}
	},
	remove: function (obj) {
		createForm.list.remove(obj);
	},
	make: function (data) {
		let add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("수순");
		add.click(function () {
			popup.create({ title: "수순 조회", fullSize: true, type: "content", href: "/mes/front/master/production/smwiSearch.html?mode=A&row=0" });
		});

		let routingAdd = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").css("right", "55px").html("제조수순 불러오기");
		routingAdd.click(function () {
			popup.create({ title: "제조수순 목록", width: 700, height: 650, type: "content", href: "/mes/front/master/production/productionList.html" });
		});
	},
	searchSmwi: function (obj) {
		var index = $(obj).parents("tr").index();
		popup.create({ title: "수순 조회", fullSize: true, type: "content", href: "/mes/front/master/production/smwiSearch.html?mode=S&row=" + index });
	},
	listReset: function () {
		createForm.list.reset("form1");
	},
	getRoutingList: function () {
		var listData = Array();
		var tr = $(".tui-grid-rside-area tr.tui-grid-row");
		for (var i = 0; i < tr.length; i++) {
			var order_no = tr.eq(i).find("input[name=gop]").val();
			if (order_no == "") {
				order_no = "000";
			} else {
				order_no = parseInt(order_no);
				order_no = new String(order_no).padStart(3, '0');
			}
			var data = {
				order_no: order_no
				, smwi_code: tr.eq(i).find("input[name=smwi_code]").val()
				, smwi_nm: tr.eq(i).find("input[name=smwi_nm]").val()
				, workcenter: tr.eq(i).find("select[name=workcenter]").val()
			}
			listData.push(data);
		}
		return listData;
	},
	setSmwi: function (smwi_cd, smwi_nm, workcenter, mode, row) {
		if (mode == "A") {
			var data = {
				smwi_code: smwi_cd
				, smwi_nm: smwi_nm
				, workcenter: workcenter
			};
			createForm.list.addRow(data, "form1");
		} else {
			try {
				var tr = $(".tui-grid-rside-area tr.tui-grid-row").eq(row);
				tr.find("input[name=smwi_code]").val(smwi_cd);
				tr.find("input[name=smwi_code]").attr("smwi_code", smwi_cd);
				tr.find("input[name=smwi_nm]").val(smwi_nm);
				tr.find("input[name=smwi_nm]").attr("smwi_nm", smwi_nm);
				tr.find("select[name=workcenter]").val(workcenter);
				tr.find("select[name=workcenter]").attr("workcenter", workcenter);
			} catch (e) {
				console.log(e);
			}
		}
	}
}
$(document).ready(base.init);