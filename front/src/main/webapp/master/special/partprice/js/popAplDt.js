var base = {
	gridData: null,
	init: function () {
		$("#target_date").datepicker({
			showButtonPanel: true,
			showOtherMonths: true,
			selectOtherMonths: true,
			numberOfMonths: 1,
			changeMonth: true,
			changeYear: true
		});
		$("img.calendarIcon").click(function () {
			$("#" + $(this).attr("target")).focus();
		});
		var today = new Date();
		$("#target_date").val($.datepicker.formatDate("yy/mm/dd", today));
	},
	set: function () {
	},
	save_confirm: function () {
		parent.popup.create({
			title: "일괄 수정 확인"
			, width: 300
			, height: 165
			, type: "confirm"
			, message: parent.base.grid.getCheckedRows().length + "개 Part의 단가 적용 완료일을<br>일괄 수정하시겠습니까?"
			, button: [{
				title: "<strong>네</strong> (수정)"
				, keyCode: 13
				, handler: function () {
					base.save();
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
	save: function () {
		var errDesc = parent.base.setAplyEndDt($("#target_date").val());
		if (errDesc == "") {
			parent.$.info("정상적으로 일괄 수정되었습니다.");
			parent.popup.close();
		} else {
			parent.$.alert(errDesc);
		}
	}
}
$(document).ready(base.init);