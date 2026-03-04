var base = {
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "대형 품목 생성"
			, divisionType: null
			, service: "/mes/master/largeitem/create"
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/largeitem/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "Part No"
							, id: "part_no"
							, type: "input"
							, width: 220
							, must: true
							, maxLength: 20
							, search: function () { base.getMaterial() }
						},
						{
							title: "Part Name"
							, id: "part_nm"
							, type: "input"
							, width: 740
							, must: true
							, maxLength: 50
							, disable: true
						}
					], [
						{
							title: "비고"
							, id: "remark"
							, type: "textarea"
							, width: 970
							, height: 100
							, maxLength: 200
						}
					]]
			}
			]
		});
	},
	getMaterial: function () {
		popup.create({ title: "Part 찾기", width: 800, height: 700, type: "content", href: "/mes/front/master/production/popMaterialList.html" });
	},
	setMaterial: function (plant, material, part_nm, project_code) {
		$("#part_no").val(material);
		$("#part_nm").val(part_nm);
		createForm.list.reset("form0");
	}
}
$(document).ready(base.init);