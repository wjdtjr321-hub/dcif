var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "material",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "ASC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		common.getPlant($("#plant"));

		base.set();
		$("#material, #material_name, #plant_number").keydown(function (e) {
			if (e.which == 13) {
				base.load();
			}
		});
	},
	set: function () {
		createForm.list.create({
			name: "제조수순 목록"
			, list: true
			, id: "routing"
			, bodyHeight: 360
			, autoScroll: false
			, target: "form1"
			, columns: [
				{ header: 'Part No', name: 'material', resizable: false, align: "center", type: "text" }
				, { header: 'Plant', name: 'plant', resizable: false, align: "center", type: "text", width: 80 }
				, { header: 'Plant No', name: 'plant_number', resizable: false, align: "center", type: "text", width: 100 }
				, { header: '공정수', name: 'routing_count', resizable: false, align: "center", type: "text", width: 120 }
				, { header: '선택', name: 'select', resizable: false, width: 70 }
			]
		});
	},
	load: function () {
		var param = {
			sort: base.sort
			, sortType: base.sortType
			, active_flag: "X"
			, standard_flag: "N"
			, material: $("#material").val()
			, plant: $("#plant").val()
			, plant_number: $("#plant_number").val()
			, material_name: $("#material_name").val()
		};
		param = Object.assign(param, hash.array());
		base.grid["routing"].dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/kst/read",
			data: param,
			success: function (json, status, res) {
				try {
					base.grid["routing"].resetData(base.makeData(json.data));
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

			result[i].select = "<button class='btn middle color green' onclick=\"parent.base.getRouting('" + data.seq + "'); parent.popup.close();\">선택</button>";
		}
		return result;
	},
}
$(document).ready(base.init);