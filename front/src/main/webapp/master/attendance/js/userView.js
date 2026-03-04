var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, attendance: true
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/attendance/secom/user/read",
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
		var listData = data.attendance;
		var listColumns = [
			{ header: '일자', name: 'work_date', width: 200, resizable: false, align: "center", type: "input", textAlign: "center" }
			, { header: '출근 시간', name: 'ws_time', width: 250, resizable: false, align: "center", type: "input", textAlign: "center" }
			, { header: '퇴근 시간', name: 'ow_time', width: 250, resizable: false, align: "center", type: "input", textAlign: "center" }
			, { header: '수정자', name: 'update_user_name', resizable: false, align: "center", type: "input", textAlign: "center" }
			, { header: '관리', name: 'manage', resizable: false, width: 60, type: "customize", html: "<button class='btn middle' onclick='base.modify(this)'>수정</button>" }
		];
		createForm.set({
			width: 1000
			, title: "출퇴근 기록 조회"
			, makeType: "view"
			, divisionType: null
			, service: "/mes/master/attendance/secom/update"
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
						, width: 300
						, maxLength: 50
						, must: true
					},
					{
						title: "ID"
						, id: "id"
						, type: "input"
						, width: 250
						, must: true
					},
					{
						title: "부서"
						, id: "department"
						, type: "input"
						, width: 400
						, must: true
					}
					]]
			}, {
				name: "출퇴근 기록 목록"
				, list: true
				, id: "attendance"
				, listData: listData
				, bodyHeight: document.documentElement.offsetHeight - 435
				, target: "form1"
				, columns: listColumns
				}
			]
		});
	}
}
$(document).ready(base.init);