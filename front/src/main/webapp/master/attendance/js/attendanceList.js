var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "work_date",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "DESC",
	sort2: (hash.get("sort2")) ? hash.get("sort2") : "ws_time",
	sortType2: (hash.get("sortType2")) ? hash.get("sortType2") : "DESC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
			title: "관리", id: "manage",
			grid: { resizable: false, width: 90 }
			}, {
			title: "일자", id: "work_date",
			grid: { resizable: false, width: 100, sortable: true },
			excel: { width: 120 },
			}, {
			title: "일자(시작)", id: "work_date_from",
			search: { type: "date" }
			}, {
			title: "일자(종료)", id: "work_date_to",
			search: { type: "date" }
			}, {
			title: "ID", id: "card_no",
			grid: { resizable: false, width: 150, sortable: true },
			excel: { width: 250 },
			search: { id: "card_no", type: "input", width: 200, paste: true }
			}, {
			title: "이름", id: "user_name",
			grid: { width: 200, align: "center", sortable: true },
			excel: { width: 300 },
			search: { type: "input", width: 200, paste: true }
			}, {
			title: "출근 시간", id: "ws_time",
			grid: { resizable: false, width: 100, sortable: true },
			excel: { width: 120 },
			}, {
			title: "퇴근 시간", id: "ow_time",
			grid: { resizable: false, width: 100, sortable: true },
			excel: { width: 120 },
			}, {
			// title: "생성일", id: "create_date",
			// grid: { resizable: false, width: 150, sortable: true },
			// excel: { width: 150 }
			// }, {
			title: "수정자", id: "update_user_name",
			grid: { resizable: false, width: 100, sortable: true },
			excel: { width: 150 }
			}
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight-200,
			afterLoad:true,
			rowHeaders: ['checkbox'],
			rowHeight:main.rowHeight,
			minRowHeight:main.rowHeight,
			scrollX: true,
			scrollY: true,
			columns:[],
			sortDefault:[base.sort,base.sortType],
			sortHandler:function(data){
				if(data[0].columnName != "sortKey"){
					hash.add({"sort":data[0].columnName,"sortType":data[0].ascending==true?"ASC":"DESC"});
				}
			},
			columnOptions: {
				frozenCount: 23,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns,"grid"));
		list.set(
			base.columns
			,{
				excel: { api: "master/attendance/secom/read", fileName: main.nowMenu.name }
				, button: [
					{ position: 0, cssClass: "middle color blue", name: "<img src=/mes/front/common/img/icon/checkbox_on_16.png> 선택 일괄 수정", handler: base.approve_confirm }
					, { position: 1, cssClass: "middle color red", name: "<img src=/mes/front/common/img/icon/checkbox_on_16.png> 선택 일괄 삭제", handler: base.remove_confirm }
				]
				, tab: {
					target: ""
					, data: [
						{
							name: "일자별"
							, on: true
							, handler: function () {
								hash.set({ "service": "master/attendance/attendanceList" });
							}
						}, {
							name: "사용자별"
							, on: false
							, handler: function () {
								hash.set({ "service": "master/attendance/userList" });
							}
						}
					]
				}
			}
		);
		let descArea = $("<div/>").appendTo($("div#mainTitleArea")).addClass("descriptionArea");
		descArea.attr("style", "right:490px");
		$("<div/>").appendTo(descArea).addClass("contentArea work");
		$("<span/>").appendTo(descArea).text("근무");
		$("<div/>").appendTo(descArea).addClass("contentArea offwork");
		$("<span/>").appendTo(descArea).text("퇴근");
		base.load();
	},
	load: function () {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
			, sort2: base.sort2
			, sortType2: base.sortType2
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/attendance/secom/read",
			data: param,
			success: function (json, status, res) {
				try{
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
		for (var i = 0; i < json.length; i++){
			data = json[i];
			result[i] = data;
			if (data.ow_time) {
				result[i]._attributes = {
					className: { row: ['offwork'] }
				}
			}
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' work_date='" + data.work_date + "' card_no='" + data.card_no + "' user_name='" + data.user_name + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		//gridColumnLink(base.grid, result, ["plant", "plant_name"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	use_info: function () {
		$.alert("사용중인 Plant는 <br>삭제할 수 없습니다.");
	},
	viewLink: function (seq) {
		hash.set({ "service": "master/attendance/view&seq=" + seq });
	},
	modify: function (obj) {
		hash.set({ "service": "master/attendance/update&seq=" + $(obj).attr("seq") });
	},
	remove_confirm: function (obj) {
		let array = Array();
		let message = "";
		let height = null;
		if (obj) {
			let work_date = $(obj).attr("work_date");
			let card_no = $(obj).attr("card_no");
			let user_name = $(obj).attr("user_name");
			var temp = {
				work_date: work_date
				, card_no: card_no
			}
			message = "일자 : " + work_date + " <br> ID : " + card_no + " <br> 이름 : " + user_name + " <br>출퇴근 기록을 삭제하시겠습니까?";
			height = 210;
			array.push(temp);
		} else {
			let list = base.grid.getCheckedRows();
			if(list.length > 0) {
				let cnt=0;
				for (let i = 0; i < list.length; i++) {
					array[cnt] = {
						work_date: list[i].work_date
						, card_no: list[i].card_no
					}
					cnt++;
				}
			}
			message = "선택한 출퇴근 기록 " + array.length + "건을 삭제하시겠습니까?";
			height = 160;
		}
		if(array.length==0) {
			$.alert("삭제할 출퇴근 기록을 선택해 주세요.");
			return;
		}
		popup.create({
			title: "출퇴근 기록 삭제"
			, width: 320
			, height: height
			, type: "confirm"
			, message: message
			, button: [{
				title: "<strong>네</strong> (삭제)"
				, kyeCode: 15
				, handler: function () {
					base.remove(array);
					popup.close();
				}
				, cssClass: "btn color red middle"
			}, {
				title: "<strong>아니오</strong> (취소)"
				, keyCode: 16
				, handler: function () {
					popup.close();
				}
				, cssClass: "btn middle"
				}
			]
		});
	},
	remove: function (array) {
		let param = {
			array: JSON.stringify(array)
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/attendance/secom/delete",
			data: param,
			success: function (json, jsonStatus, res) {
				try {
					if (!json.error) {
						$.info("정상적으로 삭제되었습니다.");
						setTimeout(function () {
							//location.reload();
							base.load();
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
	}
}
$(document).ready(base.init)
$(window).resize(function () {
	if (base.grid) {
		let windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight - 200);
	}
});