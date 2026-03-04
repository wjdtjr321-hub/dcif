var base = {
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "긴급품목 생성"
			, divisionType: null
			, service: "/mes/master/burning/create"
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/burning/list" });
				}, 500);
			},
			data: [{
				name: "긴급품목"
				, data:
					[[
						{
							title: "S/O"
							, id: "order_no"
							, type: "input"
							, width: 370
							, maxLength: 50
							, must: true
						},
						{
							title: "KAI"
							, id: "kai"
							, type: "input"
							, width: 290
							, maxLength: 50
						},
						{
							title: "KST"
							, id: "kst"
							, type: "input"
							, width: 290
							, maxLength: 50
						}
					], [
						{
							title: "실사이력"
							, id: "history"
							, type: "input"
							, width: 970
							, maxLength: 100
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);