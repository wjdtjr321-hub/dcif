var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "part_no",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "ASC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
			title: "관리", id: "manage",
			grid: { resizable: false, width: 90 }
		}, {
			title: "Part No", id: "part_no",
			grid: { resizable: false, width: 200, sortable: true, resizable: false },
			excel: { width: 250 },
			search: { id: "part_no", type: "input", width: 200, upper: true, paste: true }
		}, {
			title: "품목 명", id: "part_nm",
			grid: { width: 400, align: "left", sortable: true, resizable: false },
			excel: { width: 400 },
			search: { id: "part_nm", type: "input", width: 200, paste: true }
		}, {
			title: "비고", id: "remark",
			grid: { align: "left", sortable: true, resizable: false },
			excel: { width: 200 }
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
				frozenCount: 2,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns, "grid"));
		list.set(base.columns, { excel: { api: "master/largeitem/read", fileName: main.nowMenu.name } });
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
			url: "/mes/master/largeitem/read",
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
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' part_no='" + data.part_no + "' part_nm='" + data.part_nm + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["part_no"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/largeitem/view&seq=" + seq });
	},
	update: function (obj) {
		hash.set({ "service": "master/largeitem/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		var part_nm = $(obj).attr("part_nm");
		popup.create({
			title: "대형 품목 삭제"
			, width: 380
			, height: 165
			, type: "confirm"
			, message: "대형 품목 : " + part_nm + "<br>을(를) 삭제하시겠습니까?"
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
			, part_no: $(obj).attr("part_no")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/largeitem/delete",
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