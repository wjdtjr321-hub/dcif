var base = {
	init: function () {
		$("#worker_id").val(parent.base.getUserId());
		base.getShiftCode();
	},
	getShiftCode: function () {
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/shift/read",
			data: {},
			success: function (json, status, res) {
				try {
					for (const x of json.data) {
						const option = $("<option>").val(x.code).text(x.name);
						$("#shift").append(option);
					}
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	save: function () {
		const param = {
			worker: $("#worker_id").val(),
			shift: $("#shift").val(),
			remark: $("#remark").val(),
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/worker/create",
			data: param,
			success: function (json, status, res) {
				console.log(json);
				try {
					parent.base.pageMove(true);
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				parent.$.info(e);
			}
		});
	},
	close: function () {
		parent.base.pageMove(false);
	}
}
$(document).ready(base.init);