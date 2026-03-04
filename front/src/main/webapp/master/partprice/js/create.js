var base = {
	todate: new Date(),
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "품목 단가 생성"
			, divisionType: null
			, excelUpload: true
			, service: "/mes/master/partprice/create"
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/partprice/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, excelSheetHidden: [{
					title: "생성자ID"
					, header: "생성자ID"
					, id: "id"
					, width: 200
					, must: true
					, excelValidaton: "/mes/master/user/read"
				}]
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
							, excelValidaton: "/mes/master/plant/read"
						},
						{
							title: "Part No"
							, id: "part_no"
							, type: "input"
							, width: 170
							, dataType: "all"
							, must: true
							, search: function () { base.findMaterial(base.selectMaterial) }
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
							, excelValidaton: "/mes/master/common/getUomCode"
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
							, excelValidaton: "/mes/master/project/read"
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
							, value: $.datepicker.formatDate("yy/mm/dd", base.todate)
							, must: true
						}
					]]
			}
			]
		});
	},
	findMaterial: function (handler) {
		popup.create({ title: "자재마스터 검색", width: 800, height: 700, type: "content", href: "/mes/front/master/common/findMaterial.html", handler: handler });
	},
	selectMaterial: function (data) {
		$("#part_no").val(data.material);
		$("#plant").val(data.plant);
		$("#part_nm").val(data.description);
		$("#project_code").val(data.project_code);
	},
}
$(document).ready(base.init);