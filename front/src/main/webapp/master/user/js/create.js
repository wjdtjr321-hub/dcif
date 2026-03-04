var base = {
	init: function () {
		base.set();
	},
	set: function () {
		let columnData = [{
			name: "기본정보"
			, data: [[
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
					, maxLength: 16
					, notKor: true
				},
				{
					title: "비밀번호"
					, id: "password"
					, type: "input"
					, password: true
					, width: 355
					, maxLength: 200
					, must: true
				},
				{
					title: "비밀번호 확인"
					, id: "password_check"
					, type: "input"
					, password: true
					, width: 355
					, maxLength: 200
					, must: true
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
					, must: true
					, help: "관리자만 설정할 수 있습니다."
					, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
					, value: "user"
				}
			]]
		}
		];
		if (sessionStorage.getItem("company") == "L53830" || sessionStorage.getItem("company") == "L33090"  || sessionStorage.getItem("company") == "L07880") {
			columnData = [{
				name: "기본정보"
				, data: [[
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
						, maxLength: 16
						, notKor: true
					},
					{
						title: "비밀번호"
						, id: "password"
						, type: "input"
						, password: true
						, width: 355
						, maxLength: 200
						, must: true
					},
					{
						title: "비밀번호 확인"
						, id: "password_check"
						, type: "input"
						, password: true
						, width: 355
						, maxLength: 200
						, must: true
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
						, must: true
						, help: "관리자만 설정할 수 있습니다."
						, disable: (sessionStorage.getItem("auth_type") != 'admin') ? true : false
						, value: "user"
					}
				]]
			}
			];
		}
		createForm.set({
			width: 1000
			, title: "사용자 생성"
			, divisionType: null
			, service: "/mes/master/user/create"
			, beforeHandler: function () {
				let regPass = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,20}$/;
				if ($("#password").val() != $("#password_check").val()) {
					$.alert("입력한 비밀번호가 다릅니다.");
					return false;
				} else if (!regPass.test($("#password").val())) {
					$.alert("영문, 숫자, 특수기호 조합으로 8-20자리 이상 입력해주세요.");
					return false;
				}
				return true;
			}
			, afterHandler: function (json) {
				// 팝업에서 user 목록으로 이동하는 함수 호출
				popup.create({ title: "작업자 및 자격 관리", width: 400, height: 300, type: "content", href: "/mes/front/master/user/createWorkerPopup.html" });
				// setTimeout(function () {
				// 	hash.set({ "service": "master/user/list" });
				// }, 500);
			},
			data: columnData
		});
	},
	getUserId: function () {
		return $("#id").val();
	},
	// 팝업에서 호출(기본 생성 시 user 목록으로 이동, 작업자까지 생성 시 작업자 목록으로 이동)
	pageMove: function (createWorker) {
		popup.close();
		if (createWorker) {
			$.info("작업자 생성이 완료되었습니다.");
			setTimeout(function () {
				hash.set({ "service": "master/worker/list" });
			}, 500);
		} else {
			setTimeout(function () {
				hash.set({ "service": "master/user/list" });
			}, 500);
		}
	}
}
$(document).ready(base.init);
