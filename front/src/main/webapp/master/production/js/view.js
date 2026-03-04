var base = {
	targetTr: null,
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, routing: true
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routing/kst/read",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.data.length == 0) {
						$.alert("존재하지 않는 제조수순입니다.");
						window.history.back();
						return;
					}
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
		createForm.reset();
		var formData = data.data;
		var listData = data.routing;
		createForm.set({
			width: 1100
			, title: "제조수순 조회"
			, makeType: "view"
			, divisionType: null
			, defaultValue: {
				seq: hash.get("seq")
			}
			, service: "/mes/master/routing/kst/update"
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
							title: "Part No"
							, id: "material"
							, type: "input"
							, width: 270
						}, {
							title: "Part Name"
							, id: "material_name"
							, type: "input"
							, width: 390
						}, {
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 80
							, data: common.getPlant
						}, {
							title: "Plant No"
							, id: "plant_number"
							, type: "input"
							, width: 100
						}, {
							title: "Revision"
							, id: "revision"
							, type: "input"
							, width: 100
						}, {
							title: "변경이력"
							, id: "history"
							, type: "customize"
							, html: "<button class='btn large changeHistory' onclick='base.revision()' style='padding:0px 13px;'>이력보기</button>"
							, width: 80
						}
					], [
						{
							title: "작업장 구분"
							, id: "workct_flag"
							, type: "select"
							, width: 110
							, data: common.getCommonCode
							, dataParam: { "type": "workct_flag" }
						}, {
							title: "Project"
							, id: "project_code"
							, type: "select"
							, width: 100
							, data: common.getProject
							, dataType: "all"
							, code: true
						}, {
							title: "규격"
							, id: "standard"
							, type: "input"
							, width: 200
						}, {
							title: "제조패턴"
							, id: "pattern"
							, type: "input"
							, width: 260
						}, {
							title: "시작일자"
							, id: "start_dt"
							, type: "input"
							, width: 170
						}, {
							title: "종료일자"
							, id: "end_dt"
							, type: "input"
							, width: 170
						}
					], [
						{
							title: "Remark"
							, id: "remark"
							, type: "input"
							, width: 1070
						}
					]]
			}, {
				name: "수순정보"
				, list: true
				, id: "routing"
				, listData: listData
				, bodyHeight: document.documentElement.offsetHeight - 605
				, target: "form1"
				, columns: [
					{ header: '순번', name: 'gop', width: 70, resizable: false, align: "center", type: "input" }
					, { header: 'W/C', name: 'workcenter', width: 220, resizable: false, type: "input" }
					, { header: 'SMWI 코드', name: 'smwi_code', width: 150, resizable: false, align: "left", type: "input" }
					, { header: 'SMWI 명', name: 'smwi_nm', width: 350, resizable: false, align: "left", type: "input" }
					, { header: '기타 출력 문구', name: 'extra_smwi_nm', resizable: false, type: "customize", html: "<input type='text' name='extra_smwi_nm' autocomplete='off' title='기타 출력 문구' class='grid-input' style='width:81%'><button class='btn middle' onclick='base.extraSmwiNm(this)' style='margin-left:2px;margin-top:-5px;'>조회</button>", attribute: true, attributeParam: { "extra_smwi_nm": "extra_smwi_nm", "print_bg_color": "print_bg_color" } }
				]
			}
			]
		});
		setTimeout(function () {
			base.make(data)
		}, 100);
	},
	revision: function () {
		popup.create({ title: "변경 이력", width: 950, height: 750, type: "content", href: "/mes/front/master/production/revision.html" });
	},
	extraSmwiNm: function (obj) {
		base.targetTr = $(obj).closest("tr");
		popup.create({ title: "기타 출력 문구 관리", width: 700, height: 300, type: "content", href: "/mes/front/master/production/extraSmwiNm.html?view=true" });
	},
	make: function (data) {
	}
}
$(document).ready(base.init);