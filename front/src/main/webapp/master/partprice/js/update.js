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
			url: "/mes/master/partprice/read",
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
			, title: "품목 단가 수정"
			, createBtnName: "수정하기"
			, divisionType: null
			, service: "/mes/master/partprice/update"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					location.reload();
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
							, dataType: "all"
							, must: true
							, disable: true
						},
						{
							title: "Part No"
							, id: "part_no"
							, type: "input"
							, width: 170
							, dataType: "all"
							, must: true
							, disable: true
						},
						{
							title: "Part Name"
							, id: "part_nm"
							, type: "input"
							, width: 300
							, dataType: "all"
						},
						{
							title: "공장구분"
							, id: "plant_division"
							, type: "select"
							, width: 170
							, data: common.getPlantDivision
							, dataType: "all"
						},
						{
							title: "수량"
							, id: "qty"
							, type: "input"
							, width: 120
							, point: 3
							, dataType: "decimal"
						}
					], [
						{
							title: "단위"
							, id: "uom"
							, type: "select"
							, width: 150
							, data: common.getUomCode
							, dataType: "all"
						},
						{
							title: "단가"
							, id: "price"
							, type: "input"
							, width: 210
							, point: 3
							, dataType: "decimal"
							, must: true
						},
						{
							title: "Project"
							, id: "project_code"
							, type: "select"
							, width: 200
							, data: common.getProject
							, dataParam: { "sort": "project_name", "sortType": "ASC" }
							, dataType: "all"
							, must: true
						},
						{
							title: "계약공수"
							, id: "cntrct_wkload"
							, type: "input"
							, width: 200
							, point: 3
							, dataType: "decimal"
						},
						{
							title: "적용일"
							, id: "apply_date"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
							, must: true
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);