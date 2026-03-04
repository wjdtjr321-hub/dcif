var base = {
	target: null,
	view: urlParam.get("view"),
	init: function () {
		if (base.view == "true") {
			$("#extra_smwi_nm").prop("readonly", true);
			$("#print_bg_color").prop("disabled", true);
			$(".btn-group button.save").remove();
		}
		$.loading.make({ ment: "데이터를 불러오는 중입니다." });
		if (parent.base.targetTr) {
			var parentObj = $(parent.base.targetTr).find("input[name=extra_smwi_nm]");
			$("#extra_smwi_nm").val(parentObj.attr("extra_smwi_nm"));
			if (parentObj.attr("print_bg_color") && parentObj.attr("print_bg_color") == "X") {
				$("#print_bg_color").prop("checked", true);
			}
			base.target = parent.base.targetTr;
		} else {
			var parentObj = parent.$('#pop_iframe0').get(0).contentWindow.base.targetTr.find("input[name=extra_smwi_nm]");
			$("#extra_smwi_nm").val(parentObj.attr("extra_smwi_nm"));
			if (parentObj.attr("print_bg_color") && parentObj.attr("print_bg_color") == "X") {
				$("#print_bg_color").prop("checked", true);
			}
			base.target = parent.$('#pop_iframe0').get(0).contentWindow.base.targetTr;
		}
		$.loading.del();
		var help = $("icon.formHelp");
		for (let i = 0; i < help.length; i++) {
			$(help[i]).mouseover(function () {
				$(this).attr("data-title", $(this).attr("title")).attr("title", "");
				var toolTip = $("<div/>").appendTo($("body")).addClass("helpToolTip").html($(this).attr("data-title"));
				toolTip.css({ "left": $(this).offset().left - (toolTip.width() / 2), "top": $(this).offset().top + 16 }).delay(300).fadeIn();
			}).mouseout(function () {
				$(this).attr("title", $(this).attr("data-title")).attr("data-title", "");
				$(".helpToolTip").stop(true, true).fadeOut(function () { $(this).remove() });
			});
		}
	},
	save: function () {
		$(base.target).find("input[name=extra_smwi_nm]").val($("#extra_smwi_nm").val());
		$(base.target).find("input[name=extra_smwi_nm]").attr("extra_smwi_nm", $("#extra_smwi_nm").val());
		if ($("#print_bg_color").is(":checked")) {
			$(base.target).find("input[name=extra_smwi_nm]").attr("print_bg_color", "X");
		} else {
			$(base.target).find("input[name=extra_smwi_nm]").removeAttr("print_bg_color");
		}
		parent.popup.close();
	}
}
$(document).ready(base.init);