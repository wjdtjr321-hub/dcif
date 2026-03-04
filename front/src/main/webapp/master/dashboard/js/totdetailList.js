var base = {
	gridData: null,
	init: function () {
		base.set();
		base.load();
		base.excel();
	},
	set: function () {
		base.columns = [
			{ header: 'FAI', name: 'first_article_type', resizable: false, align: "center", type: "text", width: 60, sortable: true }
			, { header: '긴급', name: 'burning_yn', resizable: false, align: "center", type: "text", width: 60, sortable: true }
			, { header: 'Plant', name: 'plant', resizable: false, align: "left", type: "text", width: 60, sortable: true }
			, { header: 'Project', name: 'project_code', resizable: false, align: "left", type: "text", width: 100, sortable: true }
			, { header: 'Project Desc', name: 'project_name', resizable: false, align: "left", type: "text", width: 200, sortable: true }
			, { header: 'S/O', name: 'order_number', resizable: false, align: "center", type: "text", width: 80, sortable: true }
			, { header: '원 오더 No', name: 'org_order_number', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: 'Part No', name: 'material', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'Part 명', name: 'description', resizable: false, align: "left", type: "text", width: 200, sortable: true }
			, { header: '진행상태', name: 'status_nm', resizable: false, align: "left", type: "text", width: 80, sortable: true }
			, { header: '지시수량', name: 'qty', resizable: false, align: "right", type: "text", width: 70, sortable: true }
			, { header: '재공일수', name: 'delay_date', resizable: false, align: "right", type: "text", width: 70, sortable: true }
			, { header: '재공일수(현공정)', name: 'task_delay', resizable: false, align: "right", type: "text", width: 100, sortable: true }
			, { header: '재공일수(보류)', name: 'hold_delay', resizable: false, align: "right", type: "text", width: 90, sortable: true }
			, { header: '장기재공여부', name: 'delay_yn', resizable: false, align: "center", type: "text", width: 80, sortable: true }
			, { header: 'Spec', name: 'spec', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C1', name: 'task_center', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C2', name: 'task_center1', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C3', name: 'task_center2', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C Desc(1)', name: 'tc_desc1', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C Desc(2)', name: 'tc_desc2', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C Desc(3)', name: 'tc_desc3', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: 'T/C Desc(4)', name: 'tc_desc4', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: '외주반출(수순)', name: 'tc_w950', resizable: false, align: "left", type: "text", width: 120, sortable: true }
			, { header: '작업지시일자', name: 'start_date', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '세척', name: 'w210', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: 'FPI', name: 'w101', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '마스킹(케미칼)', name: 'w100', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '아노다이징', name: 'w300', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: 'CCC', name: 'w310', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '프라이머', name: 'w410', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: 'TOP', name: 'w420', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: 'Dot Marking', name: 'w700', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '검사', name: 'w800', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '검사(공정중)', name: 'w810', resizable: false, align: "left", type: "text", width: 100, sortable: true }
			, { header: '납품대기', name: 'w900', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '외주반출', name: 'w950', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '외주반입', name: 'w980', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '보류처리자', name: 'hold_user', resizable: false, align: "center", type: "text", width: 100, sortable: true }
			, { header: '보류원인', name: 'hold_header', resizable: false, align: "center", type: "text", width: 150, sortable: true }
			, { header: '보류 비고', name: 'hold_remark', resizable: false, align: "center", type: "text", width: 150, sortable: true }
			, { header: '비고', name: 'remark', resizable: false, align: "center", type: "text", width: 150, sortable: true }
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: 630,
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
			smwiCode: urlParam.get("smwiCode")
			, gubun: urlParam.get("gubun")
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
		parent.document.getElementsByClassName('excel')[0].addEventListener('click', function () { excel.download(result, { api: "master/dashboard/detailRead", fileName: "(" + urlParam.get("smwiCode").replaceAll('/', '-') + ") Detail List", search: { smwiCode: urlParam.get("smwiCode"), gubun: urlParam.get("gubun") } }); })
	}
}
$(document).ready(base.init);