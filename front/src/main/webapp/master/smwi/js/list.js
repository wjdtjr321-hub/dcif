var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "create_dt",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "DESC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
			title: "관리", id: "manage",
			grid: { resizable: false, width: 90 }
		}, {
			title: "Plant", id: "plant",
			grid: { width: 70, sortable: true },
			excel: { width: 120 },
			search: { type: "select", width: 100, data: common.getPlant }
		}, {
			title: "SMWI 코드", id: "smwi_code",
			grid: { resizable: true, width: 150, sortable: true },
			excel: { width: 250 },
			search: { id: "smwi_code", type: "input", upper: true, width: 200 }
		}, {
			title: "SMWI 명", id: "smwi_nm",
			grid: { align: "left", sortable: true, resizable: true },
			excel: { width: 200 },
			search: { id: "smwi_nm", type: "input", width: 200 }
		}, {
			title: "작업장", id: "workcenter",
			search: { type: "select", width: 200, data: common.getWorkCenter, dataParam: { "sort": "workcenter", "sortType": "ASC" } }
		}, {
			title: "작업장명", id: "workcenter_nm",
			grid: { width: 200, sortable: true },
			excel: { width: 200 }
		}, {
			title: "비고", id: "remark",
			grid: { align: "left", width: 130, sortable: true, resizable: false },
			excel: { width: 200 }
		}, {
			title: "수정자", id: "change_user_nm",
			grid: { width: 100, sortable: true, resizable: false },
			excel: { width: 200 }
		}, {
			title: "수정일", id: "change_dt",
			grid: { resizable: false, width: 120, sortable: true },
			excel: { width: 150 }
		}, {
			title: "생성자", id: "create_user_nm",
			grid: { width: 100, sortable: true, resizable: false },
			excel: { width: 200 }
		}, {
			title: "생성일", id: "create_dt",
			grid: { resizable: false, width: 120, sortable: true },
			excel: { width: 150 }
		}
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight - 200,
			afterLoad: true,
			rowHeaders: [{
				type: 'rowNum',
				header: '순번'
			}],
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
				frozenCount: 3,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns, "grid"));
		list.set(base.columns, { excel: { api: "master/smwi/read", fileName: main.nowMenu.name } });
		base.load();
	},
	load: function () {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/smwi/read",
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
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' plant='" + data.plant + "' smwi_code='" + data.smwi_code + "' smwi_nm='" + data.smwi_nm + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["smwi_code", "plant"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/smwi/view&seq=" + seq });
	},
	update: function (obj) {
		hash.set({ "service": "master/smwi/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		var smwi_nm = $(obj).attr("smwi_nm");
		popup.create({
			title: "SMWI 삭제"
			, width: 420
			, height: 165
			, type: "confirm"
			, message: "SMWI : " + smwi_nm + "<br>을(를) 삭제하시겠습니까?"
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
			, smwi_code: $(obj).attr("smwi_code")
			, plant: $(obj).attr("plant")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/smwi/delete",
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