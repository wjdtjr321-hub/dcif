var base = {
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "부자재 생성"
			, divisionType: "tab"
			, service: "/mes/master/compositeMaterial/create"
			, beforeHandler: function (form) {
				form.append("material_type", "MTE");
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/composite/component/list" });
				}, 500);
			},
			data: [{
				name: "부자재 기본정보"
				, data:
					[[
						{
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 200
							, data: common.getPlant
							, dataType: "all"
							, must: true
						}, {
							title: "Project"
							, id: "project_code"
							, type: "select"
							, data: common.getProject
							, width: 230
							, dataType: "all"
							, must: true
						}, {
							title: "Material"
							, id: "material"
							, type: "input"
							, width: 520
							, dataType: "all"
							, must: true
						}
					], [
						{
							title: "Description"
							, id: "description"
							, type: "input"
							, width: 480
							, dataType: "all"
						}, {
							title: "Spec"
							, id: "spec"
							, type: "input"
							, width: 480
							, dataType: "all"
						}
					], [
						{
							title: "Remark"
							, id: "remark"
							, type: "textarea"
							, width: 970
							, height: 100
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);