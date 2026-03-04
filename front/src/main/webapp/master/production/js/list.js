var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "create_date",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "desc",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [
			{
				title: "관리", id: "manage",
				grid: { resizable: false, width: 90 }
			}, {
				title: "Plant", id: "plant",
				grid: { width: 70, minWidth: 70, align: "center", sortable: true },
				excel: { width: 80 },
				search: { type: "datalist", width: 200, data: common.getPlant, datalistPaste: true }
			}, {
				title: "Plant No", id: "plant_number",
				grid: { width: 85, align: "center", sortable: true, resizable: false },
				excel: { width: 105 },
				search: { type: "input", width: 200 }
			}, {
				title: "Part No", id: "material",
				grid: { width: 250, align: "center", sortable: true },
				excel: { width: 300 },
				search: { type: "input", width: 200, paste: true, upper: true }
			}, {
				title: "Part Name", id: "material_name",
				grid: { align: "left", minWidth: 300, sortable: true },
				excel: { width: 200 },
				search: { type: "input", width: 200 }
			}, {
				title: "Project", id: "project_name",
				grid: { align: "left", width: 200, sortable: true },
				excel: { width: 200 },
				search: { id: "project_code", type: "datalist", data: common.getProject, width: 200, datalistPaste: true }
			}, {
				title: "Revision", id: "revision",
				grid: { width: 80, align: "center", sortable: true, resizable: false },
				excel: { width: 90 },
				search: { type: "input", width: 100 }
			}, {
				title: "공정수", id: "routing_count",
				grid: { resizable: false, width: 70, sortable: true },
				excel: { width: 80 }
			}, {
				title: "작업장 구분", id: "workct_flag",
				grid: { width: 90, align: "center", sortable: true, resizable: false },
				excel: { width: 110 },
				search: { type: "select", width: 200, data: common.getCommonCode, dataParam: { "type": "workct_flag" } }
			}, {
				title: "규격", id: "standard",
				grid: { width: 100, align: "left", sortable: true },
				excel: { width: 100 }
			}, {
				title: "패턴", id: "pattern",
				grid: { width: 100, align: "left", sortable: true },
				excel: { width: 100 }
			}, {
				title: "시작일", id: "start_dt",
				grid: { resizable: false, width: 80, sortable: true },
				excel: { width: 100 }
			}, {
				title: "종료일", id: "end_dt",
				grid: { resizable: false, width: 80, sortable: true },
				excel: { width: 100 }
			}, {
				title: "비고", id: "remark",
				grid: { align: "left", width: 300, sortable: true },
				excel: { width: 300 }
			}, {
				title: "수정자", id: "udt_user_name",
				grid: { resizable: false, width: 100, sortable: true },
				excel: { width: 150 },
				search: { type: "input", width: 200 }
			}, {
				title: "수정일", id: "update_date",
				grid: { resizable: false, width: 120, minWidth: 120, sortable: true },
				excel: { width: 200 }
			}, {
				title: "수정일(시작)", id: "update_date_from",
				search: { type: "date" }
			}, {
				title: "수정일(종료)", id: "update_date_to",
				search: { type: "date" }
			}, {
				title: "생성자", id: "creator_name",
				grid: { resizable: false, width: 100, sortable: true },
				excel: { width: 150 },
				search: { type: "input", width: 200 }
			}, {
				title: "생성일", id: "create_date",
				grid: { resizable: false, width: 120, minWidth: 120, sortable: true },
				excel: { width: 200 }
			}, {
				title: "생성일(시작)", id: "create_date_from",
				search: { type: "date" }
			}, {
				title: "생성일(종료)", id: "create_date_to",
				search: { type: "date" }
			}, {
				title: "SMWI 코드", id: "smwi_code",
				search: { type: "datalist", data: common.getSmwiCode, dataParam: { "sort": "smwi_code", "sortType": "ASC" } }
			}, {
				title: "공정", id: "operation",
				excel: { width: 250 }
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
		list.set(base.columns, { excel: { api: "master/routing/kst/read", active_flag: "X", standard_flag: "N", fileName: main.nowMenu.name, search: { operation: true } } });
		base.load();
	},
	load: function () {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
			, active_flag: "X"
			, standard_flag: "N"
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/kst/read",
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
	makeData: function (json) {
		var result = [];
		var data = null;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			if (data.workct_flag == 'IN') {
				result[i].workct_flag = "사내";
			} else if (data.workct_flag == 'OUT') {
				result[i].workct_flag = "사외";
			}

			var btnModify = "<button class='btn xsmall' onclick='base.modify(this)'>수정</button>";
			var btnDelete = "<button class='btn xsmall color red' onclick='base.remove_confirm(this)'>삭제</button>";
			if (data.before_routing_no) {
				btnDelete = '<button class="btn xsmall disable" onclick="$.alert(\'\다른 Revision이 존재하는<br>제조수순입니다.\'\);">삭제</button>';
			}
			result[i].manage = "<span class='btn-group' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' plant_number='" + data.plant_number + "' revision='" + data.revision + "'>" + btnModify + btnDelete + "</span>";
		}
		gridColumnLink(base.grid, result, ["plant", "plant_number", "material"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/production/view&seq=" + seq });
	},
	modify: function (obj) {
		hash.set({ "service": "master/production/update&seq=" + $(obj).closest("span").attr("seq") });
	},
	remove_confirm: function (obj) {
		var target = $(obj).closest("span");
		var material = $(target).attr("material");
		var plant = $(target).attr("plant");
		var plant_number = $(target).attr("plant_number");
		var revision = $(target).attr("revision");
		popup.create({
			title: "제조수순 삭제"
			, width: 320
			, height: 225
			, type: "confirm"
			, message: "Part No : " + material + " <br> Plant : " + plant + " <br> Plant No : " + plant_number + " <br> Revision : " + revision + " <br>제조수순을 삭제하시겠습니까?"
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
		var target = $(obj).closest("span");
		var param = {
			seq: $(target).attr("seq")
		};
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/delete",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
					} else {
						$.info("정상적으로 삭제되었습니다.");
					}
				} catch (e) {
					console.log(e);
				} finally {
					base.load();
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