var base = {
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "SMWI 생성"
			, divisionType: null
			, service: "/mes/master/smwi/create"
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
							, dataType: "all"
							, must: true
						}, {
							title: "SMWI 코드"
							, id: "smwi_code"
							, type: "input"
							, width: 200
							, must: true
							, maxLength: 20
							, upper: true
						},
						{
							title: "SMWI 명"
							, id: "smwi_nm"
							, type: "input"
							, width: 580
							, maxLength: 50
							, must: true
						}
					], [
						{
							title: "작업장"
							, id: "workcenter"
							, type: "select"
							, width: 970
							, data: common.getWorkCenter
							, maxLength: 200
							, must: true
						}
					], [
						{
							title: "비고"
							, id: "remark"
							, type: "input"
							, width: 970
							, maxLength: 200
							, must: false
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);