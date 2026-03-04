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
			title: "Part No", id: "part_no",
			grid: { width: 200, sortable: true, resizable: false },
			excel: { width: 300 },
			search: { width: 200, type: "input", upper: true, paste: true }
		}, {
			title: "Part 명", id: "part_nm",
			grid: { minWidth: 250, sortable: true, resizable: false, align: "left" },
			excel: { width: 400 },
			search: { type: "input", width: 200 }
		}, {
			title: "Plant", id: "plant",
			grid: { width: 80, align: "center", sortable: true, resizable: false },
			excel: { width: 120 },
			search: { type: "datalist", width: 120, data: common.getPlant, datalistPaste: true }
		}, {
			title: "Plant No", id: "plant_number",
			grid: { width: 80, align: "center", sortable: true, resizable: false },
			excel: { width: 120 },
			search: { type: "input", width: 200 }
		}, {
			title: "차수", id: "part_seq",
			grid: { minWidth: 40, width: 60, sortable: true, resizable: false, align: "center" },
			excel: { width: 60 }
		}, {
			title: "단위", id: "uom",
			grid: { resizable: false, width: 80, sortable: true, resizable: false },
			excel: { width: 80 }
		}, {
			title: "단가", id: "price",
			grid: { align: "right", width: 80, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "적용 시작일", id: "apl_std_dt",
			grid: { resizable: false, width: 120, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "적용 완료일", id: "apl_end_dt",
			grid: { resizable: false, width: 120, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "생성자", id: "create_nm",
			grid: { resizable: false, width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "생성일", id: "create_date",
			grid: { resizable: false, width: 150, sortable: true, resizable: false },
			excel: { width: 150 }
		}, {
			title: "내역", id: "history_fg",
			search: { type: "input", switch: true, value: "X" }
		}, {
			title: "적용시작일(시작)", id: "search_apl_std_s_dt",
			search: { type: "date" }
		}, {
			title: "적용시작일(종료)", id: "search_apl_std_e_dt",
			search: { type: "date" }
		}, {
			title: "적용완료일(시작)", id: "search_apl_end_s_dt",
			search: { type: "date" }
		}, {
			title: "적용완료일(종료)", id: "search_apl_end_e_dt",
			search: { type: "date" }
		}
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight - 200,
			afterLoad: true,
			rowHeaders: ['checkbox'],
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
		list.set(base.columns, { excel: { api: "master/kstPartprice/read", fileName: main.nowMenu.name }, button: [{ position: 0, cssClass: "middle color blue", name: "<img src=/mes/front/common/img/icon/checkbox_on_16.png> 일괄 적용 완료일 수정", handler: base.popAplyEndDt }] });
		var loginUser = sessionStorage.getItem("user_id");
		// 단가 보안 정책에 따른 서현태팀장, 김남룡팀장,시스템 관리외 참조 불가 처리
		// 주태경 부장 추가
		// 안지호 추가
		if (loginUser == "sysman" || loginUser == "2022041101" || loginUser == "23032001" || loginUser == "22072001" || loginUser == "2019111801" || loginUser == "2021052401" || loginUser == "2021031601" || loginUser == "2024111801") {
			base.load();
		} else {
			$.alert("조회 권한이 없습니다.");
		}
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
			url: "/mes/master/kstPartprice/read",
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
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' part_no='" + data.part_no + "' part_nm='" + data.part_nm + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["part_no"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/special/partprice/view&seq=" + seq });
	},
	update: function (obj) {
		hash.set({ "service": "master/special/partprice/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		var part_nm = $(obj).attr("part_nm");
		popup.create({
			title: "품목 단가 삭제"
			, width: 380
			, height: 165
			, type: "confirm"
			, message: "품목 : " + part_nm + "<br>의 단가를 삭제하시겠습니까?"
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
			seq: $(obj).attr("seq")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/kstPartprice/delete",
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
	popAplyEndDt: function (obj) {
		var selectedList = base.grid.getCheckedRows();
		if (selectedList.length <= 0) {
			$.alert("일괄 적용 대상을 선택해 주세요.");
			return;
		}
		popup.create({ title: "일괄 적용 완료일 수정", width: 400, height: 260, type: "content", href: "/mes/front/master/special/partprice/popAplDt.html" });
	},
	setAplyEndDt: function (aplDt) {
		var selectedList = base.grid.getCheckedRows();
		if (selectedList.length > 0) {
			var array = Array();
			for (var selected of selectedList) {
				var parser = new DOMParser();
				var data = {
					apl_std_dt: selected.apl_std_dt
					, apl_end_dt: aplDt
					, price: selected.price + ""
					, plant: selected.plant
					, part_no: parser.parseFromString(selected.part_no, 'text/html').getElementsByTagName("span")[0].innerText.trim()
					, plant_number: selected.plant_number
					, seq: selected.seq
				}
				array.push(data);
			}

			var param = {
				array: JSON.stringify(array)
			};
			var errDesc = "";
			base.grid.dispatch('setLoadingState', 'LOADING');
			$.ajax({
				type: "POST",
				dataType: "json",
				url: "/mes/master/kstPartprice/savAplEndDt",
				data: param,
				async: false,
				success: function (json, status, res) {
					try {
						if (json.error) {
							errDesc = json.error;
						} else {
							errDesc = "";
							base.load();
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
		return errDesc;
	}
}
$(document).ready(base.init);
$(window).resize(function () {
	if (base.grid) {
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight - 200);
	}
});