var base = {
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "Batch No 생성"
			, divisionType: null
			, service: "/mes/master/batchno/create"
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					$.info("정상적으로 저장되었습니다.");
					hash.set({ "service": "master/batchno/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "작업장코드"
							, id: "workcenter"
							, type: "select"
							, width: 300
							, data: common.getWorkCenter
							, dataParam: { "sort": "ccr_flag", "sortType": "ASC", "sort2": "workcenter", "sortType2": "ASC" }
							, maxLength: 200
							, must: true
							, onChange: function (obj) {
								var text = this.options[this.selectedIndex].innerText;
								var arrText = text.split('-');
								if (arrText.length > 1) {
									$('#name').val(arrText[1].trim());
								} else {
									$('#name').val(this.options[this.selectedIndex].innerText);
								}
							}
						}, {
							title: "작업장명"
							, id: "name"
							, type: "input"
							, width: 660
							, maxLength: 300
							, disable: true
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
				, bodyHeight: document.documentElement.offsetHeight - 650
				, target: "form1"
				, columns: [
					{ header: '코드', name: 'detail_code', resizable: false, width: 90, type: "input", maxLength: 10, must: true, textAlign: "center", upper: true }
					, { header: '코드명', name: 'detail_name', resizable: false, type: "input", maxLength: 100, must: true }
					, { header: '삭제', name: 'manage', resizable: false, width: 60, type: "customize", html: "<button class='btn middle color red' onclick='createForm.list.remove(this);'>삭제</button>" }
				]
			}
			]
		});
		base.make();
	},
	make: function () {
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("추가");
		add.click(function () {
			createForm.list.addRow(null, "form1");
		});
	},
	workcenterkeypress: function (obj, e) {
		if (e.keyCode == 13) {
			param = {
				workcenter: obj.value
			}

			$.ajax({
				type: "POST",
				dataType: "json",
				url: "/mes/master/workcenter/read",
				data: param,
				success: function (json, status, res) {
					try {
						$('#name').val(json.data[0].name);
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
}
$(document).ready(base.init);