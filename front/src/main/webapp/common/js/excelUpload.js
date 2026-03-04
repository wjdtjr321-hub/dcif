var base = {
	pageSize: 100,
	page: (hash.get("page")) ? hash.get("page") : 1,
	status: null,
	upload: false,
	totalCount: 0,
	columns: [],
	init: function () {
		base.set();
	},
	set: function () {
		let windowHeight = document.documentElement.offsetHeight;
		base.data = parent.createForm.data[0];
		base.excelUploadTemp = parent.createForm.option.excelUploadTemp;
		let itemList = [];
		if (!base.data.list) {
			let itemData = base.data.data;
			for (let i = 0; i < itemData.length; i++) {
				itemList.push(...itemData[i])
			}
		} else {
			itemList = base.data.columns;
		}
		let frozenCount = 0;
		for (let i = 0; i < itemList.length; i++) {
			let item = itemList[i];
			let column = {
				header: item.title ? item.title : item.header
				, name: item.id ? item.id : item.name
				, resizable: item.resizable ? item.resizable : false
				, align: item.textAlign ? item.textAlign : "center"
				, type: "text"
			}
			if (item.width) {
				if (item.width > 400) {
					column["width"] = 400;
					column["resizable"] = true;
				} else {
					column["width"] = item.width;
				}
			} else {
				column["minWidth"] = 100;
			}
			if (!item.must) {
				base.columns.push(column);
			} else {
				base.columns.splice(frozenCount++, 0, column);
			}
		}
		if (parent.createForm.data[2].id == 'routing') {
			base.columns.push({ header: '공정수', name: 'routing_count', resizable: false, align: "center", type: "text", width: 50 })
		}
		base.columns.splice(3, 0, { header: '내역', name: 'err_desc', resizable: true, align: "left", type: "text", width: 'auto', minWidth: 340 })
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight - 245,
			afterLoad: true,
			rowHeight: 'auto',
			minRowHeight: 45,
			scrollX: true,
			scrollY: true,
			columns: [],
			columnOptions: {
				frozenCount: frozenCount > 3 ? 3 : frozenCount,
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
	load: function () {
		var status = $("input[name=status]:checked").val();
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
			url: base.excelUploadTemp.readUrl,
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
					} else {
						$("#listCount").html("전체: <strong style='color: #001739'>" + Comma(json.summary.total_count) + "</strong>개,&nbsp;&nbsp;&nbsp;신규(정상): <strong style='color: #084700'>" + Comma(json.summary.new_count) + "</strong>개,&nbsp;&nbsp;&nbsp;신규(비정상): <strong style='color: #560202'>" + Comma(json.summary.new_error_count) + "</strong>개,&nbsp;&nbsp;&nbsp;기존: <strong style='color: #666666'>" + Comma(json.summary.exist_count) + "</strong>개");
						if (json.summary.new_count <= 0) {
							$("#btnSave").attr("disabled", true);
						} else {
							$("#btnSave").attr("disabled", false);
						}
						base.grid.resetData(base.makeData(json.data));
						base.totalCount = json.summary.total_count;
						if (base.status == 'N') {
							base.totalCount = json.summary.new_count;
						} else if (base.status == 'U') {
							base.totalCount = json.summary.new_error_count;
						} else if (base.status == 'E') {
							base.totalCount = json.summary.complete_count;
						}
						$("#pageArea").paging({
							total: base.totalCount
							, pageSize: base.pageSize
							, page: base.page
						});
					}
				} catch (e) {
					console.log(e);
				} finally {
					if (base.totalCount == 0) {
						base.grid.dispatch('setLoadingState', 'EMPTY');
					} else {
						base.grid.dispatch('setLoadingState', 'DONE');
					}
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	getUploadData: function (obj) {
		if (obj.value == "") return;
		if (obj.files.length === 0) {
			$.alert("파일을 선택해 주세요.");
			return;
		}
		base.upload = false;
		$('#file_nm').val(obj.value);
		const formData = new FormData();
		formData.append("excelFile", obj.files[0]);
		formData.append("header", JSON.stringify(base.columns));
		formData.append("url", base.excelUploadTemp.createUrl);
		$.loading.make({ ment: "데이터를 확인하고 있습니다." });
		$.ajax({
			type: "POST",
			url: "/mes/util/excel/readTemp",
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
	makeData: function (json) {
		var data = null;
		var result = [];
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			if (!result[i].shop_order_check) {
				result[i]._attributes = {
					className: { row: ['new'] }
				}
			}
			if (result[i].err_desc) {
				result[i]._attributes = {
					className: { row: ['new_error'] }
				}
			}
			if (!result[i].shop_order_temp_check) {
				result[i]._attributes = {
					className: { row: ['complete'] }
				}
			}
			if (result[i].sequence_operation == 'X') {
				result[i].sequence_operation = "<label class='listSwitchWrap' style='width:54px;'><span class='listSwitchLabel'>ON</span></label>";
			} else {
				result[i].sequence_operation = "<label class='listSwitchWrap' style='width:54px;'><span class='listSwitchLabel off'>OFF</span></label>";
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
			title: parent.createForm.option.title + " 엑셀 저장"
			, width: 350
			, height: 170
			, type: "confirm"
			, message: "해당 데이터를 저장하시겠습니까?<br/>(정상 데이터만 저장됩니다.)"
			, button: [{
				title: "<strong>확인</strong> (저장)"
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
		let param = {
			description: "Excel 업로드를 통한 " + parent.createForm.option.title
		};
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: base.excelUploadTemp.saveUrl,
			data: param,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
					} else {
						parent.$.info("엑셀 업로드가 완료되었습니다.");
						parent.popup.close();
					}
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				$.alert(e.responseText);
				console.log(e);
			},
			complete: function (e) {
				base.grid.dispatch('setLoadingState', 'DONE');
			}
		});
	}
}
$(document).ready(base.init);
$(window).on('hashchange', function () { base.load(); });