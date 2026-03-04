var base = {
	data: null,
	max_login_attempts: null,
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
						, maxLength: 50
						, must: true
					},
					{
						title: "이름(First Name)"
						, id: "first_nm"
						, type: "input"
						, width: 175
						, maxLength: 50
					},
					{
						title: "성(Last Name)"
						, id: "last_nm"
						, type: "input"
						, width: 170
						, maxLength: 50
					},
					{
						title: "부서"
						, id: "department"
						, type: "input"
						, width: 220
						, maxLength: 50
						, must: true
					},
					{
						title: "직급"
						, id: "position"
						, type: "input"
						, width: 125
						, maxLength: 50
						, must: true
					}
				], [
					{
						title: "ID"
						, id: "id"
						, type: "input"
						, width: 240
						, must: true
						, disable: true
					},
					{
						title: "비밀번호"
						, id: "password"
						, type: "input"
						, password: true
						, width: 355
						, maxLength: 200
						, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
						// , must: true
					},
					{
						title: "비밀번호 확인"
						, id: "password_check"
						, type: "input"
						, password: true
						, width: 355
						, maxLength: 200
						, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
						// , must: true
					}
				], [
					{
						title: "Tel"
						, id: "tel"
						, type: "input"
						, width: 170
						, maxLength: 50
					},
					{
						title: "Mobile"
						, id: "mobile"
						, type: "input"
						, width: 170
						, maxLength: 100
						, must: true
					},
					{
						title: "Email"
						, id: "email"
						, type: "input"
						, width: 245
						, maxLength: 100
						, must: true
					},
					{
						title: "입사일"
						, id: "hire_dt"
						, type: "date"
						, dataType: "date"
						, format: "yy/mm/dd"
					},
					{
						title: "권한"
						, id: "auth_type"
						, type: "select"
						, width: 100
						, data: common.getCommonCode
						, dataParam: { "type": "user_auth" }
						, dataType: "all"
						, help: "관리자만 설정할 수 있습니다."
						, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
					}
				]]
		}
		];
		if (sessionStorage.getItem("company") == "L53830" || sessionStorage.getItem("company") == "L33090" || sessionStorage.getItem("company") == "L07880") {
			columnData = [{
				name: "기본정보"
				, data:
					[[
						{
							title: "성명"
							, id: "name"
							, type: "input"
							, width: 240
							, maxLength: 50
							, must: true
						},
						{
							title: "이름(First Name)"
							, id: "first_nm"
							, type: "input"
							, width: 120
							, maxLength: 50
						},
						{
							title: "성(Last Name)"
							, id: "last_nm"
							, type: "input"
							, width: 120
							, maxLength: 50
						},
						{
							title: "부서코드"
							, id: "depart_cd"
							, type: "select"
							, data: common.getDepartCd
							, disable: true
							, width: 95
							, maxLength: 50
							, must: true
						},
						{
							title: "부서명"
							, id: "department"
							, type: "select"
							, data: common.getDepartNm
							, width: 245
							, maxLength: 50
							, must: true
						},
						{
							title: "직급"
							, id: "position"
							, type: "input"
							, width: 100
							, maxLength: 50
							, must: true
						}
					], [
						{
							title: "ID"
							, id: "id"
							, type: "input"
							, width: 240
							, must: true
							, disable: true
						},
						{
							title: "비밀번호"
							, id: "password"
							, type: "input"
							, password: true
							, width: 355
							, maxLength: 200
							, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
							// , must: true
						},
						{
							title: "비밀번호 확인"
							, id: "password_check"
							, type: "input"
							, password: true
							, width: 355
							, maxLength: 200
							, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
							// , must: true
						}
					], [
						{
							title: "Tel"
							, id: "tel"
							, type: "input"
							, width: 170
							, maxLength: 50
						},
						{
							title: "Mobile"
							, id: "mobile"
							, type: "input"
							, width: 170
							, maxLength: 100
							, must: true
						},
						{
							title: "Email"
							, id: "email"
							, type: "input"
							, width: 245
							, maxLength: 100
							, must: true
						},
						{
							title: "입사일"
							, id: "hire_dt"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
						},
						{
							title: "권한"
							, id: "auth_type"
							, type: "select"
							, width: 100
							, data: common.getCommonCode
							, dataParam: { "type": "user_auth" }
							, dataType: "all"
							, help: "관리자만 설정할 수 있습니다."
							, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
						}
					]]
			}
			];
		}
		var formData = data.data;
		base.data = formData[0];
		base.max_login_attempts = data.max_login_attempts;
		createForm.set({
			width: 1000
			, title: "사용자 수정"
			, createBtnName: "수정하기"
			, divisionType: null
			, service: "/mes/master/user/update"
			, formData: formData
			, beforeHandler: function () {
				// 비밀번호에 값이 있을 시 비밀번호를 수정하는 것이므로 체크
				// 비밀번호에 값이 없을 시 비밀번호를 수정하지 않는 것이므로 패스
				if ($("#password").val() != "") {
					let regPass = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,20}$/;
					if ($("#password").val() != $("#password_check").val()) {
						$.alert("입력한 비밀번호가 다릅니다.");
						return false;
					} else if (!regPass.test($("#password").val())) {
						$.alert("영문, 숫자, 특수기호 조합으로 8-20자리 이상 입력해주세요.");
						return false;
					}
				}
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					location.reload();
				}, 500);
			},
			data: columnData
		});
		setTimeout(base.make, 300);
	},
	make: function () {
		if (sessionStorage.getItem("user_id") == base.data.id && sessionStorage.getItem("company") == "L07880") {
			$("#password").attr("disabled", false);
			$("#password_check").attr("disabled", false);
		}
		if (base.data.fail_cnt && base.data.fail_cnt >= base.max_login_attempts) {
			$(".createTitle div.btn-group").prepend("<button class='btn xlarge color blue' onclick='base.confirm_unlock();'>계정 잠금 해제</button>");
		}
	},
	confirm_unlock: function () {
		popup.create({
			title: "계정 잠금 해제"
			, width: 310
			, height: 180
			, type: "confirm"
			, message: "사용자 : " + base.data.name + "의 계정 잠금을 해제하시겠습니까?<br>(잠금 해제 시 시스템 접속이 정상화됩니다.)"
			, button: [{
				title: "<strong>네</strong> (잠금 해제)"
				, kyeCode: 15
				, handler: function () {
					base.unlock();
					popup.close();
				}
				, cssClass: "btn color blue middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 16
				, handler: function () {
					popup.close();
				}
				, cssClass: "btn middle"
			}
			]
		});
	},
	unlock: function () {
		let param = {
			seq: base.data.seq
		};
		$.loading.make({ ment: "저장 중입니다." });
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/user/unlock",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.info(json.error);
						return;
					}
					$.info("계정 잠금이 해제되었습니다.");
					$.loading.del();
					setTimeout(function () {
						$(".createForm").remove();
						base.load();
					}, 300);
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	}
}
$(document).ready(base.init);
