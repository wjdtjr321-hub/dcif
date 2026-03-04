var base = {
	pageSize: 100,
	page: (hash.get("page")) ? hash.get("page") : 1,
	status: null,
	upload: false,
	init: function () {
		base.set();
	},
	load: function (tag) {
		var status = $("input[name=status]:checked").val();
		base.selectTempData(status);
	},
	set: function () {
		base.columns = [
			{ header: 'Part No', name: 'part_no', resizable: true, align: "left", type: "text", width: 100 }
			, { header: 'Plant', name: 'plant', resizable: false, align: "center", type: "text", width: 50 }
			, { header: 'Plant No', name: 'plant_number', resizable: false, align: "center", type: "text", width: 60 }
			, { header: '적용 시작일', name: 'apl_std_dt', resizable: true, align: "center", type: "text", width: 80 }
			, { header: '적용 완료일', name: 'apl_end_dt', resizable: false, align: "center", type: "text", width: 80 }
			, { header: '금액', name: 'price', resizable: true, align: "right", type: "text", width: 70 }
			, { header: '비고', name: 'remark', resizable: true, align: "left", type: "text", width: 150 }
			, { header: '내역', name: 'err_desc', resizable: true, align: "left", type: "text" }
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: 510,
			afterLoad: true,
			rowHeight: 35,
			minRowHeight: 35,
			scrollX: true,
			scrollY: true,
			columns: [],
			columnOptions: {
				frozenCount: 0,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			},
			copyOptions: {
				customValue: function (value, rowAttrs, column) {
					return strip_tags(value);
				}
			}
		});
		base.grid.setColumns(base.columns);
		$("#pageArea").paging({
			total: 0
			, pageSize: base.pageSize
			, page: base.page
			, paging: true
		});
	},
	getUploadData: function (obj) {
		if (obj.value == "") return;
		if (obj.files.length === 0) {
			$.alert("파일을 선택해주세요.");
			return;
		}
		base.upload = false;
		$('#file_nm').val(obj.value);
		const formData = new FormData();
		formData.append("excelFile", obj.files[0]);
		$.loading.make({ ment: "데이타 확인중입니다.(잠시만 기다려 주세요.)" });
		$.ajax({
			type: "POST",
			url: "/mes/master/kstPartprice/check",
			enctype: 'multipart/form-data',
			processData: false,
			contentType: false,
			data: formData,
			timeout: 600000,
			success: function (json) {
				try {
					if (json.error) {
						$.alert(json.error);
					} else {
						base.upload = true;
						$("#listCount").html("업로드 자료 <strong style='color: #001739'>" + Comma(json.total.allcnt) + "</strong>개 중 정상: <strong style='color: #084700'>" + Comma(json.total.normalcnt) + "</strong>개 비정상: <strong style='color: #560202'>" + Comma(json.total.uncnt) + "</strong>개입니다.");
						if (json.total.normalcnt <= 0) {
							$("#btnSave").attr("disabled", true);
						} else {
							$("#btnSave").attr("disabled", false);
						}
						base.load();
					}
				} catch (e) {
					console.log(e);
				}
			},
			err: function (err) {
				console.log("err:", err)
			}
		}).always(function () {
			$("#excel_file").val('');
			$.loading.del();
		});
		$('#file').val("");
	},
	selectTempData: function (status) {
		if (!base.upload) {
			return;
		}
		if (base.status != status) {
			base.status = status;
			var page = (hash.get("page")) ? hash.get("page") : 1;
			if (base.page != 1) {
				hash.add({ 'page': 1 })
				return;
			}
		} else {
			base.page = (hash.get("page")) ? hash.get("page") : 1;
		}
		var param = {
			status: status
			, page: base.page
			, pageSize: base.pageSize
			, paging: true
		};
		base.grid.clear();
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/kstPartprice/kstTempPriceRead",
			data: param,
			success: function (json, status, res) {
				try {
					base.grid.resetData(base.makeData(json.data));
					$("#pageArea").paging({
						total: json.total.allcnt
						, pageSize: base.pageSize
						, page: base.page
					});
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	makeData: function (json) {
		var data = null;
		var result = [];
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			if (result[i].err_desc) {
				result[i]._attributes = {
					className: { row: ['abnormal'] }
				}
			}
		}
		return result;
	},
	removeRow: function (obj) {
		var rowKey = $(obj).parents('td').attr("data-row-key");
		base.grid.removeRow(rowKey);
	},
	save_confirm: function () {
		if (!base.upload) {
			$.alert("해당 자료를 업로드 하세요.");
			return;
		}
		parent.popup.create({
			title: "단가 업로드"
			, width: 350
			, height: 170
			, type: "confirm"
			, message: "해당 자료를 저장하시겠습니까?<br/>(정상 데이터만 저장됩니다.)"
			, button: [{
				title: "<strong>확인</strong> (업로드)"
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
		var param = {};
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/kstPartprice/upload",
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						parent.$.alert(json.error);
					} else {
						parent.$.info("자료 등록이 완료 되었습니다.");
						parent.popup.close();
					}
				} catch (e) {
					console.log(e);
				} finally {
					base.grid.dispatch('setLoadingState', 'DONE');
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	}
}
$(document).ready(base.init);
$(window).on('hashchange', function () { base.load('H'); });