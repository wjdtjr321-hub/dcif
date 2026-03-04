var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "material",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "ASC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		try {
			var windowHeight = document.documentElement.offsetHeight;
			base.header = {
				height: 40
			};
			base.columns = [{
				title: "관리", id: "manage",
				grid: { resizable: false, width: 90 }
			}, {
				title: "Material", id: "material",
				grid: { width: 200, align: "center", sortable: true },
				excel: { width: 300 },
				search: { width: 200, type: "input", upper: true, paste: true }
			}, {
				title: "Plant", id: "plant",
				grid: { width: 80, sortable: true, resizable: false },
				excel: { width: 80 },
				search: { width: 200, type: "datalist", data: common.getPlant, datalistPaste: true }
			}, {
				title: "Project", id: "project_name",
				grid: { width: 80, sortable: true, resizable: false },
				excel: { width: 80 },
				search: { width: 200, type: "datalist", data: common.getProjectName, datalistPaste: true }
			}, {
				title: "Description", id: "description",
				grid: { minWidth: 100, sortable: true, resizable: true },
				excel: { width: 400 },
				search: { type: "input", width: 200 }
			}, {
				title: "생성자", id: "creator_name",
				grid: { resizable: false, width: 100, sortable: true },
				excel: { width: 150 },
				search: { type: "input" }
			}, {
				title: "생성일", id: "create_date",
				excel: { width: 200 },
				grid: { resizable: false, width: 120, sortable: true }
			}
			];
			base.grid = new tui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: windowHeight - 240,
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
					frozenBorderWidth: 1,
					virtualScrolling: false,
					sortable: true,
					resizable: true
				}
			});
			base.grid.setHeader(base.header);
			base.grid.setColumns(list.get(base.columns, "grid"));
			list.set(base.columns, { excel: { api: "master/compositeMaterial/read", fileName: main.nowMenu.name } });
			base.load();
		} catch (e) {
			log(e);
			setTimeout(base.init, 100);
		}
	},
	load: function (page) {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
			, use_check: true
			, material_type: "MTE"
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/compositeMaterial/read",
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
	use_info: function () {
		$.alert("사용중인 자재는 <br>삭제할 수 없습니다.");
	},
	makeData: function (json) {
		var result = [];
		var data = null;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			if (Number(data.use_count) > 0) {
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick=base.use_info()>삭제</button></span>";
			} else {
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
			}
			result[i].only_flag = (result[i].only_flag == "X") ? "<img src='/mes/front/common/img/icon/checkbox_on_16.png'>" : "";
		}
		gridColumnLink(base.grid, result, ["material", "plant"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/composite/component/view&seq=" + seq });
	},
	view: function (obj) {
		hash.set({ "service": "master/composite/component/view&seq=" + $(obj).attr("seq") });
	},
	modify: function (obj) {
		hash.set({ "service": "master/composite/component/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		var material = $(obj).attr("material");
		var plant_cd = $(obj).attr("plant");

		popup.create({
			title: "부자재 삭제"
			, width: 320
			, height: 190
			, type: "confirm"
			, message: "Material : " + material + " <br> Plant : " + plant_cd + "<br> 부자재를 삭제하시겠습니까?"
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
			, material: $(obj).attr("material")
			, plant_cd: $(obj).attr("plant_cd")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/compositeMaterial/delete",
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