var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/smwi/read",
			data: param,
			success: function (json, status, res) {
				try {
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
		var formData = data.data;
		createForm.set({
			width: 1000
			, title: "SMWI 조회"
			, makeType: "view"
			, divisionType: null
			, service: "/mes/master/smwi/update"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/smwi/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 170
							, data: common.getPlant
						}, {
							title: "SMWI 코드"
							, id: "smwi_code"
							, type: "input"
							, width: 200
						},
						{
							title: "SMWI 명"
							, id: "smwi_nm"
							, type: "input"
							, width: 580
						}
					], [
						{
							title: "작업장"
							, id: "workcenter_nm"
							, type: "input"
							, width: 970
						}
					], [
						{
							title: "비고"
							, id: "remark"
							, type: "input"
							, width: 970
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);