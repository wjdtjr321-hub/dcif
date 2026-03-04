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
			title: "페인트 코드", id: "paint_code",
			grid: { resizable: false, width: 100, sortable: true },
			excel: { width: 100 },
			search: { id: "paint_code", type: "input", width: 200 }
		}, {
			title: "페인트 명", id: "paint_nm",
			grid: { width: 300, align: "left", sortable: true },
			excel: { width: 300 },
			search: { id: "paint_name", type: "input", width: 200 }
		}, {
			title: "혼합비1", id: "mixing_1",
			grid: { align: "center", width: 70, sortable: true, resizable: false },
			excel: { width: 70 }
		}, {
			title: "혼합비2", id: "mixing_2",
			grid: { align: "center", width: 70, sortable: true, resizable: false },
			excel: { width: 70 }
		}, {
			title: "혼합비3", id: "mixing_3",
			grid: { align: "center", width: 70, sortable: true, resizable: false },
			excel: { width: 70 }
		}, {
			title: "Pot Life", id: "pot_life",
			grid: { align: "left", width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "Inducation Time", id: "induc_time",
			grid: { align: "left", width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "점도", id: "visc",
			grid: { align: "left", width: 400, sortable: true, resizable: false },
			excel: { width: 400 }
		}, {
			title: "도장실 온도", id: "coat_room_temp",
			grid: { align: "left", width: 100, sortable: true, resizable: false },
			excel: { width: 100 }
		}, {
			title: "상대습도", id: "relat",
			grid: { align: "left", width: 100, sortable: true, resizable: false },
			excel: { width: 100 }
		}, {
			title: "건조 도장 두께", id: "dry_coat_thkn",
			grid: { align: "left", width: 300, sortable: true, resizable: false },
			excel: { width: 300 }
		}, {
			title: "도장 간 지연시간", id: "coat_dlay_time",
			grid: { align: "left", width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "경화전 지연시간", id: "stiff_dlay_time",
			grid: { align: "left", width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "경화/오븐", id: "stiff",
			grid: { align: "left", width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "비고", id: "remark",
			grid: { align: "left", width: 400, sortable: true, resizable: false },
			excel: { width: 400 }
		}, {
			title: "수정자", id: "change_user_nm",
			grid: { align: "center", width: 100, sortable: true, resizable: false },
			excel: { width: 130 }
		}, {
			title: "수정일", id: "change_dt",
			grid: { resizable: false, width: 150, sortable: true },
			excel: { width: 150 }
		}, {
			title: "생성자", id: "create_user_nm",
			grid: { align: "center", width: 100, sortable: true, resizable: false },
			excel: { width: 130 }
		}, {
			title: "생성일", id: "create_dt",
			grid: { resizable: false, width: 150, sortable: true },
			excel: { width: 150 }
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
				frozenCount: 3,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns, "grid"));
		list.set(base.columns, { excel: { api: "master/paint/read", fileName: main.nowMenu.name } });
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
			url: "/mes/master/paint/read",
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
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' paint_code='" + data.paint_code + "' paint_nm='" + data.paint_nm + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["paint_code", "paint_nm"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/paint/view&seq=" + seq });
	},
	update: function (obj) {
		hash.set({ "service": "master/paint/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		var paint_nm = $(obj).attr("paint_nm");
		popup.create({
			title: "페인트 스펙 삭제"
			, width: 380
			, height: 165
			, type: "confirm"
			, message: "페인트 명 : " + paint_nm + "<br>을(를) 삭제하시겠습니까?"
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
			, paint_code: $(obj).attr("paint_code")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/master/paint/delete",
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