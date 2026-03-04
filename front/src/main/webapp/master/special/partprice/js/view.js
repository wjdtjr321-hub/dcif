var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq"),
			history_fg: 'X'
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/kstPartprice/read",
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
			, title: "품목 단가 조회"
			, makeType: "view"
			, divisionType: null
			, service: "/mes/master/kstPartprice/update"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/kstPartprice/list" });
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
							, width: 200
						},
						{
							title: "Part Name"
							, id: "part_nm"
							, type: "input"
							, width: 570
						},
						{
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 100
							, data: common.getPlant
						},
						{
							title: "차수"
							, id: "part_seq"
							, type: "input"
							, width: 70
						}
					], [
						{
							title: "Plant No"
							, id: "plant_number"
							, type: "input"
							, width: 200
						},
						{
							title: "적용 시작일"
							, id: "apl_std_dt"
							, type: "input"
							, width: 170
						},
						{
							title: "적용 완료일"
							, id: "apl_end_dt"
							, type: "input"
							, width: 170
						},
						{
							title: "단가"
							, id: "price"
							, type: "input"
							, width: 320
							, point: 3
						},
						{
							title: "단위"
							, id: "uom"
							, type: "input"
							, width: 70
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