var base = {
	gridData: null,
	mode: urlParam.get("mode"),
	row: urlParam.get("row"),
	init: function () {
		base.set();
		base.load();
	},
	set: function () {
		base.columns = [
			{ header: 'SMWI 코드', name: 'smwi_code', resizable: false, align: "left", type: "text", width: 200 }
			, { header: 'SMWI 명', name: 'smwi_nm', resizable: false, align: "left", type: "text" }
			, { header: 'W/C', name: 'workcenter', resizable: false, align: "center", type: "text", width: 100 }
		];
		if (base.mode == 'A') {
			var windowHeight = document.documentElement.offsetHeight;
			base.grid = new tui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: $('#grid').parent().height() - 45,
				afterLoad: true,
				rowHeight: 35,
				minRowHeight: 35,
				//rowHeaders: ['checkbox'],
				rowHeaders: [{
					type: 'rowNum',
					header: '순번'
				}],
				scrollX: true,
				scrollY: true,
				columns: [],
				columnOptions: {
					virtualScrolling: true,
					resizable: true
				},
				copyOptions: {
					customValue: function (value, rowAttrs, column) {
						return strip_tags(value);
					}
				}
			});
			base.grid.on("dblclick", function (e) {
				base.rowKey = e.rowKey;
				var selected = base.grid.getRow(base.rowKey);
				base.addSmwi(selected.smwi_code, selected.smwi_nm, selected.workcenter);
			});

			base.colAdd = [
				{ header: '관리', name: 'manage', resizable: false, type: "text", width: 125 }
				, { header: '순번', name: 'order_no', resizable: false, align: "center", type: "text", width: 40 }
				, { header: 'SMWI 코드', name: 'smwi_code', resizable: false, align: "left", type: "text", width: 200 }
				, { header: 'SMWI 명', name: 'smwi_nm', resizable: false, align: "left", type: "text" }
				, { header: 'W/C', name: 'workcenter', resizable: false, align: "center", type: "text", width: 100 }
				, { header: 'idx', name: 'idx', hidden: true }
			];

			base.grdAdd = new tui.Grid({
				el: document.getElementById('grdAdd'),
				bodyHeight: $('#grdAdd').parent().height() - 45,
				afterLoad: true,
				rowHeight: 35,
				minRowHeight: 35,
				//rowHeaders: ['rowNum'],
				scrollX: true,
				scrollY: true,
				columns: [],
				columnOptions: {
					virtualScrolling: true,
					resizable: true
				},
				copyOptions: {
					customValue: function (value, rowAttrs, column) {
						return strip_tags(value);
					}
				},
				draggable: true
			});
			base.grid.setColumns(base.columns);
			base.grdAdd.setColumns(base.colAdd);
			var list = parent.base.getRoutingList();
			var btnHtml = "<button class='btn xsmall color red manage' style='margin-right:1px;' name='X' onclick='base.removeRow(this)'>삭제</button><button class='btn xsmall color blue manage' style='margin-right:1px;' name='U' onclick='base.moveRow(this)'>업</button><button class='btn xsmall color blue manage' name='D' onclick='base.moveRow(this)'>다운</button>";
			for (var i = 0; i < list.length; i++) {
				var data = list[i];
				var rowData = { manage: btnHtml, order_no: data["order_no"], smwi_code: data["smwi_code"], smwi_nm: data["smwi_nm"], workcenter: data["workcenter"], idx: i };
				base.grdAdd.appendRow(rowData,
					{
						at: base.grdAdd.getRowCount(),
						focus: true
					});
			}
			setTimeout(function () {
				$(".manage").off("click");
				$(".manage").on("click", function () {
					base.editRow(this);
				});
			}, 100);
			base.grdAdd.on('drop', ev => {
				base.setOrderNo();
			});
			$("#topArea").resizable({
				handles: "s",
				autoHide: true,
				minHeight: 150,
				maxHeight: $(".mainForm").height() - 200,
				resize: function (event, ui) {
					let containerHeight = $(".mainForm").height();
					let upperHeight = ui.size.height - 7;
					let lowerHeight = containerHeight - upperHeight - 66;
					base.grid.setHeight(upperHeight);
					$("#bottomArea").height(lowerHeight);
					base.grdAdd.setHeight(lowerHeight);
				}
			});
			/*
			$("#grdAdd .tui-grid-body-area tbody").sortable({
				cursor: "move"
				, axis: "y"
				, revert: 100
				, forcePlaceholderSize: true
				, placeholder: 'ph'
				, start: function (event, ui) {
					$('#grdAdd').each(function (i, el) {
						$(el).removeClass('ui-sortable-hover');
					})
					$(this).parents('#grdAdd').addClass('ui-sortable-hover');
					setTimeout(function () {
						$(ui.item).addClass("sortStart");
						$(ui.item).find("td[data-column-name='manage']").css('width', '128px');
						$(ui.item).find("td[data-column-name='order_no']").css('width', '48px');
						$(ui.item).find("td[data-column-name='smwi_code']").css('width', '119px');
						$(ui.item).find("td[data-column-name='smwi_nm']").css('width', '251px');
						$(ui.item).find("td[data-column-name='workcenter']").css('width', '100px');
					}, 200);
				}
				, remove: function (event, ui) {
				}
				, out: function (event, ui) {
					// $(this).sortable('cancel');
				}
				, receive: function (event, ui) {
				}
				, stop: function (event, ui) {
					setTimeout(function () {
						$(ui.item).removeClass("sortStart");
					}, 200);
					$('#grdAdd').each(function (i, el) {
						$(el).removeClass('ui-sortable-hover');
					})
					// base.setOrderNo();
				}
			}).disableSelection();
			*/
		} else {
			base.grid = new tui.Grid({
				el: document.getElementById('grid'),
				bodyHeight: document.documentElement.offsetHeight - 180,
				afterLoad: true,
				rowHeight: 35,
				minRowHeight: 35,
				rowHeaders: [{
					type: 'rowNum',
					header: '순번'
				}],
				scrollX: true,
				scrollY: true,
				columns: [],
				columnOptions: {
					virtualScrolling: true,
					resizable: true
				},
				copyOptions: {
					customValue: function (value, rowAttrs, column) {
						return strip_tags(value);
					}
				}
			});
			base.grid.on("dblclick", function (e) {
				base.rowKey = e.rowKey;
				var selected = base.grid.getRow(base.rowKey);
				parent.base.setSmwi(selected.smwi_code, selected.smwi_nm, selected.workcenter, base.mode, base.row);
				parent.popup.close();
			});
			$("#info").show().html("<img src='/mes/front/common/img/icon/information-white2.png'/>&nbsp;&nbsp;대상 수순을 <strong style='color: teal;''>Double Click</strong> 하세요.<br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong style=''color: teal;'>SMWI 코드, SMWI 명</strong> 포함 검색은 <strong style='color: teal;'>*</strong> 을 사용하세요.");
			var style = "visibility:hidden";
			$("#addBtn").attr("style", style);
			$('#bottomArea').css('display', 'none');
			$('#topArea').css('height', 'calc(100% - 55px)');
			$('#topArea').css('border-bottom', 'none');
			base.grid.setColumns(base.columns);
		}
	},
	load: function () {

	},
	getSmwi: function (obj) {
		var smwi_code = $('#smwi_cd').val().toUpperCase();
		var param = {
			smwi_code: smwi_code,
			smwi_nm: $('#smwi_nm').val(),
			sort: "ascii(substring(SMWI_NM,1,1))::varchar||ascii(substring(SMWI_NM,2,1))::varchar",
			sortType: "ASC"
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/smwi/read",
			data: param,
			success: function (json, status, res) {
				try {
					base.gridData = base.makeData(json.data);
					base.grid.resetData(base.gridData);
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
		}
		return result;
	},
	save_confirm: function () {
		parent.popup.create({
			title: "제조수순 적용"
			, width: 265
			, height: 165
			, type: "confirm"
			, message: "제조수순을 적용하시겠습니까?<br>(* 적용 시 선택된 수순으로 대체 됩니다.)"
			, button: [{
				title: "<strong>네</strong> (적용)"
				, kyeCode: 15
				, handler: function () {
					base.addParentSmwi();
					parent.popup.close();
				}
				, cssClass: "btn color blue middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 16
				, handler: function () {
					parent.popup.close();
				}
				, cssClass: "btn middle"
			}]
		});
	},
	addParentSmwi: function () {
		parent.base.listReset();
		var data = "";
		for (var i = 0; i < base.grdAdd.getRowCount(); i++) {
			data = base.grdAdd.getRowAt(i);
			parent.base.setSmwi(data.smwi_code, data.smwi_nm, data.workcenter, base.mode, base.row);
		}
		parent.popup.close();
	},
	addSmwi: function (smwi_code, smwi_nm, workcenter) {
		var btnHtml = "<button class='btn xsmall color red manage' style='margin-right:1px;' name='X' onclick='base.removeRow(this)'>삭제</button><button class='btn xsmall color blue manage' style='margin-right:1px;' name='U' onclick='base.moveRow(this)'>업</button><button class='btn xsmall color blue manage' name='D' onclick='base.moveRow(this)'>다운</button>";
		var rowData = { manage: btnHtml, smwi_code: smwi_code, smwi_nm: smwi_nm, workcenter: workcenter };
		base.grdAdd.appendRow(rowData,
			{
				at: base.grdAdd.getRowCount(),
				focus: true
			});
		base.setOrderNo();
		base.grdAdd.refreshLayout();
	},
	searchKeypress: function (obj, e) {
		if (e.which == 13) {
			base.getSmwi(obj);
		}
	},
	removeRow: function (obj) { // 안쓰이게 됨
		var rowKey = $(obj).parents('td').attr("data-row-key");
		var index = parseInt(rowKey, 0);
		base.grdAdd.removeRow(index, {});
		base.setOrderNo();
		base.grdAdd.refreshLayout();
	},
	moveRow: function (obj) { // 안쓰이게 됨
		var name = $(obj).attr("name");
		var rowKey = $(obj).parents('td').attr("data-row-key");
		var data = base.grdAdd.getRow(parseInt(rowKey, 0));
		var idx = parseInt(data.idx, 0);
		if (name == "U") {
			if (idx <= 0) return;
			base.grdAdd.moveRow(parseInt(rowKey, 0), idx - 1);
		} else if (name == "D") {
			if (idx + 1 >= base.grdAdd.getRowCount()) return;
			base.grdAdd.moveRow(parseInt(rowKey, 0), idx + 1);
		}
		base.setOrderNo();
		base.grdAdd.refreshLayout();
	},
	editRow: function (obj) {
		var name = $(obj).attr("name");
		if (name == 'X') {
			var rowKey = $(obj).parents('td').attr("data-row-key");
			var index = parseInt(rowKey, 0);
			base.grdAdd.removeRow(index, {});
			base.setOrderNo();
		} else {
			var rowKey = $(obj).parents('td').attr("data-row-key");
			var data = base.grdAdd.getRow(parseInt(rowKey, 0));
			var idx = parseInt(data.idx, 0);
			if (name == "U") {
				if (idx <= 0) return;
				base.grdAdd.moveRow(parseInt(rowKey, 0), idx - 1);
			} else if (name == "D") {
				if (idx + 1 >= base.grdAdd.getRowCount()) return;
				base.grdAdd.moveRow(parseInt(rowKey, 0), idx + 1);
			}
			base.setOrderNo();
		}
	},
	setOrderNo: function () {
		var list = base.grdAdd.getData();
		for (var i = 0; i < list.length; i++) {
			var order_no = ((i + 1) * 10) + "";
			var data = list[i];
			base.grdAdd.setValue(data.rowKey, "order_no", order_no.padStart(3, '0'));
			base.grdAdd.setValue(data.rowKey, "idx", i);
		}
		base.grdAdd.refreshLayout();
		setTimeout(function () {
			$(".manage").off("click");
			$(".manage").on("click", function () {
				base.editRow(this);
			});
		}, 100);
	},
	smwiCreatePop: function () {
		parent.popup.create({ title: "SMWI 생성", width: 400, height: 445, type: "content", href: "/mes/front/master/production/smwiCreate.html" });
	}
}
$(document).ready(base.init);