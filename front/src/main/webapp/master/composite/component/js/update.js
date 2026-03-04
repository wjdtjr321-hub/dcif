var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
			, attach: true
			, attachTargetSeq: hash.get("seq")
			, attachTargetName: "/master/compositeMaterial/attach,/master/compositeMaterial/photo"
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/compositeMaterial/read",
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
		var attachData = data.files;
		createForm.set({
			width: 1000
			, title: "부자재 수정"
			, createBtnName: "수정하기"
			, divisionType: "tab"
			, service: "/mes/master/compositeMaterial/update"
			, defaultValue: {
				seq: hash.get("seq")
				, attachDelete: "delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			, formData: formData
			, attachData: attachData
			, beforeHandler: function (form) {
				form.append("material_type", "MTE");
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					location.reload();
				}, 500);
			},
			data: [{
				name: "부자재 기본정보"
				, data:
					[[
						{
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 200
							, data: common.getPlant
							, dataType: "all"
							, disable: true
						}, {
							title: "Project"
							, id: "project_code"
							, type: "select"
							, data: common.getProject
							, width: 230
							, dataType: "all"
							, disable: true
						}, {
							title: "Material"
							, id: "material"
							, type: "input"
							, width: 520
							, dataType: "all"
							, disable: true
						}
					], [
						{
							title: "Description"
							, id: "description"
							, type: "input"
							, width: 480
							, dataType: "all"
						}, {
							title: "Spec"
							, id: "spec"
							, type: "input"
							, width: 480
							, dataType: "all"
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
			}
			]
		});
	}
}
$(document).ready(base.init);