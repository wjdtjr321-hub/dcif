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
			url: "/mes/master/largeitem/read",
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
			, title: "대형 품목 조회"
			, makeType: "view"
			, divisionType: null
			, service: "/mes/master/largeitem/update"
			, formData: formData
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
						},
						{
							title: "Part Name"
							, id: "part_nm"
							, type: "input"
							, width: 740
						}
					], [
						{
							title: "비고"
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