var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			s_order_no: hash.get("s_order_no")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/burning/read",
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
			, title: "긴급품목 조회"
			, makeType: "view"
			, divisionType: null
			, service: "/mes/master/burning/update"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/burning/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "S/O"
							, id: "order_no"
							, type: "input"
							, width: 370
						}, {
							title: "Project"
							, id: "project_nm"
							, type: "input"
							, width: 590
						}
					], [
						{
							title: "Part No"
							, id: "material"
							, type: "input"
							, width: 370
						},
						{
							title: "Part Name"
							, id: "part_nm"
							, type: "input"
							, width: 590
						}
					], [
						{
							title: "수량"
							, id: "qty"
							, type: "input"
							, width: 180
						},
						{
							title: "재공"
							, id: "rework"
							, type: "input"
							, width: 180
						},
						{
							title: "현재공"
							, id: "now_rework"
							, type: "input"
							, width: 180
						},
						{
							title: "KAI"
							, id: "kai"
							, type: "input"
							, width: 195
						},
						{
							title: "KST"
							, id: "kst"
							, type: "input"
							, width: 195
						}
					], [
						{
							title: "현공정"
							, id: "tc"
							, type: "input"
							, width: 480
						},
						{
							title: "다음공정"
							, id: "tc1"
							, type: "input"
							, width: 480
						}
					], [
						{
							title: "WorkStop"
							, id: "workstop"
							, type: "input"
							, width: 480
						},
						{
							title: "비고"
							, id: "workstop_remark"
							, type: "input"
							, width: 480
						}
					], [
						{
							title: "실사이력"
							, id: "history"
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