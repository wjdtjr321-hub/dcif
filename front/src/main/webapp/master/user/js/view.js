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
			url: "/mes/master/user/read",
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
		let columnData = [{
			name: "기본정보"
			, data:
				[[
					{
						title: "성명"
						, id: "name"
						, type: "input"
						, width: 240
					},
					{
						title: "이름(First Name)"
						, id: "first_nm"
						, type: "input"
						, width: 175
					},
					{
						title: "성(Last Name)"
						, id: "last_nm"
						, type: "input"
						, width: 170
					},
					{
						title: "부서"
						, id: "department"
						, type: "input"
						, width: 220
					},
					{
						title: "직급"
						, id: "position"
						, type: "input"
						, width: 125
					}
				], [
					{
						title: "ID"
						, id: "id"
						, type: "input"
						, width: 240
					}
				], [
					{
						title: "Tel"
						, id: "tel"
						, type: "input"
						, width: 170
					},
					{
						title: "Mobile"
						, id: "mobile"
						, type: "input"
						, width: 170
					},
					{
						title: "Email"
						, id: "email"
						, type: "input"
						, width: 245
					},
					{
						title: "입사일"
						, id: "hire_dt"
						, type: "input"
						, width: 170
						, dataType: "all"
					},
					{
						title: "권한"
						, id: "auth_type"
						, type: "select"
						, width: 100
						, data: common.getCommonCode
						, dataParam: { "type": "user_auth" }
						, dataType: "all"
					}
				]]
		}
		];
		if (sessionStorage.getItem("company") == "L53830" || sessionStorage.getItem("company") == "L33090") {
			columnData = [{
				name: "기본정보"
				, data:
					[[
						{
							title: "성명"
							, id: "name"
							, type: "input"
							, width: 240
						},
						{
							title: "이름(First Name)"
							, id: "first_nm"
							, type: "input"
							, width: 120
						},
						{
							title: "성(Last Name)"
							, id: "last_nm"
							, type: "input"
							, width: 120
						},
						{
							title: "부서코드"
							, id: "depart_cd"
							, type: "input"
							, width: 95
						}, {
							title: "부서명"
							, id: "department"
							, type: "input"
							, width: 245
						},
						{
							title: "직급"
							, id: "position"
							, type: "input"
							, width: 100
						}
					], [
						{
							title: "ID"
							, id: "id"
							, type: "input"
							, width: 240
						}
					], [
						{
							title: "Tel"
							, id: "tel"
							, type: "input"
							, width: 170
						},
						{
							title: "Mobile"
							, id: "mobile"
							, type: "input"
							, width: 170
						},
						{
							title: "Email"
							, id: "email"
							, type: "input"
							, width: 245
						},
						{
							title: "입사일"
							, id: "hire_dt"
							, type: "input"
							, width: 170
							, dataType: "all"
						},
						{
							title: "권한"
							, id: "auth_type"
							, type: "select"
							, width: 100
							, data: common.getCommonCode
							, dataParam: { "type": "user_auth" }
							, dataType: "all"
						}
					]]
			}
			];
		}
		var formData = data.data;
		createForm.set({
			width: 1000
			, title: "사용자 조회"
			, makeType: "view"
			, divisionType: null
			, service: "/mes/master/user/update"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					location.reload();
				}, 500);
			},
			data: columnData
		});
	}
}
$(document).ready(base.init);