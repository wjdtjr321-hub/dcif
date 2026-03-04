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
			url: "/mes/master/paint/read",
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
			, title: "페인트 스펙 수정"
			, createBtnName: "수정하기"
			, divisionType: null
			, service: "/mes/master/paint/update"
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
							title: "페인트 코드"
							, id: "paint_code"
							, type: "input"
							, width: 100
							, must: true
							, maxLength: 10
							, notKor: true
							, disable: true
						},
						{
							title: "페인트 명"
							, id: "paint_nm"
							, type: "input"
							, width: 860
							, maxLength: 200
							, must: true
						}
					], [
						{
							title: "혼합비1"
							, id: "mixing_1"
							, type: "input"
							, width: 310
							, maxLength: 20
						},
						{
							title: "혼합비2"
							, id: "mixing_2"
							, type: "input"
							, width: 310
							, maxLength: 20
						},
						{
							title: "혼합비3"
							, id: "mixing_3"
							, type: "input"
							, width: 330
							, maxLength: 20
						}
					], [
						{
							title: "Pot Life"
							, id: "pot_life"
							, type: "input"
							, width: 370
							, maxLength: 100
						},
						{
							title: "Inducation Time"
							, id: "induc_time"
							, type: "input"
							, width: 190
							, maxLength: 20
						},
						{
							title: "점도"
							, id: "visc"
							, type: "input"
							, width: 390
							, maxLength: 100
						}
					], [
						{
							title: "도장실 온도"
							, id: "coat_room_temp"
							, type: "input"
							, width: 250
							, maxLength: 20
						},
						{
							title: "상대습도"
							, id: "relat"
							, type: "input"
							, width: 250
							, maxLength: 20
						},
						{
							title: "건조 도장 두께"
							, id: "dry_coat_thkn"
							, type: "input"
							, width: 450
							, maxLength: 100
						}
					], [
						{
							title: "도장 간 지연시간"
							, id: "coat_dlay_time"
							, type: "input"
							, width: 310
							, maxLength: 50
						},
						{
							title: "경화전 지연시간"
							, id: "stiff_dlay_time"
							, type: "input"
							, width: 310
							, maxLength: 50
						},
						{
							title: "경화/오븐"
							, id: "stiff"
							, type: "input"
							, width: 330
							, maxLength: 50
						}
					], [
						{
							title: "비고"
							, id: "remark"
							, type: "input"
							, width: 970
							, maxLength: 200
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);