var base = {
	init: function () {
		$.loading.make({ target: $("#form1"), ment: "데이터를 불러오는 중입니다." });
		createForm.list.create({
			name: "자재 목록"
			, list: true
			, id: "project"
			, bodyHeight: 300
			, autoScroll: false
			, target: "form1"
			, columns: [
				{ header: 'Material', name: 'material', resizable: false, align: "center", type: "text" }
				, { header: 'Plant', name: 'plant', resizable: false, align: "center", type: "text", width: 100 }
				, { header: '자재구분', name: 'material_type_name', resizable: false, align: "center", type: "text", width: 110 }
				, { header: 'Project', name: 'project_code', resizable: false, type: "select", width: 110 }
			]
		});
		setTimeout(base.load, 100);
	},
	load: function () {
		$(".divisionTitle").html("자재 목록 (" + parent.base.grid.getCheckedRows().length + ")");
		$.loading.del();
		let list = parent.base.grid.getCheckedRows();
		if (list.length > 0) {
			for (let i = 0; i < list.length; i++) {
				if (list[i].material.includes('span')) {
					list[i].material = $.parseHTML(list[i].material)[0].innerText;
				}
				let temp = {
					material: list[i].material
					, plant: list[i].plant
					, material_type_name: list[i].material_type_name
					, seq: list[i].seq
				}
				createForm.list.addRow(temp, "form1");
			}
		}
		common.getProject($("#project_code"));
		let target = $("#form1 .tui-grid-rside-area tr.tui-grid-row");
		for (let i = 0; i < target.length; i++){
			let tr = target.eq(i);
			common.getProject(tr.find("td[data-column-name=project_code] select"), { value: list[i].project_code });
		}
	},
	save_confirm: function () {
		var array = Array();
		var list = parent.base.grid.getCheckedRows();
		let target = $("#form1 .tui-grid-rside-area tr.tui-grid-row");
		if (list.length > 0) {
			for (var i = 0; i < list.length; i++) {
				let tr = target.eq(i);
				var project_code = tr.find("td[data-column-name=project_code] select");
				if (project_code.val() == "") {
					$.alert("Project를 입력해 주세요.");
					project_code.focus();
					return false;
				}
				if (list[i].material.includes('span')) {
					list[i].material = $.parseHTML(list[i].material)[0].innerText;
				}
				let temp = {
					project_code: tr.find("td[data-column-name=project_code] select").val()
					, material: list[i].material
					, plant: list[i].plant
					, seq: list[i].seq
				}
				array.push(temp);
			}
		}

		parent.popup.create({
			title: "일괄 Project 적용"
			, width: 240
			, height: 160
			, type: "confirm"
			, message: "일괄 Project 적용하시겠습니까?"
			, button: [{
				title: "<strong>네</strong> (적용)"
				, keyCode: 13
				, handler: function () {
					base.save(array);
					parent.popup.close();
				}
				, cssClass: "btn color blue middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 27
				, handler: function () {
					parent.popup.close();
				}
				, cssClass: "btn middle"
				}
			]
		});
	},
	save: function (array) {
		var param = {
			array: JSON.stringify(array)
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/material/updateList",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
					} else {
						parent.$.info("처리 되었습니다.");
					}
				} catch (e) {
					console.log(e);
				} finally {
					parent.base.load();
					parent.popup.close();
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	projectChange: function (obj) {
		let project_code = $("#project_code").val();
		let target = $("#form1 .tui-grid-rside-area tr.tui-grid-row");
		for (let i = 0; i < target.length; i++){
			let tr = target.eq(i);
			let r_project_code = tr.find("td[data-column-name=project_code] select");
			let exists = false;
			tr.find("td[data-column-name=project_code] option").each(function () {
				if (this.value == project_code) {
					exists = true;
					return false;
				}
			});
			if (r_project_code.val() == null || r_project_code.val() == "" || exists) {
				r_project_code.val(project_code);
			}
		}
	}
}
$(document).ready(base.init);