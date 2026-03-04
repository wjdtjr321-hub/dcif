var base = {
	pageSize: 100,
	sort: (hash.get("sort")) ? hash.get("sort") : "create_date",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "DESC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	columns: [],
	init: function () {
		base.set();
		//base.load();
		common.getPlant($("#plant"));
		$("#material").focus();
		$("#material, #description").keydown(function (e) {
			if (e.which == 13) {
				base.load();
			}
		});
	},
	set: function () {
		if (urlParam.get("gubun") == 'EXT') {
			base.columns = [{
				title: "Plant", id: "plant",
				grid: { resizable: false, width: 60, align: "center", sortable: true },
			}, {
				title: "Plant No", id: "plant_number",
				grid: { resizable: false, width: 65, align: "center", sortable: false },
			}, {
				title: "Part No", id: "material",
				grid: { resizable: true, width: 120, align: "center", sortable: true },
			}, {
				title: "Part Name", id: "description",
				grid: { resizable: true, align: "center", sortable: true },
			}, {
				title: "Project", id: "project_name",
				grid: { resizable: false, align: "center", width: 180, sortable: true },
			}, {
				title: "Rev.", id: "revision",
				grid: { resizable: false, align: "center", width: 50, sortable: false },
			}, {
				title: "공정수", id: "routing_count",
				grid: { resizable: false, align: "center", width: 50, sortable: false },
			}, {
				title: "Project", id: "project_code"
			}, {
				title: "선택", id: "manage",
				grid: { resizable: false, width: 60 }
			}];
		} else {
			base.columns = [{
				title: "Plant", id: "plant",
				grid: { resizable: false, width: 60, align: "center", sortable: true },
			}, {
				title: "Part No", id: "material",
				grid: { resizable: true, width: 120, align: "center", sortable: true },
			}, {
				title: "Part Name", id: "description",
				grid: { resizable: true, align: "center", sortable: true },
			}, {
				title: "Project", id: "project_name",
				grid: { resizable: false, align: "center", width: 180, sortable: true },
			}, {
				title: "Project", id: "project_code"
			}, {
				title: "선택", id: "manage",
				grid: { resizable: false, width: 60 }
			}];
		}
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: document.documentElement.offsetHeight - 160,
			afterLoad: true,
			rowHeight: 35,
			minRowHeight: 35,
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
				frozenCount: 0,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns, "grid"));
		list.set(base.columns);
		base.load();
		base.grid.on("dblclick", function (e) {
			base.rowKey = e.rowKey;
			var selected = base.grid.getRow(base.rowKey);
			parent.base.setMaterial(selected.plant, selected.material, selected.description, selected.project_code, selected.plant_number, selected.revision);
			parent.popup.close()
		});
	},
	load: function () {
		var material = $("#material").val().toUpperCase();
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
			, plant: $("#plant").val()
			, material: material
			, description: $("#description").val()
		};
		let url = "/mes/master/material/read";
		if (urlParam.get("gubun") == 'EXT') {
			param["active_flag"] = "X";
			param["standard_flag"] = "N";
			param["material_name"] = $("#description").val();
			delete param.description;
			url = "/mes/master/routing/kst/read";
		}
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: url,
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
		var data = null;
		var result = [];
		base.data = json;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			if (urlParam.get("gubun") == 'EXT') {
				result[i].description = result[i].material_name;
			}
			result[i].manage = "<button class='btn middle' onclick='base.select(" + i + ")'>선택</button>";
		}
		return result;
	},
	select: function (index) {
		var data = base.data[index];
		parent.base.setMaterial(data.plant, data.material, data.description, data.project_code, data.plant_number, data.revision);
		parent.popup.close();
	}
}
$(document).ready(base.init);
$(window).on('hashchange', function () { location.reload(); });