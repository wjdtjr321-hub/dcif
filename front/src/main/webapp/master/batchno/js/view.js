var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, detail: true
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/batchno/read",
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
		var listData = data.detail;
		createForm.set({
			width: 1000
			, title: "Batch No 조회"
			, makeType: "view"
			, divisionType: null
			, defaultValue: {
				seq: hash.get("seq")
			}
			, service: "/mes/master/batchno/update"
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
							title: "작업장코드"
							, id: "workcenter"
							, type: "input"
							, width: 300
						}, {
							title: "작업장명"
							, id: "name"
							, type: "input"
							, width: 660
						}
					], [
						{
							title: "Remark"
							, id: "remark"
							, type: "textarea"
							, width: 970
							, height: 100
						}
					]]
			}, {
				name: "세부정보 관리"
				, list: true
				, id: "detail"
				, listData: listData
				, bodyHeight: document.documentElement.offsetHeight - 650
				, target: "form1"
				, columns: [
					{ header: '코드', name: 'detail_code', resizable: false, width: 90, type: "input", maxLength: 10, textAlign: "center", maketype: "view" }
					, { header: '코드명', name: 'detail_name', resizable: false, type: "input", maxLength: 100, maketype: "view" }
				]
			}
			]
		});
	}
}
$(document).ready(base.init);