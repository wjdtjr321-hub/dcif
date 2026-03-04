var base = {
	grid: {},
	init: function () {
		$(".dateInput").datepicker({
			showButtonPanel: true,
			showOtherMonths: true,
			selectOtherMonths: true,
			numberOfMonths: 1,
			changeMonth: true,
			changeYear: true,
			maxDate: "-0D"
		});
		$("img.calendarIcon").click(function () {
			$("#" + $(this).attr("target")).focus();
		});
		var today = new Date();
		$("#start_date").val($.datepicker.formatDate("yy/mm/dd", new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)));
		$("#end_date").val($.datepicker.formatDate("yy/mm/dd", new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)));
		$("#start_date").attr("old_value", $("#start_date").val());
		$("#end_date").attr("old_value", $("#end_date").val());

		var group = $("<div/>").appendTo($("#mainTitleArea")).addClass("searchButtonArea");
		var reloadButton = $("<button/>").appendTo(group).addClass("btn color blue middle").html("<img src=/mes/front/common/img/icon/reload.png style='width:14px;height:14px'> 새로고침");
		reloadButton.click(function () {
			base.load();
		});

		base.set();
	},
	set: function () {
		var windowHeight = document.documentElement.offsetHeight;
		$("#static").html("");
		base.grid["static"] = new tui.Grid({
			el: document.getElementById('static'),
			bodyHeight: 65,
			afterLoad: true,
			rowHeight: 33,
			minRowHeight: 33,
			scrollX: false,
			scrollY: false,
			columns: [{ header: '입고 수량 / 평균량', name: 'stockCnt', resizable: false, width: 170 }
				, { header: '출하 수량 / 평균량', name: 'releaseCnt', resizable: false, width: 170 }
				, { header: 'Primer 수량 / 평균량', name: 'primerCnt', resizable: false, width: 170 }
				, { header: '검사 수량 / 평균량', name: 'inspectCnt', resizable: false, width: 170 }
				, { header: '평균 재공일', name: 'pgrStore', resizable: false, width: 120 }
				, { header: '평균 Lead Time(입고~출하)', name: 'leadtime', resizable: false, width: 200 }
				, { header: '평균 정체일 수', name: 'gopStore', resizable: false, width: 120 }
				, { header: 'NCR 건수', name: 'ncrCnt', resizable: false, width: 120 }
				, { header: '기술검토 대기 건수 / 일수(MR CRIB)', name: 'techCnt', resizable: false, minWidth: 200 }
				, { header: '신규초도 건수', name: 'newCnt', resizable: false, width: 120 }
			],
			header: {
				height: 30
			}
		});

		$("#targetResult").html("");
		base.targetResult = new tui.Grid({
			el: document.getElementById('targetResult'),
			bodyHeight: 160,
			afterLoad: true,
			rowHeight: 56,
			minRowHeight: 56,
			scrollX: true,
			scrollY: false,
			columns: [{ header: '구분', name: 'category', resizable: false, width: 70 }
				, { header: 'F.P.I', name: 'fpi', resizable: false, width: 130 }
				, { header: 'Chemical', name: 'chemical', resizable: false, width: 130 }
				, { header: '마스킹(Paint)', name: 'masking', resizable: false, width: 130 }
				, { header: 'Paint(Primer)', name: 'primer', resizable: false, minWidth: 130 }
				, { header: 'Paint(top)', name: 'top', resizable: false, width: 150 }
				, { header: '디마스킹', name: 'deMasking', resizable: false, width: 130 }
				, { header: '검사', name: 'inspect', resizable: false, width: 130 }
			],
			header: {
				height: 30
			}
		});
		base.load();
	},
	callPop: function (smwiCd, gubun, workcenter, status) {
		if (smwiCd == 'DEV') {
			alert("기능 개발 중입니다.");
			return;
		}
		if (smwiCd != 'TOT') {
			if (workcenter == null || workcenter == "undefinded") {
				workcenter = "";
			}
			if (status == null || status == "undefinded") {
				status = "";
			}
			if (workcenter == "ALL") {
				workcenter = "STK1,STK2-1,STK2-2,STK2-3,STK2-6,STK4-1,STK4-2,STK4-3,STK4-4,STK4-5,STK4-100,STK4-6,STK4-7,STK4-8,STK4-9,STK4-10,STK4-11,STK4-12,STK4-13,STK4-14,STK4-15,STK4-16,STK4-17,STK4-18,STK4-19,STK4-20,STK4-21,STK4-22,STK4-23,STK4-24,STK4-25,STK4-26,STK4-100,STK5-1,STK5-2,STK5-3,STK5-4,STK5-5,STK5-6,STK5-7,STK5-8";
			} else if (workcenter == "FPI") {
				workcenter = "STK1,STK2-1,STK2-2,STK2-3";
			} else if (workcenter == "G98") {
				workcenter = "STK5-2,STK5-3,STK5-4,STK5-5";
			} else if (workcenter == "G99") {
				workcenter = "STK5-6,STK5-7,STK5-8";
			}
			if (status == "N" || status == "F" || status == "K" || status == "T") {
				popup.create({ title: "상세", width: 1000, height: 600, type: "content", href: "/mes/front/master/dashboard/detailList.html?smwiCode=" + smwiCd + "&gubun=" + gubun + "&workcenter=" + workcenter + "&status=" + status, excel: true });
			} else {
				popup.create({ title: "상세", width: 800, height: 600, type: "content", href: "/mes/front/master/dashboard/detailList.html?smwiCode=" + smwiCd + "&gubun=" + gubun + "&workcenter=" + workcenter + "&status=" + status, excel: true });
			}

		} else {
			popup.create({ title: "상세", width: 1200, height: 800, type: "content", href: "/mes/front/master/dashboard/totdetailList.html?smwiCode=" + smwiCd + "&gubun=" + gubun, excel: true });
		}
	},
	callExcel: function (gubun) {
		var result = [];
		if (gubun == "STOCK") {
			result[0] = base.setExcelColumn("plant", "사업코드", 100);
			result[1] = base.setExcelColumn("project_name", "Project", 400);
			result[2] = base.setExcelColumn("order_number", "Order No", 200);
			result[3] = base.setExcelColumn("material", "품목코드", 300);
			result[4] = base.setExcelColumn("material_name", "품목명", 500);
			result[5] = base.setExcelColumn("qty", "지시 수량", 110);
			excel.download(result, { api: "master/dashboard/detailReadExcelStock", fileName: "입고 List", search: { date_from: $("#start_date").val().replace(/\//g, "-"), date_to: $("#end_date").val().replace(/\//g, "-") } });
		} else if (gubun == "RELEASE") {
			result[0] = base.setExcelColumn("plant", "사업코드", 100);
			result[1] = base.setExcelColumn("project_code", "Project", 200);
			result[2] = base.setExcelColumn("project_name", "Project Desc", 400);
			result[3] = base.setExcelColumn("order_number", "Order No", 200);
			result[4] = base.setExcelColumn("material", "품목코드", 300);
			result[5] = base.setExcelColumn("material_name", "품목명", 500);
			result[6] = base.setExcelColumn("qty", "출고 수량", 110);
			excel.download(result, { api: "master/dashboard/detailReadExcelRelease", fileName: "출고 List", search: { date_from: $("#start_date").val().replace(/\//g, "-"), date_to: $("#end_date").val().replace(/\//g, "-") } });
		} else if (gubun == "PRIMER") {
			result[0] = base.setExcelColumn("plant", "사업코드", 100);
			result[1] = base.setExcelColumn("project_code", "Project", 200);
			result[2] = base.setExcelColumn("project_name", "Project Desc", 400);
			result[3] = base.setExcelColumn("order_number", "Order No", 200);
			result[4] = base.setExcelColumn("material", "품목코드", 300);
			result[5] = base.setExcelColumn("material_name", "품목명", 500);
			result[6] = base.setExcelColumn("qty", "PRIMER 수량", 130);
			excel.download(result, { api: "master/dashboard/detailReadExcelPrimer", fileName: "Primer List", search: { date_from: $("#start_date").val().replace(/\//g, "-"), date_to: $("#end_date").val().replace(/\//g, "-") } });
		} else if (gubun == "INSPECT") {
			result[0] = base.setExcelColumn("plant", "사업코드", 100);
			result[1] = base.setExcelColumn("project_code", "Project", 200);
			result[2] = base.setExcelColumn("project_name", "Project Desc", 400);
			result[3] = base.setExcelColumn("order_number", "Order No", 200);
			result[4] = base.setExcelColumn("material", "품목코드", 300);
			result[5] = base.setExcelColumn("material_name", "품목명", 500);
			result[6] = base.setExcelColumn("qty", "검사 수량", 110);
			excel.download(result, { api: "master/dashboard/detailReadExcelInspection", fileName: "Inspection List", search: { date_from: $("#start_date").val().replace(/\//g, "-"), date_to: $("#end_date").val().replace(/\//g, "-") } });
		} else if (gubun == "NEW") {
			result[0] = base.setExcelColumn("plant", "사업코드", 100);
			result[1] = base.setExcelColumn("project_code", "Project", 200);
			result[2] = base.setExcelColumn("project_name", "Project Desc", 400);
			result[3] = base.setExcelColumn("order_number", "Order No", 200);
			result[4] = base.setExcelColumn("material", "품목코드", 300);
			result[5] = base.setExcelColumn("material_name", "품목명", 500);
			result[6] = base.setExcelColumn("qty", "신규초도 수량", 130);
			excel.download(result, { api: "master/dashboard/detailReadExcelNew", fileName: "신규초도 List", search: { date_from: $("#start_date").val().replace(/\//g, "-"), date_to: $("#end_date").val().replace(/\//g, "-") } });
		}
	},
	setExcelColumn: function (id, title, width) {
		var col = {};
		col.width = width;
		col.id = id;
		col.title = title;

		return col;
	},
	manual: function () {
		base.fileName = '/mes/front/common/pdf/manual_dashboard_kst.pdf';
		popup.create({ title: "매뉴얼", width: 1200, height: 800, type: "content", href: "/mes/front/common/pdf.html" });
	},
	load: function () {
		base.selectDashboard();
		base.selectCalc();
	},
	selectCalc: function () {
		let date_from = base.getDateFrom();
		let date_to = base.getDateTo();
		switch (common.dateCheck(date_from, date_to)) {
			case 'E01':
				$.alert('시작일이 종료일보다 클 수 없습니다.')
				$("#start_date").val($("#start_date").attr("old_value"));
				$("#end_date").val($("#end_date").attr("old_value"));
				return;
			case 'E02':
				$.alert('종료일이 현재보다 클 수 없습니다.')
				$("#start_date").val($("#start_date").attr("old_value"));
				$("#end_date").val($("#end_date").attr("old_value"));
				return;
			default:
				$("#start_date").attr("old_value", $("#start_date").val());
				$("#end_date").attr("old_value", $("#end_date").val());
				break;
		}
		base.selectTargetResult(date_from, date_to);
		base.selectStatic(date_from, date_to);
	},
	selectDashboard: function () {
		param = {};
		$.loading.del({ target: $("#dashBoard") });
		$.loading.make({ target: $("#dashBoard"), ment: "데이터를 불러오는 중입니다." });
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/dashboard/dashboardRead",
			data: param,
			async: true,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
						return;
					}
					base.setDashboard(json.data);
					base.setScrap(json.scrap);
					$.loading.del({ target: $("#dashBoard") });
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	selectStatic: function (date_from, date_to) {
		base.grid["static"].dispatch('setLoadingState', 'LOADING');
		var param = {
			date_from: date_from
			, date_to: date_to
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/dashboard/staticRead",
			data: param,
			async: true,
			success: function (json, status, res) {
				try {
					base.grid["static"].resetData(base.makeStaticData(json.static));
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	makeStaticData: function (json) {
		var result = [];
		var data = null;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			result[i].stockCnt = "<span class='excelDownload' title='엑셀다운로드' onclick='base.callExcel(\"STOCK\")'>" + data["stock_cnt"] + " / " + data["stock_avg"] + "</span>";
			result[i].releaseCnt = "<span class='excelDownload' title='엑셀다운로드' onclick='base.callExcel(\"RELEASE\")'>" + data["release_cnt"] + " / " + data["release_avg"] + "</span>";
			result[i].primerCnt = "<span class='excelDownload' title='엑셀다운로드' onclick='base.callExcel(\"PRIMER\")'>" + data["primer_cnt"] + " / " + data["primer_avg"] + "</span>";
			result[i].inspectCnt = "<span class='excelDownload' title='엑셀다운로드' onclick='base.callExcel(\"INSPECT\")'>" + data["inspect_cnt"] + " / " + data["inspect_avg"] + "</span>";
			result[i].leadtime = data["leadtime_avg"];
			result[i].pgrStore = data["pgr_store_avg"];
			result[i].gopStore = data["gop_store_avg"];
			result[i].techCnt = data["tech_order_cnt"] + " / " + data["tech_store_day"];
			result[i].ncrCnt = 0;
			result[i].newCnt = "<span class='excelDownload' title='엑셀다운로드' onclick='base.callExcel(\"NEW\")'>" + data["new_order_cnt"] + "</span>";
		}
		return result;
	},
	selectTargetResult: function (date_from, date_to) {
		base.targetResult.dispatch('setLoadingState', 'LOADING');
		var param = {
			date_from: date_from
			, date_to: date_to
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/dashboard/targetResultRead",
			data: param,
			async: true,
			success: function (json, status, res) {
				try {
					base.targetResult.resetData(base.makeTargetResultData(json.targetResult));
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	makeTargetResultData: function (json) {
		let result = [{ "category": "<span style='font-weight:bold;'>목표</span>" }, { "category": "<span style='font-weight:bold;'>실적</span>" }];
		for (var data of json) {
			var objectId = data.object_id;
			result[0][objectId] = data.target_count + "<br>(" + data.lar_itm_capa + ")";
			result[1][objectId] = data.result_count;
		}
		return result;
	},
	setDashboard: function (json) {
		data = json[0];

		// 대형품목
		$('#waitAreaD').val(data["wait_area_d"]);
		$('#waitArea').val(data["wait_area"]);
		$('#waitAreaF').val(data["wait_area_f"]);

		// F.P.I 공정
		$('#fpiRunD').val(data["fpi_run_d"]);
		$('#fpiRun').val(data["fpi_run"]);
		$('#fpiRunF').val(data["fpi_run_f"]);

		// 케미칼 공정
		$('#chemicalD').val(data["che_run_d"]);
		$('#chemical').val(data["che_run"]);
		$('#chemicalF').val(data["che_run_f"]);

		// Total
		$('#totWorkCnt').val(data["tot_work"]);
		$('#totWorkDCnt').val(data["tot_work_d"]);
		$('#totWorkFCnt').val(data["tot_work_f"]);

		// 케미칼 마스킹
		$('#CMDCnt').val(data["cm_d"]);
		$('#CMCnt').val(data["cm"]);
		$('#CMFCnt').val(data["cm_f"]);

		// 페인트 마스킹
		$('#PMDCnt').val(data["pm_d"]);
		$('#PMCnt').val(data["pm"]);
		$('#PMFCnt').val(data["pm_f"]);

		// 포장
		$('#packDCnt').val(data["pack_d"]);
		$('#packCnt').val(data["pack"]);
		$('#packFCnt').val(data["pack_f"]);

		// 최종검사
		$('#lastDCnt').val(data["last_d"]);
		$('#lastCnt').val(data["last"]);
		$('#lastFCnt').val(data["last_f"]);

		// ID
		$('#idDCnt').val(data["id_d"]);
		$('#idCnt').val(data["id"]);
		$('#idFCnt').val(data["id_f"]);

		// Dot Marking
		$('#dMarkingDCnt').val(data["d_mark_d"]);
		$('#dMarkingCnt').val(data["d_mark"]);
		$('#dMarkingFCnt').val(data["d_mark_f"]);

		// 프라이머 대기
		$('#pWaitDCnt').val(data["p_wait_d"]);
		$('#pWaitCnt').val(data["p_wait"]);
		$('#pWaitFCnt').val(data["p_wait_f"]);

		// Top 대기
		$('#tWaitDCnt').val(data["t_wait_d"]);
		$('#tWaitCnt').val(data["t_wait"]);
		$('#tWaitFCnt').val(data["t_wait_f"]);

		// Rework
		$('#reWorkDCnt').val(data["re_work_d"]);
		$('#reWorkCnt').val(data["re_work"]);
		$('#reWorkFCnt').val(data["re_work_f"]);

		// 기술검토
		$('#reviewDCnt').val(data["review_d"]);
		$('#reviewCnt').val(data["review"]);
		$('#reviewFCnt').val(data["review_f"]);

		// 품질검토
		$('#qualityDCnt').val(data["quality_d"]);
		$('#qualityCnt').val(data["quality"]);
		$('#qualityFCnt').val(data["quality_f"]);

		// 입고
		$('#totAreaCnt').val(data["tot_area"]);
		$('#totAreaDCnt').val(data["tot_area_d"]);
		$('#totAreaFCnt').val(data["tot_area_f"]);

		// E
		$('#eArea').val(data["em"]);
		$('#eAreaD').val(data["em_d"]);
		$('#eAreaF').val(data["em_f"]);

		// F1
		$('#f1Area').val(data["f1"]);
		$('#f1AreaD').val(data["f1_d"]);
		$('#f1AreaF').val(data["f1_f"]);

		// F2
		$('#f2Area').val(data["f2"]);
		$('#f2AreaD').val(data["f2_d"]);
		$('#f2AreaF').val(data["f2_f"]);

		// F3
		$('#f3Area').val(data["f3"]);
		$('#f3AreaD').val(data["f3_d"]);
		$('#f3AreaF').val(data["f3_f"]);

		// F4
		$('#f4Area').val(data["f4"]);
		$('#f4AreaD').val(data["f4_d"]);
		$('#f4AreaF').val(data["f4_f"]);

		// F.P.I
		$('#fpiArea').val(data["fpi"]);
		$('#fpiAreaD').val(data["fpi_d"]);
		$('#fpiAreaF').val(data["fpi_f"]);
		// $('#f5Area').val(data["f5"]);
		// $('#f5AreaD').val(data["f5_d"]);
		// $('#f5AreaF').val(data["f5_f"]);

		// G1
		$('#g1AreaD').val(data["g1_d"]);
		$('#g1Area').val(data["g1"]);
		$('#g1AreaF').val(data["g1_f"]);

		// G2
		$('#g2AreaD').val(data["g2_d"]);
		$('#g2Area').val(data["g2"]);
		$('#g2AreaF').val(data["g2_f"]);

		// G3
		$('#g3AreaD').val(data["g3_d"]);
		$('#g3Area').val(data["g3"]);
		$('#g3AreaF').val(data["g3_f"]);

		// G4
		$('#g4AreaD').val(data["g4_d"]);
		$('#g4Area').val(data["g4"]);
		$('#g4AreaF').val(data["g4_f"]);

		// G5
		$('#g5AreaD').val(data["g5_d"]);
		$('#g5Area').val(data["g5"]);
		$('#g5AreaF').val(data["g5_f"]);

		// G100
		$('#g100AreaF').val(data["g100_f"]);
		$('#g100AreaD').val(data["g100_d"]);
		$('#g100Area').val(data["g100"]);

		// G6
		$('#g6AreaD').val(data["g6_d"]);
		$('#g6Area').val(data["g6"]);
		$('#g6AreaF').val(data["g6_f"]);

		// G7
		$('#g7AreaD').val(data["g7_d"]);
		$('#g7Area').val(data["g7"]);
		$('#g7AreaF').val(data["g7_f"]);

		// G8
		$('#g8AreaD').val(data["g8_d"]);
		$('#g8Area').val(data["g8"]);
		$('#g8AreaF').val(data["g8_f"]);

		// G9
		$('#g9AreaD').val(data["g9_d"]);
		$('#g9Area').val(data["g9"]);
		$('#g9AreaF').val(data["g9_f"]);

		// G10
		$('#g10AreaD').val(data["g10_d"]);
		$('#g10Area').val(data["g10"]);
		$('#g10AreaF').val(data["g10_f"]);

		// G11
		$('#g11AreaD').val(data["g11_d"]);
		$('#g11Area').val(data["g11"]);
		$('#g11AreaF').val(data["g11_f"]);

		// G12
		$('#g12AreaD').val(data["g12_d"]);
		$('#g12Area').val(data["g12"]);
		$('#g12AreaF').val(data["g12_f"]);

		// G13
		$('#g13AreaD').val(data["g13_d"]);
		$('#g13Area').val(data["g13"]);
		$('#g13AreaF').val(data["g13_f"]);

		// G14
		$('#g14AreaD').val(data["g14_d"]);
		$('#g14Area').val(data["g14"]);
		$('#g14AreaF').val(data["g14_f"]);

		// G15
		$('#g15AreaD').val(data["g15_d"]);
		$('#g15Area').val(data["g15"]);
		$('#g15AreaF').val(data["g15_f"]);

		// G16
		$('#g16AreaD').val(data["g16_d"]);
		$('#g16Area').val(data["g16"]);
		$('#g16AreaF').val(data["g16_f"]);

		// G17
		$('#g17AreaD').val(data["g17_d"]);
		$('#g17Area').val(data["g17"]);
		$('#g17AreaF').val(data["g17_f"]);

		// G18
		$('#g18AreaD').val(data["g18_d"]);
		$('#g18Area').val(data["g18"]);
		$('#g18AreaF').val(data["g18_f"]);

		// G19
		$('#g19AreaD').val(data["g19_d"]);
		$('#g19Area').val(data["g19"]);
		$('#g19AreaF').val(data["g19_f"]);

		// G20
		$('#g20AreaD').val(data["g20_d"]);
		$('#g20Area').val(data["g20"]);
		$('#g20AreaF').val(data["g20_f"]);

		// G21
		$('#g21AreaD').val(data["g21_d"]);
		$('#g21Area').val(data["g21"]);
		$('#g21AreaF').val(data["g21_f"]);

		// G22
		$('#g22AreaD').val(data["g22_d"]);
		$('#g22Area').val(data["g22"]);
		$('#g22AreaF').val(data["g22_f"]);

		// G23
		$('#g23AreaD').val(data["g23_d"]);
		$('#g23Area').val(data["g23"]);
		$('#g23AreaF').val(data["g23_f"]);

		// G24
		$('#g24AreaD').val(data["g24_d"]);
		$('#g24Area').val(data["g24"]);
		$('#g24AreaF').val(data["g24_f"]);

		// G25
		$('#g25AreaD').val(data["g25_d"]);
		$('#g25Area').val(data["g25"]);
		$('#g25AreaF').val(data["g25_f"]);

		// G26
		$('#g26AreaD').val(data["g26_d"]);
		$('#g26Area').val(data["g26"]);
		$('#g26AreaF').val(data["g26_f"]);

		// G97
		$('#g97AreaD').val(data["g97_d"]);
		$('#g97Area').val(data["g97"]);
		$('#g97AreaF').val(data["g97_f"]);

		// G98
		$('#g98AreaD').val(data["g98_d"]);
		$('#g98Area').val(data["g98"]);
		$('#g98AreaF').val(data["g98_f"]);

		// G99
		$('#g99AreaD').val(data["g99_d"]);
		$('#g99Area').val(data["g99"]);
		$('#g99AreaF').val(data["g99_f"]);

		// 마스킹 대기
		$('#STK3DCnt').val(data["stk3_d"]);
		$('#STK3Cnt').val(data["stk3"]);
		$('#STK3FCnt').val(data["stk3_f"]);

		// 디마스킹
		$('#W102DCnt').val(data["w102_d"]);
		$('#W102Cnt').val(data["w102"]);
		$('#W102FCnt').val(data["w102_f"]);
	},
	setScrap: function (json) {
		data = json[0];

		// scrap
		$('#scrapDCnt').val(data["scrap_d"]);
		$('#scrapCnt').val(data["scrap"]);
		$('#scrapFCnt').val(data["scrap_f"]);
	},
	getDateFrom: function () {
		let today = new Date();
		let date_from = "";
		try {
			date_from = $("#start_date").val();
			if (date_from == undefined || date_from == "") {
				$("#start_date").val($.datepicker.formatDate("yy/mm/dd", new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)));
				date_from = common.getToday(4, null, -1);
			}
		} catch (e) {
			$("#start_date").val($.datepicker.formatDate("yy/mm/dd", new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)));
			date_from = common.getToday(4, null, -1);
		}
		return date_from;
	},
	getDateTo: function () {
		let today = new Date();
		let date_to = "";
		try {
			date_to = $("#end_date").val();
			if (date_to == undefined || date_to == "") {
				$("#end_date").val($.datepicker.formatDate("yy/mm/dd", new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)));
				date_to = common.getToday(4, null, -1);
			}
		} catch (e) {
			$("#end_date").val($.datepicker.formatDate("yy/mm/dd", new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)));
			date_to = common.getToday(4, null, -1);
		}
		return date_to;
	}
}
//$(document).ready(base.init);
/*
window.onload = function () {
	base.init();
};
*/
$(function () {
	base.init();
});