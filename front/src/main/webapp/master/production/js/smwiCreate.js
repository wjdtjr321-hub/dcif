var base = {
	init: function () {
		common.getPlant($("#plant"), { "sort": "plant", "sortType": "ASC" });
		common.getWorkCenter($("#workcenter"), { "sort": "ccr_flag", "sortType": "ASC", "sort2": "workcenter", "sortType2": "ASC" });
		if (parent.popup.cnt > 1) {
			base.parent = parent.$('#pop_iframe' + (parent.popup.cnt - 2)).get(0).contentWindow;
		} else {
			base.parent = parent;
		}
		if (base.parent.$("#smwi_cd").val().trim()) {
			$("#smwi_code").val(base.parent.$("#smwi_cd").val().trim());
		}
		if (base.parent.$("#smwi_nm").val().trim()) {
			$("#smwi_nm").val(base.parent.$("#smwi_nm").val().trim());
		}
	},
	save: function () {
		if ($("#plant").val().replace(/ /g, "") == "") {
			$.alert("Plant를 입력해 주세요.");
			$("#plant").focus();
			return;
		}
		if ($("#smwi_code").val().replace(/ /g, "") == "") {
			$.alert("SMWI 코드를 입력해 주세요.");
			$("#smwi_code").focus();
			return;
		}
		if ($("#smwi_nm").val().replace(/ /g, "") == "") {
			$.alert("SMWI 명을 입력해 주세요.");
			$("#smwi_nm").focus();
			return;
		}
		if ($("#workcenter").val().replace(/ /g, "") == "") {
			$.alert("작업장을 입력해 주세요.");
			$("#workcenter").focus();
			return;
		}
		var param = {
			plant: $("#plant").val()
			, smwi_code: $("#smwi_code").val().toUpperCase()
			, smwi_nm: $("#smwi_nm").val()
			, workcenter: $("#workcenter").val()
			, remark: $("#remark").val()
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/smwi/create",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
						return;
					} else {
						parent.$.info("정상적으로 저장되었습니다.");
					}
					base.parent.$('#smwi_cd').val($("#smwi_code").val().toUpperCase());
					base.parent.base.getSmwi();
					parent.popup.close();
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