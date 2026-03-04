var base = {
	company:sessionStorage.getItem("company"),
	revision: null,
	leadTimeData: {},
	leadTimeEquipmentData: {},
	assignData: null,
	targetTr: null,
	change_no: null,
	allEff: true,
	initState: [],
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, routing: true
			, leadTime: true
			, assign: true
		};
		if (base.change_no) {
			param["change_no"] = base.change_no;
		}
		if (base.allEff) {
			param["allEff"] = "X";
		}
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/read",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.data.length == 0) {
						$.alert("존재하지 않는 Routing입니다.");
					} else {
						if (json.data[0].tv_eff_flag) {
							if (json.data[0].tv_eff_flag == "X" && !base.change_no) {
								base.changeNoPop(json.data[0].material, json.data[0].plant);
								return;
							}
						}
						base.assignData = json.assign;
						base.set(json);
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
	changeNoPop: function (material, plant) {
		popup.create({ title: "호기 선택", width: 700, height: 650, type: "content", href: "/mes/front/master/changeNumber/select.html?material=" + material + "&plant=" + plant });
	},
	changeNoSelect: function (change_no) {
		base.change_no = change_no;
		base.load();
	},
	set: function (data) {
		createForm.reset();
		var formData = data.data;
		base.revision = formData[0].revision;
		var listData = data.routing;
		for(var i = 0; i < listData.length; i++){
			listData[i].standard_title = listData[i].standard_text_title
			if(listData[i].standard_text_title){
				listData[i].standard_text_title = listData[i].standard_text_title +(listData[i].standard_text?" - "+ listData[i].standard_text:"");
			}else {
				listData[i].standard_text_title = '';
			}
		}
		var listColumns = [
			{ header: '<input type=\'checkbox\' onclick=\'createForm.checkAll()\' list_seq=' + formData[0].seq + '>', name: '_checked', width: 30, resizable: false }
			, { header: 'OP', name: 'op', width: 70, resizable: false, type: "input", must: true, maxLength: 4, dataType: "int", zeroFill: 4, textAlign: "center" }
			, { header: 'SOP', name: 'sop', width: 70, resizable: false, align: "center", type: "input", must: true, maxLength: 4, dataType: "int", zeroFill: 4, textAlign: "center" }
			, { header: 'GOP', name: 'gop', width: 70, resizable: false, align: "center", type: "input", must: true, textAlign: "center", onInput: function () { base.dataCheck(); } }
			, { header: '작업장', name: 'workcenter', id: 'workcenter', resizable: false, width: 130, type: "datalist", must: true, data: common.getWorkCenter, dataParam: { "sort": "ccr_flag", "sortType": "ASC", "sort2": "workcenter", "sortType2": "ASC" }, focus: true, onChange: function () { base.dataCheck(this); } }
			, { header: 'Standard Text Title', name: 'standard_text_title', resizable: false, type: "customize", html: "<input type='text' name='standard_text_title' autocomplete='off' title='Standard Text Title' disabled='' class='grid-input' style='width:calc(100% - 50px)'><button class='btn middle standard_text_btn' onclick='base.standardText(this)' style='margin-left:2px;margin-top:-5px;'>검색</button>", attribute: true, attributeParam: { "standard_text_code": "standard_text_code", "standard_text": "standard_text", "standard_text_revision": "standard_text_revision", "title":"standard_text", "standard_title" : "standard_title"} }
			, { header: '검사코드', name: 'inspection_code', resizable: false, width: 70, type: "select", data: common.getCommonCode, dataParam: { "type": "inspection_code", "viewType": "value", "apiMethod": "GET" } }
			, { header: 'S/T관리', name: 'lt_manage', resizable: false, width: 85, type: "customize", html: "<button class='btn middle lt_manage_btn' onclick='base.leadTime(this)'>S/T 관리</button>" }
			, { header: 'Assign', name: 'assign', resizable: false, width: 100, type: "customize", html: "<div class='asignHeader'><span></span><span></span><span></span></div><div class='assignBody'><span type='Comp' onclick=\"base.assignPop(this)\"></span><span type='Tool' onclick=\"base.assignPop(this)\"></span><span type='Doc' onclick=\"base.assignPop(this)\"></span></div>" }
			, { header: '출력 여부', name: 'print_yn', resizable: false, width: 80, switchWidth: 60, type: "input", switch: true, value: "X", checked: true }
			, { header: '삭제', name: 'manage', resizable: false, width: 60, type: "customize", html: "<button class='btn middle color red' onclick='base.remove(this)'>삭제</button>" }
		];

		var trAttr = {};
		if (data.data[0].tv_eff_flag == "X") {
			listColumns[9] = { header: '호기정보', name: 'tvEff', resizable: false, width: 90, type: "view", attr: ["tv", "eff_from", "eff_to", "change_no"] };
			listColumns[10] = { header: '삭제', name: 'manage', resizable: false, width: 60, type: "customize", html: "<button class='btn middle color red' onclick='createForm.list.remove(this)'>삭제</button>" };
			trAttr = { target: "tr", attr: ["tv", "eff_from", "eff_to", "change_no", "seq"] };
		} else {
			trAttr = { target: "tr", attr: ["seq"] };
		}
		base.setValue(base.leadTimeData, data.leadTime);
		base.setListValue(base.leadTimeEquipmentData, data.leadTimeEquipment);
		const baseData = [{
			name: "Routing 기본정보"
			, data:
				[[
					{
						title: "Material"
						, id: "material"
						, type: "input"
						, width: 325
						, dataType: "all"
						, disable: true
						, must: true
					}, {
						title: "Plant"
						, id: "plant"
						, type: "select"
						, width: 100
						, data: common.getPlant
						, dataType: "all"
						, disable: true
						, must: true
					}, {
						title: "Project"
						, id: "project_code"
						, type: "select"
						, width: 220
						, data: common.getProject
						, dataType: "all"
						, must: true
					}, {
						title: "공정순서대로 작업"
						, id: "sequence_operation"
						, type: "input"
						, value: "X"
						, checked: (formData[0].sequence_operation == "X") ? true : false
						, switch: true
					}, {
						title: "Revision"
						, id: "revision"
						, type: "input"
						, width: 100
						, value: "-"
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
						title: "변경 사유"
						, id: "description"
						, type: "textarea"
						, width: (sessionStorage.getItem("company") == 'L02460' ? 700 : 1070)
						, height: 100
						, dataType: "all"
					}
				], [
					{
						title: "General Note"
						, id: "general_note"
						, type: "textarea"
						, width: (sessionStorage.getItem("company") == 'L02460' ? 700 : 1070)
						, height: 100
						, dataType: "all"
					}
				], [
					{
						title: "Remark"
						, id: "remark"
						, type: "textarea"
						, width: 1070
						, height: 75
						, dataType: "all"
					}
				]]
		}, {
			name: "공정정보"
			, list: true
			, id: "routing"
			, listData: listData
			, attr: trAttr
			, bodyHeight: document.documentElement.offsetHeight - 651
			, target: "form1"
			, columns: listColumns
		}];
		if (sessionStorage.getItem("company") === "L02460") {
			baseData[0].data[1].push({
				title: "Sub Project"
				, id: "sub_project_customize"
				, type: "customize"
				, html: "<div class='subProjectSelect'><select class='customize' id='subProject'></select><button class='btn middle color blue' onclick='base.addSubProject()'>추가</button></div><div class='subProjectArea'><div class='subProjectMent'>Sub Project를 추가해주세요.</div></div>"
				, inputId: "subProject"
				, data: common.getProject
				// , help: "Sub Project."
			});
		}
		base.changeWithCompany("grid_column", {data: baseData});

		createForm.set({
			width: 1100
			, title: "Routing 수정"
			, createBtnName: "수정하기"
			, divisionType: null
			, defaultValue: {
				seq: hash.get("seq")
				, active_flag: "X"
			}
			, service: "/mes/master/routing/update"
			, formData: formData
			, beforeHandler: function (form) {
				// 데이터 로딩 완료 후 수정 가능
				if (main.ajaxRequests.filter(x => x.readyState != 4).length != 0) {
					$.alert("데이터가 완전히 로딩되지 않았습니다. 잠시 후 다시 시도해주세요.");
					return false;
				}
				
				if (base.changeWithCompany("before_handler")) {
					$.alert("임률 비율의 전체 합은 0 또는 100 이어야 합니다.");
					return false;
				}
				
				if (!$("#revision").attr("disabled")) {
					if ($("#revision").val() == base.revision) {
						$.alert("변경할 Routing Revision을 입력해 주세요.");
						$("#revision").focus();
						return false;
					}
				}
				if (base.gopCheck() == false) {
					$.alert("같은 GOP를 여러 범위에서 사용할 수 없습니다.");
					return false;
				}

				form.append("leadTimeData", JSON.stringify(base.leadTimeData));
				form.append("leadTimeEquipmentData", JSON.stringify(base.leadTimeEquipmentData));
				form.set("listData", JSON.stringify(base.getAllData()));
				if (base.change_no) {
					form.append("header_change_no", base.change_no);
				}

				let subProjectData = new Array();
				for (let i = 0; i < $(".subProjectArea .line").length; i++) {
					let subProject = $(".subProjectArea .line").eq(i);
					let map = {
						"project_code": subProject.attr("project_code")
						, "project_name": subProject.attr("project_name")
					}
					subProjectData.push(map);
				}
				form.set("subProjectData", JSON.stringify(subProjectData));

				// 남양 S/T 관리만 변경된 경우 승인요청을 다시 하지 않도록 수정
				if (sessionStorage.getItem("company") == "LBD252") {
					const updateState = base.getState();
					if ((base.objectEquals(base.initState[0], updateState[0]) === false) && (base.objectEquals(base.initState[1], updateState[1]) === false) && base.objectEquals(base.initState[2], updateState[2])) {
						form.append("updateST", "X")
					}
				}
				// return false;
				return true;
			},
			data: baseData,
			afterHandler: function (json) {
				setTimeout(function () {
					if (sessionStorage.getItem("company") == "L02460") {
						hash.set({ "service": 'master/routing/list' });
					} else {
						hash.add({ "seq": json.seq });
					}
				}, 500);
			}
		}

		);
		setTimeout(function () {
			base.make(data);
		}, 100);
		// routing 조회한 후 검사코드를 불러오는 데까지 시간이 필요
		setTimeout(function () {
			base.saveState();
		}, 300);
	},
	saveState: function () {
		base.initState[0] = JSON.parse(JSON.stringify(base.leadTimeData));
		base.initState[1] = JSON.parse(JSON.stringify(base.leadTimeEquipmentData));
		base.initState[2] = JSON.parse(JSON.stringify(base.getAllData()));
	},
	getState: function () {
		return [base.leadTimeData, base.leadTimeEquipmentData, JSON.parse(JSON.stringify(base.getAllData()))];
	},
	// 객체 비교
	objectEquals: function (x, y) {
		if (x === y) return true;
		// if both x and y are null or undefined and exactly the same

		if (!(x instanceof Object) || !(y instanceof Object)) return false;
		// if they are not strictly equal, they both need to be Objects

		if (x.constructor !== y.constructor) return false;
		// they must have the exact same prototype chain, the closest we can do is
		// test there constructor.

		for (var p in x) {
			if (!x.hasOwnProperty(p)) continue;
			// other properties were tested using x.constructor === y.constructor

			if (!y.hasOwnProperty(p)) return false;
			// allows to compare x[ p ] and y[ p ] when set to undefined

			if (x[p] === y[p]) continue;
			// if they have the same strict value or identity then they are equal

			if (typeof (x[p]) !== "object") return false;
			// Numbers, Strings, Functions, Booleans must be strictly equal

			if (!base.objectEquals(x[p], y[p])) return false;
			// Objects and Arrays must be tested recursively
		}

		for (p in y)
			if (y.hasOwnProperty(p) && !x.hasOwnProperty(p))
				return false;
		// allows x[ p ] to be set to undefined

		return true;
	},
	externalProcessManage: function (obj) {
		popup.create({ title: "외주 GOP 관리", width: 800, height: 500, type: "content", href: "/mes/front/master/routing/externalProcessPopup.html" });
	},
	revisionChange: function () {
		if ($("#changeRevision").prop("checked") == true) {
			$("#newRevision").prop("disabled", false);
		} else {
			$("#newRevision").prop("disabled", true);
		}
	},
	assignPop: function (obj) {
		var type = $(obj).attr("type");
		if (type == "Comp") {
			if ($("#material").val().replace(/ /g, "") == "" || !$("#plant").val()) {
				$.alert("Material / Plant를 입력해주세요.");
				return;
			}
		}
		base.targetTr = $(obj).closest("tr");
		var title = { Comp: "Component", Tool: "Tool", Doc: "Document" };
		var change_no = $(obj).closest(".tui-grid-row").attr("change_no");
		if (change_no == base.change_no) {
			popup.create({ title: title[type] + " 관리", width: 950, height: 750, type: "content", href: "/mes/front/master/routing/assign" + type + ".html" });
		} else {
			popup.create({ title: title[type] + " 관리", width: 950, height: 750, type: "content", href: "/mes/front/master/routing/assign" + type + ".html?type=view" });
		}
	},
	assign: function (target, array, tr) {
		var tr = tr ? tr : base.targetTr;
		if (array.length == 0) {
			tr.removeAttr(target);
			tr.find(".assignBody span[type=" + target + "]").removeClass("on");
		} else {
			tr.attr(target, JSON.stringify(array));
			tr.find(".assignBody span[type=" + target + "]").addClass("on");
		}
	},
	getAllData: function () {
		var listData = {};
		for (var i = 0; i < $(".listForm").length; i++) {
			var listId = $(".listForm").eq(i).attr("listId");
			var tableObj = $(".listForm").eq(i);
			listData[listId] = [];
			var assignType = ["Comp", "Tool", "Doc"];
			for (var j = 0; j < tableObj.find(".tui-grid-rside-area tr.tui-grid-row").length; j++) {
				var rside = tableObj.find(".tui-grid-rside-area tr.tui-grid-row").eq(j);
				var lside = tableObj.find(".tui-grid-lside-area tr.tui-grid-row").eq(j);
				var param = rside.serialize(lside.serialize({}, { type: "hashmap" }), { type: "hashmap" });

				var printYN = rside.find("td[data-column-name=print_yn] input[type=checkbox]");
				if (printYN !== undefined && printYN.prop("checked")) {
					param["print_yn"] = "X";
				}
				var standardTextTitle = rside.find("input[name=standard_text_title]").attr("standard_title");
				if (standardTextTitle && standardTextTitle != "") {
					param["standard_text_code"] = rside.find("input[name=standard_text_title]").attr("standard_text_code");
					param["standard_text_revision"] = rside.find("input[name=standard_text_title]").attr("standard_text_revision");
					param["standard_text_title"] = rside.find("input[name=standard_text_title]").attr("standard_title");
					param["standard_text"] = rside.find("input[name=standard_text_title]").attr("standard_text");
				}
				param["assign"] = new Array();
				for (var k = 0; k < assignType.length; k++) {
					if (rside.attr(assignType[k])) {
						param["assign"].push({ type: assignType[k], data: rside.attr(assignType[k]) });
					}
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
			, leadTime: true
			, assign: true
		};
		$("#form1 .tui-grid-body-area .tui-grid-table").find("tr").remove();
		//      base.grid["routing"].dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/read",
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
							base.assignData = json.assign;
							//낙원은 하단 공정정보만 수정 되도록 변경
							if(sessionStorage.getItem("company") != "LZ0006"){
								$("#project_code").val(header[0].project_code);
								$("#general_note").val(header[0].general_note);
								if (header[0].sequence_operation == "X") {
									$("#sequence_operation").prop("checked", true);
								}
							}
							for (var i = 0; i < json.routing.length; i++) {
								var data = json.routing[i];
								data.standard_title = data.standard_text_title
								if(data.standard_text_title){
									data.standard_text_title = data.standard_text_title + (data.standard_text?" - " + data.standard_text:"");
								}else {
									data.standard_text_title = '';
								}
								createForm.list.addRow(data, "form1");
							}

							base.makeAssign();
							base.setValue(base.leadTimeData, json.leadTime);
							base.setListValue(base.leadTimeEquipmentData, json.leadTimeEquipment);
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
		var check = [];
		if (base.change_no != null) {
			$("tr input[name=gop]").each(function (index, obj) {
				if ($(this).closest("tr").attr("change_no") == base.change_no) {
					var op = $("tr input[name=op]").eq(index).val();
					var sop = $("tr input[name=sop]").eq(index).val();
					var gop = $("tr input[name=gop]").eq(index).val();
					var data = {
						"op": op
						, "sop": sop
						, "gop": gop
					};
					check.push(data);
				}
			});
		} else {
			$("tr input[name=gop]").each(function (index, obj) {
				var op = $("tr input[name=op]").eq(index).val();
				var sop = $("tr input[name=sop]").eq(index).val();
				var gop = $("tr input[name=gop]").eq(index).val();
				var data = {
					"op": op
					, "sop": sop
					, "gop": gop
				};
				check.push(data);
			});
		}
		check.sort(function (a, b) {
			return a.sop < b.sop ? -1 : a.sop > b.sop ? 1 : 0;
		});
		check.sort(function (a, b) {
			return a.op < b.op ? -1 : a.op > b.op ? 1 : 0;
		});
		var gopCheck = {};
		var prevGop = "";
		for (var i = 0; i < check.length; i++) {
			var data = check[i];
			if (prevGop != data.gop) {
				if (gopCheck[data.gop]) {
					returnCheck = false;
					break;
				} else {
					gopCheck[data.gop] = "X";
					prevGop = data.gop;
				}
			}
		}
		return returnCheck;
	},
	dataCheck: function (targetObj) {
		var check = {};
		$("tr input[name=gop]").each(function (index, obj) {
			if (base.change_no != null) {
				if ($(this).closest("tr").attr("change_no") == base.change_no) {
					if (!check[$(obj).val()]) {
						$("tr input[id=workcenter]").eq(index).attr("disabled", false);
						$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled", false);
						check[$(obj).val()] = $("tr input[id=workcenter]").eq(index).val();
					} else {
						$("tr input[id=workcenter]").eq(index).val(check[$(obj).val()]);
						$("tr input[id=workcenter]").eq(index).attr("disabled", true);
						$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled", true);
					}
				}
			} else {
				if (!check[$(obj).val()]) {
					$("tr input[id=workcenter]").eq(index).attr("disabled", false);
					$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled", false);
					check[$(obj).val()] = $("tr input[id=workcenter]").eq(index).val();
				} else {
					$("tr input[id=workcenter]").eq(index).val(check[$(obj).val()]);
					$("tr input[id=workcenter]").eq(index).attr("disabled", true);
					$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled", true);
				}
			}
		});

		if (targetObj) {
			var gop = $(targetObj).closest("tr").find("input[name=gop]").val();
			delete base.leadTimeEquipmentData[gop];
		}
	},
	remove: function (obj) {
		createForm.list.remove(obj);
		base.dataCheck();
	},
	setValue: function (target, data) {
		for (var i = 0; i < data.length; i++) {
			target[data[i]["gop"] + "|" + data[i]["workcenter"]] = data[i];
		}
	},
	setListValue: function (target, data) {
		var prevGop = "";
		for (var i = 0; i < data.length; i++) {
			var gop = data[i].gop + "|" + data[i].workcenter;
			if (prevGop != gop) {
				target[gop] = [];
				prevGop = gop;
			}
			target[gop].push(data[i]);
		}
	},
	standardText: function (obj) {
		base.targetTr = $(obj).closest("tr");
		if (base.targetTr.attr("change_no") == base.change_no) {
			popup.create({ title: "Standard Text 관리", width: 700, height: 650, type: "content", href: "/mes/front/master/routing/standardText.html" });
		} else {
			popup.create({ title: "Standard Text 관리", width: 700, height: 650, type: "content", href: "/mes/front/master/routing/standardTextView.html" });
		}
	},
	leadTime: function (obj) {
		base.targetTr = $(obj).closest("tr");
		if ($(obj).closest("tr").find("input[id=workcenter]").val() == "") {
			$.alert("작업장을 선택해 주세요.");
			$(obj).closest("tr").find("input[id=workcenter]").focus();
			return;
		}
		let wcCheck = $(obj).closest("tr").find("datalist#workcenter_list").find("option[value='" + $(obj).closest("tr").find("input[id=workcenter]").val() + "']");
		if (wcCheck == null || wcCheck.length == 0) {
			$.alert("존재하지 않는 작업장입니다.");
			$(obj).closest("tr").find("input[id=workcenter]").focus();
			return;
		}
		if (base.targetTr.attr("change_no") == base.change_no) {
			popup.create({ title: "S/T 관리", width: 1200, height: 700, type: "content", href: "/mes/front/master/routing/leadTime.html" });
		} else {
			popup.create({ title: "S/T 관리", width: 1200, height: 700, type: "content", href: "/mes/front/master/routing/leadTimeView.html" });
		}
	},
	make: function (data) {
		for (var i = 0; i < $(".tui-grid-rside-area tr.tui-grid-row").length; i++) {
			var tr = $(".tui-grid-rside-area tr.tui-grid-row").eq(i);
			var op = tr.find("input[name=op]").val();
			var sop = tr.find("input[name=sop]").val();
			for (var j = 0; j < base.assignData.length; j++) {
				if (parseInt(op, 10) == base.assignData[j].op && parseInt(sop, 10) == base.assignData[j].sop && tr.attr("seq") == base.assignData[j].routing_no) {
					base.assign(base.assignData[j].assign_key, JSON.parse(base.assignData[j].assign_value.value), tr);
				}
			}
		}

		// 외주가공 작업장 및 단가 데이터 세팅
		if (sessionStorage.getItem("company") == "L02460") {
			$("tr input[name=gop]").focusout(base.checkExternalGop);
			$("tr input[name=gop]").keydown(function (e) {
				if (e.keyCode === 13) {
					base.checkExternalGop(e);
				}
			});
			$("tr input[name=gop]").each(function () {
				base.checkExternalGop(this);
			});
		}


		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("공정추가");
		add.click(function () {
			var tr = createForm.list.addRow({ op: "" }, "form1");
			var op = $("tr input[name=op]").eq(($("tr input[name=op]").length - 1)).val();
			if (sessionStorage.getItem("company") == 'L16740-AV') {
				$("tr input[name=gop]").eq(($("tr input[name=gop]").length - 1)).val(op);
			} else {
				$("tr input[name=gop]").eq(($("tr input[name=gop]").length - 1)).val(parseInt(op, 10));
			}
			$("tr input[name=gop]").focusout(base.checkExternalGop);
			$("tr input[name=gop]").keydown(function (e) {
				if (e.keyCode === 13) {
					base.checkExternalGop(e);
				}
			});
			// 외주가공 작업장 및 단가 데이터 세팅
			if (sessionStorage.getItem("company") == "L02460") {
				$("tr input[name=gop]").each(function () {
					base.checkExternalGop(this);
				});
			}

			$("td[data-column-name=print_yn] input[type=checkbox]").eq($("td[data-column-name=print_yn] input[type=checkbox]").length - 1).click();
			if (base.change_no) {
				var effTd = tr[1].find(".tui-grid-cell[data-column-name=tvEff]");
				effTd.addClass("changeNoActive").attr({ tv: data.changeNo[0].tv, eff_from: data.changeNo[0].eff_from, eff_to: data.changeNo[0].eff_to, change_no: data.changeNo[0].change_no });
				effTd.html("<div class='tui-grid-cell-content'><input type='hidden' name='change_no' value='" + effTd.attr("change_no") + "'><strong>" + effTd.attr("tv") + "</strong><span>" + effTd.attr("eff_from") + " ~ " + effTd.attr("eff_to") + "</span></div>");
				tr[1].attr({ "tv": data.changeNo[0].tv, "eff_from": data.changeNo[0].eff_from, "eff_to": data.changeNo[0].eff_to, "change_no": data.changeNo[0].change_no });
				base.autoIncrement(tr[1], base.change_no);
			}
		});
		var routingAdd = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").css("right", "80px").html("Routing 불러오기");
		routingAdd.click(function () {
			popup.create({ title: "Routing 목록", width: 700, height: 650, type: "content", href: "/mes/front/master/routing/routingList.html" });
		});
		var prevGop = "";
		$("tr input[name=gop]").each(function (index, obj) {
			if ($(obj).closest(".tui-grid-row").attr("change_no") == base.change_no) {
				if ($(obj).val() != prevGop) {
					prevGop = $(obj).val();
				} else {
					$("tr input[id=workcenter]").eq(index).attr("disabled", true);
					$("tr td[data-column-name=lt_manage]").eq(index).find("button").attr("disabled", true);
				}
			}
		});

		if (sessionStorage.getItem("company") == "L02460") {
			var externalGopManage = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").css("right", "202px").html("외주 GOP 관리");
			externalGopManage.click(base.externalProcessManage);
		}

		if (base.change_no) {
			$("#general_note").closest(".inputArea").width(800);
			var changeNoArea = $("<span/>").appendTo($("#general_note").closest(".createLine")).addClass("inputArea");
			changeNoArea.html("<label class='inputTitle changeNo'>호기정보</label><div class='inputWrap'><div class='changeNoWrap'><div class='line'><span>TV</span>" + data.changeNo[0].tv + "<button class='btn' onclick=\"base.changeNoPop('" + data.data[0].material + "','" + data.data[0].plant + "')\">호기변경</button></div><div class='line'><span>Effectivity</span>" + data.changeNo[0].eff_from + " ~ " + data.changeNo[0].eff_to + "</div></div></div>");
			$("<div/>").appendTo($(".divisionTitle[target=form1]")).addClass("allEffArea").html('<span class="title">모든 호기 보기</span><div class="inputWrap"><label class="switchWrap"><input type="checkbox" id="allEff" name="allEff" class="switchInput" title="모든 호기 보기" value="X"><span class="switchLabel" dataon="ON" dataoff="OFF"></span><span class="switchHandle"></span></label></div>').css("right", "200px");
			if (base.allEff) {
				$("#allEff").prop("checked", true);
			}
			$("#allEff").change(function () {
				if ($(this).prop("checked") == true) {
					base.allEff = true;
				} else {
					base.allEff = false;
				}
				base.load();
			});
			setTimeout(function () {
				for (var i = 0; i < $(".tui-grid-cell[data-column-name=tvEff]").length; i++) {
					var effTd = $(".tui-grid-cell[data-column-name=tvEff]").eq(i);
					effTd.find(".tui-grid-cell-content").html("<input type='hidden' name='change_no' value='" + effTd.attr("change_no") + "'><strong>" + effTd.attr("tv") + "</strong><span>" + effTd.attr("eff_from") + " ~ " + effTd.attr("eff_to") + "</span>");
					if (effTd.attr("change_no") == base.change_no) {
						effTd.addClass("changeNoActive");
					} else {
						effTd.closest(".tui-grid-row").find("input,select").prop("disabled", true);
						effTd.closest(".tui-grid-row").find("button.standard_text_btn").html("조회");
						effTd.closest(".tui-grid-row").find("button.lt_manage_btn").html("S/T 조회");
						effTd.closest(".tui-grid-row").find("td[data-column-name=manage] .btn").addClass("disabled").removeAttr("onclick").click(function (e) {
							e.stopPropagation();
							e.preventDefault();
							$.alert("다른 호기의 Item은 삭제하실 수 없습니다.");
							return false;
						});
					}
				}
			}, 300);
		}

		if (data.data[0].sub_project_json) {
			let subProjectData = JSON.parse(data.data[0].sub_project_json.value);
			if (subProjectData.length > 0) {
				for (let i = 0; i < subProjectData.length; i++) {
					$("#subProject").val(subProjectData[i].project_code);
					base.addSubProject();
				}
			}
		}
		
		base.changeWithCompany("default_value");
	},
	makeAssign: function () {
		for (var i = 0; i < $(".tui-grid-rside-area tr.tui-grid-row").length; i++) {
			var tr = $(".tui-grid-rside-area tr.tui-grid-row").eq(i);
			var op = tr.find("input[name=op]").val();
			var sop = tr.find("input[name=sop]").val();
			for (var j = 0; j < base.assignData.length; j++) {
				if (parseInt(op, 10) == base.assignData[j].op && parseInt(sop, 10) == base.assignData[j].sop) {
					base.assign(base.assignData[j].assign_key, JSON.parse(base.assignData[j].assign_value.value), tr);
				}
			}
		}
	},
	assign: function (target, array, tr) {
		var tr = tr ? tr : base.targetTr;
		if (array.length == 0) {
			tr.removeAttr(target);
			tr.find(".assignBody span[type=" + target + "]").removeClass("on");
		} else {
			tr.attr(target, JSON.stringify(array));
			tr.find(".assignBody span[type=" + target + "]").addClass("on");
		}
	},
	autoIncrement: function (tr, change_no) {
		var target = $(".tui-grid-row[change_no=" + change_no + "] input[name=op]");
		var lastItem = 0;
		for (var i = 0; i < target.length; i++) {
			if (target.eq(i).val()) {
				if (target.eq(i).val() == "0000") {
				} else {
					lastItem = parseInt(target.eq(i).val(), 10);
				}
			}
		}
		tr.find("input[name=op]").val(createForm.list.zeroFill(4, lastItem + 10));
		tr.find("input[name=gop]").val(lastItem + 10);
	},
	checkExternalGop: function (e) {
		let gop = null;
		if (e.target != undefined) {
			gop = $(e.target).val();
		} else {
			gop = $(e).val();
		}

		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/externalCompGop/read",
			data: {
				gop: gop
			},
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.error(json.error);
					} else {
						if (json.data) {
							if (json.data.length != 0) {
								if (e.target != undefined) {
									$(e.target).closest("tr").find("input#workcenter").val(json.data[0].external_comp_cd);
								} else {
									$(e).closest("tr").find("input#workcenter").val(json.data[0].external_comp_cd);
								}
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
	addSubProject: function () {
		if ($("#subProject").val()) {
			$(".subProjectMent").hide();
			var line = $("<div/>").appendTo($(".subProjectArea")).addClass("line").attr({ "project_code": $("#subProject").val() }).html("<span class='del' onclick='base.delSubProject(this)'></span>" + $("#subProject option:selected").text());
			$(line).attr("project_name", $("#subProject option:selected").text());
			$("#subProject option:selected").prop("disabled", true);
			$("#subProject").val("");
		} else {
			$.alert("Sub Project를 선택해주세요");
			$("#subProject").focus();
		}
	},
	delSubProject: function (obj) {
		var code = $(obj).parent().attr("project_code");
		$("#subProject option[value=" + code + "]").prop("disabled", false);
		$(obj).parent().remove();
		if ($(".subProjectArea .line").length == 0) $(".subProjectMent").fadeIn();
	},
	nextRevision: function(){
		let revision = $("#revision").val();
		let nextRevision = "";
		if(revision === "-"){
			nextRevision = "A"
		}else if(revision !== "Z"){
			nextRevision = String.fromCharCode(revision.charCodeAt(0)+1);
		}
		
		return nextRevision;
	},
	changeWithCompany: function(type, param, company) {
		if (company === undefined) {
			company = sessionStorage.getItem("company")
		}
		
		// grid column change
		if (type === "grid_column") {
			if (company === "LBD716" && param.data !== undefined && param.data.length > 1) {
				param.data[1]?.columns?.splice(7, 0, {
						header: "임률 비율"
						, name: "piece_rate_ratio"
						, id: "piece_rate_ratio"
						, width: 70
						, resizable: false
						, type: "input"
						, dataType: "decimal"
						, maxLength: "7"
						, textAlign: "center"
					});
			}
			if (company === "LZ0006" && param.data !== undefined && param.data.length > 1) {
				//Rev 변경안되게 고정
				//param.data[0].data[0][5].readonly = true;
			}
		}
		
		// beforeHandler change
		if (type === "before_handler") {
			if (company === "LBD716") {
				let sum = 0;
				for (const e of $("input#piece_rate_ratio")) {
					const value = parseFloat($(e).val());
					if (isNaN(value)) {
						continue;
					}
					sum += value;
				}
				return ! (sum == 0 || sum == 100);
			}
		}
		
		if(type === "default_value") {
			if(company === "LZ0006") {
				$("input[name=changeRevision]").attr("checked",true);
				$("input[name=changeRevision]").change();
				$("#newRevision").val(base.nextRevision());
			}
		}
		return false;
	}
}
$(document).ready(base.init);