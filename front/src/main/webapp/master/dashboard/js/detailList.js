var base = {
	gridData: null,
	init: function () {
		base.set();
		base.load();
		base.excel();
	},
	set: function () {
		var status = urlParam.get("status");
		if (status == "N" || status == "F" || status == "K" || status == "T") {
			base.columns = [
				{ header: '순번', name: 'rnum', resizable: false, align: "center", type: "text", width: 30, sortable: true }
				, { header: 'S/O', name: 'order_number', resizable: false, align: "center", type: "text", width: 80, sortable: true }
				, { header: 'Part No', name: 'material', resizable: false, align: "left", type: "text", width: 150, sortable: true }
				, { header: '수량', name: 'qty', resizable: false, align: "right", type: "text", sortable: true, width: 50 }
				, { header: '공정도착일자', name: 'start_date', resizable: false, align: "center", type: "text", width: 90, sortable: true }
				, { header: '장기정체', name: 'gap', resizable: false, align: "right", type: "text", width: 60, sortable: true }
				, { header: 'RQ Date', name: 'rq_date', resizable: false, align: "center", type: "text", width: 80, sortable: true }
				, { header: '구분', name: 'gubun', resizable: false, align: "center", type: "text", width: 60, sortable: true }
				, { header: 'Size', name: 'size_gubun', resizable: false, align: "center", type: "text", width: 60, sortable: true }
				, { header: '사유', name: 'remark', resizable: false, align: "left", type: "text", sortable: false, minWidth: 200 }
			];
		} else {
			base.columns = [
				{ header: '순번', name: 'rnum', resizable: false, align: "center", type: "text", width: 40, sortable: true }
				, { header: 'S/O', name: 'order_number', resizable: false, align: "center", type: "text", width: 80, sortable: true }
				, { header: 'Part No', name: 'material', resizable: false, align: "left", type: "text", sortable: true, minWidth: 150 }
				, { header: '수량', name: 'qty', resizable: false, align: "right", type: "text", sortable: true, width: 60 }
				, { header: '공정도착일자', name: 'start_date', resizable: false, align: "center", type: "text", width: 90, sortable: true }
				, { header: '장기정체', name: 'gap', resizable: false, align: "right", type: "text", width: 60, sortable: true }
				, { header: 'RQ Date', name: 'rq_date', resizable: false, align: "center", type: "text", width: 80, sortable: true }
				, { header: '구분', name: 'gubun', resizable: false, align: "center", type: "text", width: 60, sortable: true }
				, { header: 'Size', name: 'size_gubun', resizable: false, align: "center", type: "text", width: 60, sortable: true }
			];
		}

		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: 440,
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
	},
	load: function () {
		var param = {
			smwiCode: urlParam.get("smwiCode"),
			gubun: urlParam.get("gubun"),
			workcenter: urlParam.get("workcenter") ? urlParam.get("workcenter") : "",
			status: urlParam.get("status") ? urlParam.get("status") : ""
		};
		$.loading.make({ ment: "데이터를 불러오는 중입니다." });

		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/dashboard/detailRead",
			data: param,
			success: function (json, status, res) {
				try {
					base.gridData = base.makeData(json.data);
					base.grid.resetData(base.gridData);
				} catch (e) {
					console.log(e);
				} finally {
					$.loading.del();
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
	excel: function () {
		var result = [];
		var k = 0;
		for (var i = 0; i < base.columns.length; i++) {
			var data = base.columns[i];
			var col = {};
			col.width = (data.width) ? data.width : data.minWidth;
			col.id = data.name;
			col.title = data.header;
			result[k] = col;
			k++;
		}
		var workcenter = urlParam.get("workcenter") ? urlParam.get("workcenter") : "";
		var status = urlParam.get("status") ? urlParam.get("status") : "";
		parent.document.getElementsByClassName('excel')[0].addEventListener('click', function () { excel.download(result, { api: "master/dashboard/detailRead", fileName: "(" + urlParam.get("smwiCode").replaceAll('/', '-') + ") Detail List", search: { smwiCode: urlParam.get("smwiCode"), gubun: urlParam.get("gubun"), workcenter: workcenter, status: status } }); })
	}
}
$(document).ready(base.init);