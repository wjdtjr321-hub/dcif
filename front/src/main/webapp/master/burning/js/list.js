var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "create_date",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "DESC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
			title: "관리", id: "manage",
			grid: { resizable: false, width: 90 }
		}, {
			title: "S/O", id: "order_no",
			grid: { align: "center", width: 100, sortable: true },
			excel: { width: 80 },
			search: { id: "order_no", type: "input", width: 100 }
		}, {
			title: "Project", id: "project_nm",
			grid: { align: "left", width: 150, sortable: true },
			excel: { width: 150 },
			search: { id: "project_nm", type: "input", width: 150 }
		}, {
			title: "Part No", id: "material",
			grid: { align: "left", width: 180, sortable: true },
			excel: { width: 120 },
			search: { id: "material", type: "input", width: 150 }
		}, {
			title: "Part Name", id: "part_nm",
			grid: { align: "left", minWidth: 200, sortable: true },
			excel: { width: 200 }
		}, {
			title: "수량", id: "qty",
			grid: { align: "right", width: 50, sortable: true },
			excel: { width: 50 }
		}, {
			title: "재공", id: "rework",
			grid: { align: "right", width: 50, sortable: true },
			excel: { width: 50 }
		}, {
			title: "현재공", id: "now_rework",
			grid: { align: "right", width: 50, sortable: true },
			excel: { width: 50 }
		}, {
			title: "KAI", id: "kai",
			grid: { align: "left", width: 50, sortable: true },
			excel: { width: 50 }
		}, {
			title: "KST", id: "kst",
			grid: { align: "left", width: 50, sortable: true },
			excel: { width: 50 }
		}, {
			title: "현공정", id: "tc",
			grid: { align: "left", width: 150, sortable: true },
			excel: { width: 150 }
		}, {
			title: "다음공정", id: "tc1",
			grid: { align: "left", width: 150, sortable: true },
			excel: { width: 150 }
		}, {
			title: "WorkStop", id: "workstop",
			grid: { align: "left", width: 150, sortable: true },
			excel: { width: 150 }
		}, {
			title: "비고", id: "workstop_remark",
			grid: { align: "left", width: 200, sortable: true },
			excel: { width: 200 }
		}, {
			title: "실사이력", id: "history",
			grid: { align: "left", width: 200, sortable: true },
			excel: { width: 200 }
		}, {
			title: "생성자", id: "creator_name",
			grid: { resizable: false, width: 100, sortable: true },
			excel: { width: 150 },
		}, {
			title: "생성일", id: "create_date",
			grid: { resizable: false, width: 120, minWidth: 120, sortable: true },
			excel: { width: 200 }
		}
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight - 200,
			afterLoad: true,
			rowHeaders: [{
				type: 'rowNum',
				header: '순번'
			}],
			rowHeight: main.rowHeight,
			minRowHeight: main.rowHeight,
			scrollX: true,
			scrollY: true,
			columns: [],
			sortDefault: [base.sort, base.sortType],
			sortHandler: function (data) {
				if (data[0].columnName != "sortKey") {
					hash.add({ "sort": data[0].columnName, "sortType": data[0].ascending == true ? "ASC" : "DESC" });
				}
			},
			columnOptions: {
				frozenCount: 2,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns, "grid"));
		list.set(base.columns, { excel: { api: "master/burning/read", fileName: main.nowMenu.name }, button: [{ position: 0, cssClass: "middle color green", name: "<img src=/mes/front/common/img/icon/table-excel.png>양식다운로드", handler: base.formDown }, { position: 1, cssClass: "middle color green", name: "<label for='excel_file'><img src='/mes/front/common/img/icon/document-search-result.png'>Data업로드</label><input type='file' id='excel_file' accept='.xlsx' onchange='base.data_upload(this);' style='display:none;'>" }] });
		base.load();
	},
	load: function () {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/burning/read",
			data: param,
			success: function (json, status, res) {
				try {
					base.grid.resetData(base.makeData(json.data));
					$("#pageArea").paging({
						total: json.total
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
		var result = [];
		var data = null;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' s_order_no='" + data.order_no + "' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' order_no='" + data.order_no + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["order_no"], "javascript:base.viewLink([[key]])", ["order_no"]);
		return result;
	},
	viewLink: function (order_no) {
		hash.set({ "service": "master/burning/view&seq=''&s_order_no=" + order_no });
	},
	update: function (obj) {
		hash.set({ "service": "master/burning/update&seq=''&s_order_no=" + $(obj).attr("s_order_no") });
	},
	remove_confirm: function (obj) {
		var orderNo = $(obj).attr("order_no");
		popup.create({
			title: "긴급 삭제"
			, width: 320
			, height: 145
			, type: "confirm"
			, message: "S/O : " + orderNo + "을(를) 삭제하시겠습니까?"
			, button: [{
				title: "<strong>네</strong> (삭제)"
				, keyCode: 13
				, handler: function () {
					base.remove(obj);
					popup.close();
				}
				, cssClass: "btn color red middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 27
				, handler: function () {
					popup.close();
				}
				, cssClass: "btn middle"
			}
			]
		});
	},
	remove: function (obj) {
		var param = {
			order_no: $(obj).attr("order_no")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/burning/delete",
			data: param,
			success: function (json, jsonStatus, res) {
				try {
					if (!json.error) {
						$.info("삭제되었습니다.");
						setTimeout(function () {
							location.reload();
						}, 500);
					} else {
						$.alert(json.error);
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
	data_upload: function (obj) {
		popup.create({
			title: "데이타 업로드"
			, width: 350
			, height: 190
			, type: "confirm"
			, message: "엑셀자료 업로드시 기존의 자료는 모두 삭제 되며,<br> 엑셀 자료로 대체 됩니다.<br>계속 진행 하시겠습니까?"
			, button: [{
				title: "<strong>네</strong> (계속진행)"
				, keyCode: 13
				, handler: function () {
					base.upload(obj);
					popup.close();
				}
				, cssClass: "btn color red middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 27
				, handler: function () {
					popup.close();
				}
				, cssClass: "btn middle"
			}
			]
		});
	},
	upload: function (obj) {
		if (obj.files.length === 0) {
			alert("파일은 선택해주세요");
			return;
		}
		const formData = new FormData();
		formData.append("excelFile", obj.files[0]);
		//$.loading.make({ment:"생성중입니다."});
		//$.loading.make({ target: $(".mainForm"), ment: "생성중입니다." });
		base.grid.dispatch('setLoadingState', '생성중입니다.');
		$.ajax({
			type: "POST",
			url: "/mes/master/burning/data_upload",
			enctype: 'multipart/form-data',
			processData: false,
			contentType: false,
			data: formData,
			timeout: 600000,
			success: function (json) {
				try {
					if (!json.error) {
						$.info("업로드 작업이 정상적으로 완료 되었습니다.");
						base.load();
					} else {
						alert("데이타가 정상적으로 업로드 되지 않았습니다.");
						$.alert(json.error);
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
	},
	formDown: function (obj) {
		$.loading.make({ ment: "양식을 다운로드 중입니다." });
		var request = new XMLHttpRequest();
		request.open('POST', "/mes/util/excel/formDown", true);
		request.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
		var data = [{
			name: " "
			, data:
				[[
					{
						title: "S/O"
						, id: "order_no"
						, type: "input"
						, width: 200
						, maxLength: 50
						, must: true
					}
				], [
					{
						title: "KAI"
						, id: "kai"
						, type: "input"
						, width: 150
						, maxLength: 50
					},
					{
						title: "KST"
						, id: "kst"
						, type: "input"
						, width: 150
						, maxLength: 50
					}
				], [
					{
						title: "실사이력"
						, id: "history"
						, type: "input"
						, width: 400
						, maxLength: 100
					}
				]]
		}
		];
		var param = {
			formData: data
		};
		request.send(encodeURIComponent(JSON.stringify(param)));
		request.responseType = 'blob';
		request.onload = function (e) {
			if (this.status === 200) {
				var blob = this.response;
				if (blob.size == 0) {
					$.alert("다운로드 받을 데이터가 없습니다.");
				} else {
					$.info("정상적으로 양식 파일을 생성하였습니다.", { time: 2000 });
					saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "긴급품목양식.xlsx");
				}
				$.loading.del();
			}
		};
	}
}
$(document).ready(base.init);
$(window).resize(function () {
	if (base.grid) {
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight - 200);
	}
});