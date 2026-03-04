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
			url: "/mes/master/user/read/snk",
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
			, title: "사용자 조회"
			, makeType: "view"
			, divisionType: null
			, service: null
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
							title: "성명"
							, id: "name"
							, type: "input"
							, width: 280
							, maxLength: 50
							, must: true
						},
						{
							title: "이름(First Name)"
							, id: "first_nm"
							, type: "input"
							, width: 280
							, maxLength: 50
						},
						{
							title: "성(Last Name)"
							, id: "last_nm"
							, type: "input"
							, width: 280
							, maxLength: 50
						}
					], [
						{
							title: "ID"
							, id: "id"
							, type: "input"
							, width: 180
							, must: true
						}
					], [
						{
							title: "부서코드"
							, id: "depart_cd"
							, type: "input"
							, width: 150
							, must: true
						}, {
							title: "부서명"
							, id: "department"
							, type: "input"
							, width: 400
							, must: true
						},
						{
							title: "직급"
							, id: "position"
							, type: "input"
							, width: 400
							, must: true
						}
					], [
						{
							title: "Tel"
							, id: "tel"
							, type: "input"
							, width: 220
							, must: true
						},
						{
							title: "Mobile"
							, id: "mobile"
							, type: "input"
							, width: 220
							, must: true
						},
						{
							title: "Email"
							, id: "email"
							, type: "input"
							, width: 510
							, must: true
						}
					], [
						{
							title: "입사일"
							, id: "hire_dt"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
						}
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);