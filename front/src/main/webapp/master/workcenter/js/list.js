var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "workcenter",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "ASC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		try {
			var windowHeight = document.documentElement.offsetHeight;
			base.columns = [{
				title: "관리", id: "manage",
				grid: { resizable: false, width: 90 }
			}, {
				title: "작업장코드", id: "workcenter",
				grid: { resizable: false, width: 180, sortable: true },
				excel: { width: 250 },
				search: { type: "input", width: 200 }
			}, {
				title: "작업장명", id: "name",
				grid: { width: 200, align: "center", sortable: true },
				excel: { width: 300 },
				search: { type: "input", width: 200 }
			}, {
				title: "Category", id: "category_name",
				grid: { width: 120, align: "center", sortable: true },
				excel: { width: 150 },
				search: { id: "category", type: "datalist", width: 200, data: common.getCommonCode, dataParam: { "type": "workcenter_category" }, datalistPaste: true }
			}, {
				title: "CCR", id: "ccr_flag",
				grid: { width: 80, align: "center", sortable: true },
				excel: { width: 100 },
				search: { type: "input", switch: true, value: "X" }
			}, {
				title: "L/T(일)", id: "lead_time",
				grid: { width: 100, align: "center", sortable: true },
				excel: { width: 140 },
				search: { type: "input", width: 200, dataType: "int" }
			}, {
				title: "Factor (%)", id: "worktime_factor",
				grid: { width: 100, align: "center", sortable: true },
				excel: { title: "Factor", width: 140 },
				search: { type: "input", width: 200, dataType: "int" }
			}, {
				title: "Grouping 기간(일)", id: "grouping_period",
				grid: { width: 150, align: "center", sortable: true },
				excel: { width: 160 }
			}, {
				title: "자원수(장비)", id: "multi_work_count",
				grid: { width: 120, align: "center", sortable: true },
				excel: { width: 150 }
			}, {
				title: "장비", id: "equipment_code",
				search: { type: "datalist", width: 200, data: common.getEquipmentDataList, datalistPaste: true }
			}, {
				title: "Remark", id: "remark",
				grid: { minWidth: 200, align: "center", sortable: true },
				excel: { width: 300 },
				search: { type: "input", width: 200 }
			}, {
				title: "작업장분류", id: "workct_class",
				grid: { width: 100, align: "center", sortable: true },
				excel: { width: 120 },
				search: { type: "datalist", width: 200, data: common.getWorkCenterClass, datalistPaste: true }
			}, {
				title: "공장구분", id: "plant_division",
				grid: { width: 100, align: "center", sortable: true },
				excel: { width: 120 },
				search: { type: "datalist", width: 200, data: common.getWorkCenterPlantDivision, datalistPaste: true }
			}, {
				title: "생성자", id: "creator_name",
				grid: { resizable: false, width: 150, sortable: true },
				excel: { width: 150 },
				search: { type: "input", width: 150 }
			}, {
				title: "생성일", id: "create_date",
				grid: { resizable: false, width: 150, sortable: true },
				excel: { width: 150 }
			}, {
				title: "생성일(시작)", id: "create_date_from",
				search: { type: "date" }
			}, {
				title: "생성일(종료)", id: "create_date_to",
				search: { type: "date" }
			}
			];
			base.grid = new tui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: windowHeight - 200,
				afterLoad: true,
				rowHeaders: ['checkbox'],
				rowHeight: main.rowHeight,
				minRowHeight: main.rowHeight,
				scrollX: true,
				scrollY: true,
				columns: [],
				sortDefault: [base.sort, base.sortType],
				sortHandler: function (data) {
					if (data[0].columnName != "sortKey") {
						hash.add({ "sort": data[0].columnName, "sortType": data[0].ascending == true ? "ASC" : "DESC" });
					}
				},
				columnOptions: {
					frozenCount: 4,
					frozenBorderWidth: 1,
					virtualScrolling: true,
					resizable: true
				}
			});
			base.grid.setColumns(list.get(base.columns, "grid"));
			list.set(base.columns, { excel: { api: "master/workcenter/read", fileName: main.nowMenu.name } });
			//base.setCustomFunction(3, "master/workcenter/view&seq=");
			base.load();
		} catch (e) {
			setTimeout(base.init, 100);
		}
	},
	load: function () {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
			, use_check: true
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/read",
			data: param,
			success: function (json, status, res) {
				try {
					base.grid.resetData(base.makeData(json.data));
					$("#pageArea").paging({
						total: json.total
						, pageSize: base.pageSize
						, page: base.page
					});
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	setCustomFunction: function (frozenCount, baseUri) {
		var idArr = [];
		for (i = 0; i < frozenCount; i++) {
			idArr.push(base.columns[i].grid.name);
		}
		base.grid.on('onGridUpdated', function () {
			for (var i = 0; i < base.grid.getRowCount(); i++) {
				for (var j = 0; j < frozenCount; j++) {
					base.grid.getElement(i, idArr[j]).style.cursor = "pointer";
					base.grid.getElement(i, idArr[j]).style.fontWeight = "700";
					base.grid.getElement(i, idArr[j]).style.textDecoration = "underline";
				}
			}
		});
		base.grid.on('click', ev => {
			if (idArr.includes(ev.columnName)) {
				if (ev.columnName == "manage") {
					return;
				}
				var seq = base.grid.getValue(ev.rowKey, "seq");
				if (seq != null) {
					hash.set({ "service": baseUri + seq });
					//base.view(seq);
				}
			}
		});
	},
	makeData: function (json) {
		var result = [];
		var data = null;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;

			result[i].ccr_flag = (result[i].ccr_flag == "X") ? "<img src='/mes/front/common/img/icon/ccr_icon.png'>" : "";

			if (Number(data.use_count) > 0) {
				//result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' title='사용중인 작업장은 삭제할 수 없습니다.' onclick=base.use_info()>삭제</button></span>";
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' title='사용중인 작업장은 삭제할 수 없습니다.' onclick=base.use_info()>삭제</button></span>";
			} else {
				//result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' workcenter='"+data.workcenter+"' onclick='base.remove_confirm(this)'>삭제</button></span>";	
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' workcenter='" + data.workcenter + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
			}
		}
		gridColumnLink(base.grid, result, ["workcenter", "name"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	use_info: function () {
		$.alert("사용중인 작업장은 <br>삭제할 수 없습니다.");
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/workcenter/view&seq=" + seq });
	},
	view: function (obj) {
		hash.set({ "service": "master/workcenter/view&seq=" + $(obj).attr("seq") });
	},
	modify: function (obj) {
		hash.set({ "service": "master/workcenter/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		var workcenter = $(obj).attr("workcenter");
		popup.create({
			title: "작업장 삭제"
			, width: 320
			, height: 160
			, type: "confirm"
			, message: "작업장 : " + workcenter + "을(를) 삭제하시겠습니까?"
			, button: [{
				title: "<strong>네</strong> (삭제)"
				, keyCode: 13
				, handler: function () {
					base.remove(obj);
					popup.close();
				}
				, cssClass: "btn color red middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 27
				, handler: function () {
					popup.close();
				}
				, cssClass: "btn middle"
			}
			]
		});
	},
	remove: function (obj) {
		var param = {
			seq: $(obj).attr("seq")
			, workcenter: $(obj).attr("workcenter")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/delete",
			data: param,
			success: function (json, jsonStatus, res) {
				try {
					if (!json.error) {
						$.info("삭제되었습니다.");
						setTimeout(function () {
							location.reload();
						}, 500);
					} else {
						$.alert(json.error);
					}
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	}
}
$(document).ready(base.init);
$(window).resize(function () {
	if (base.grid) {
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight - 200);
	}
});
