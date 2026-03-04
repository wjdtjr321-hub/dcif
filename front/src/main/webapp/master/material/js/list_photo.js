var base = {
	pageSize: (hash.get("page_size")) ? hash.get("page_size") : 25,
	sort: (hash.get("sort")) ? hash.get("sort") : "create_date",
	sortType: (hash.get("sortType")) ? hash.get("sortType") : "DESC",
	page: (hash.get("page")) ? hash.get("page") : 1,
	init: function () {
		try {
			var windowHeight = document.documentElement.offsetHeight;
			base.columns = [
				{
					title: "관리", id: "manage",
					grid: { resizable: false, width: 90 }
				},
				{
					title: "Material", id: "material", name: "material",
					grid: { width: 200, align: "center", sortable: true, fontWeight: 700 },
					excel: { width: 300 },
					search: { width: 200, type: "input", upper: true, paste: true }
				}, {
					title: "Plant", id: "plant", name: "plant",
					grid: { width: 80, sortable: true, resizable: false },
					excel: { width: 80 },
					search: { width: 100, type: "datalist", data: common.getPlant, datalistPaste: true }
				}, {
					title: "Project", id: "project_name",
					grid: { resizable: false, width: 150, sortable: true },
					excel: { width: 200 },
					search: { id: "project_code", type: "datalist", data: common.getProject, width: 200, datalistPaste: true }
				}, {
					title: "자재구분", id: "material_type",
					grid: { name: "material_type_name", resizable: true, width: 200, minWidth: 150, sortable: true },
					excel: { id: "material_type_name", width: 200 },
					search: { width: 200, type: "datalist", data: common.getCommonCode, dataParam: { "type": "material_type" }, datalistPaste: true }
				}, {
					title: "UOM", id: "uom",
					grid: { resizable: false, width: 80, sortable: true },
					excel: { width: 80 },
					search: { type: "datalist", width: 100, data: common.getUomCode, datalistPaste: true }
				}, {
					title: "Description", id: "description",
					grid: { minWidth: 100, sortable: true, resizable: true },
					excel: { width: 400 },
					search: { type: "input", width: 200 }
				}, {
					title: "Spec", id: "spec",
					grid: { resizable: true, minWidth: 100, sortable: true },
					excel: { width: 400 },
					search: { type: "input", width: 200 }
				}, {
					title: "형상정보", id: "/master/material/photo",
					grid: { resizable: false, width: 100 }
				}, {
					title: "생성자", id: "creator_name",
					grid: { resizable: false, width: 100, sortable: true },
					excel: { width: 150 },
					search: { type: "input" }
				}, {
					title: "생성일", id: "create_date",
					excel: { width: 200 },
					grid: { resizable: false, width: 120, sortable: true }
				}, {
					title: "생성일(시작)", id: "create_date_from",
					search: { type: "date" }
				}, {
					title: "생성일(종료)", id: "create_date_to",
					search: { type: "date" }
				}, {
					title: "Project 미등록", id: "project_check",
					search: { type: "input", switch: true, value: "X" }
				}, {
					title: "형상정보", id: "photo_flag",
					search: { type: "customize", html: "<select class='customize' id='photo_flag' title='형상정보' style='width:150px;'><option value=''></option><option value='O'>등록</option><option value='X'>미등록</option></select>" }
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
					frozenCount: 4,
					frozenBorderWidth: 1,
					disabled: true,
					virtualScrolling: false,
					sortable: true,
					resizable: true
				}
			});
			base.grid.setColumns(list.get(base.columns, "grid"));
			list.set(base.columns, { excel: { api: "master/material/read", fileName: main.nowMenu.name }, button: [{ position: 0, cssClass: "middle color blue", name: "<img src=/mes/front/common/img/icon/checkbox_on_16.png> 일괄 Project 적용", handler: base.project_update }] });
			base.load();
			//base.setCustomFunction(2, "master/material/view&seq=");

		} catch (e) {
			log(e);
			setTimeout(base.init, 100);
		}
	},
	load: function (page) {
		var param = {
			paging: true
			, page: base.page
			, pageSize: base.pageSize
			, sort: base.sort
			, sortType: base.sortType
			, use_check: true
			, attach: true
			, attachTargetName: "/master/material/photo"
			, latestAttachTarget: true
		};
		param = Object.assign(param, hash.array());
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/material/read",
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
	setCustomFunction: function (frozenCount, baseUri) {
		var idArr = [];
		for (i = 0; i < frozenCount; i++) {
			idArr.push(base.columns[i].grid.name);
		}
		base.grid.on('onGridUpdated', function () {
			for (var i = 0; i < base.grid.getRowCount(); i++) {
				for (var j = 0; j < frozenCount; j++) {
					if (idArr[j] == "manage") {
						continue;
					}
					base.grid.getElement(i, idArr[j]).style.cursor = "pointer";
					base.grid.getElement(i, idArr[j]).style.fontWeight = "700";
					base.grid.getElement(i, idArr[j]).style.textDecoration = "underline";
				}
			}
		});
		base.grid.on('click', ev => {
			if (idArr.includes(ev.columnName)) {
				if (ev.columnName == "manage") {
					return;
				}
				var seq = base.grid.getValue(ev.rowKey, "seq");
				if (seq != null) {
					hash.set({ "service": baseUri + seq });
				}
			}
		});
	},
	use_info: function () {
		$.alert("사용중인 자재는 <br>삭제할 수 없습니다.");
	},
	makeData: function (json) {
		var result = [];
		var data = null;
		for (var i = 0; i < json.length; i++) {
			data = json[i];
			result[i] = data;
			if (Number(data.use_count) > 0) {
				// result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' plant='" + data.plant + "' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick=base.use_info()>삭제</button></span>";
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' plant='" + data.plant + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick=base.use_info()>삭제</button></span>";
			} else {
				// result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' plant='" + data.plant + "' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='" + data.seq + "' plant='" + data.plant + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
			}
			/**
			 * 파일 미리보기 - 2023.02.10 강지호
			 */
			if (data.files.length > 0) {
				for (var j = 0; j < data.files.length; j++) {
					let files = data.files[j];
					//console.log(files);
					var attachArea = $("<div style='height:95px; display:flex; align-items:center;'><div class='photoArea' id='" + files.seq + "' filePath='" + files.file_path + files.file_server_name + "' fileName='" + files.file_original_name + "' onClick='base.imagePopup(this)'></div></div>");
					//console.log(attachArea[0]);
					result[i][files.file_target_name] = attachArea[0].outerHTML;
					if (Number(data.use_count) > 0) {
						//result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' seq='"+data.seq+"' material='"+data.material+"' plant='"+data.plant+"' onclick=base.use_info()>삭제</button></span>";	
						result[i].manage = "<span class='btn-group' style='height:95px; display:flex; align-items:center;'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick=base.use_info()>삭제</button></span>";
					} else {
						//result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' material='"+data.material+"' plant='"+data.plant+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
						result[i].manage = "<span class='btn-group' style='height:95px; display:flex; align-items:center;'><button class='btn xsmall' seq='" + data.seq + "' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' seq='" + data.seq + "' material='" + data.material + "' plant='" + data.plant + "' onclick='base.remove_confirm(this)'>삭제</button></span>";
					}
					var param = {
						filePath: files.file_path + files.file_server_name
						, fileName: files.file_original_name
					};
					$.ajax({
						url: "/mes/front/file/download",
						data: param,
						type: 'POST',
						cache: false,
						xhrFields: {
							responseType: "blob",
						}
					}).done(function (blob, status, xhr) {
						// check for a filename
						var fileName = "";
						var disposition = xhr.getResponseHeader("Content-Disposition");
						if (disposition && disposition.indexOf("attachment") !== -1) {
							var filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
							var matches = filenameRegex.exec(disposition);
							if (matches != null && matches[1]) {
								fileName = decodeURI(matches[1].replace(/['"]/g, ""));
							}
						}
						file.blobToFile(blob, fileName);
						//console.log(file.blobToFile(blob, fileName));

						let fr = new FileReader();
						$(".photoArea#" + files.seq).addClass("loadingPhoto");
						fr.onload = function () {
							$(".photoArea#" + files.seq).removeClass("loadingPhoto").css({ "background-image": "url(" + fr.result + ")" });
						}
						fr.readAsDataURL(file.blobToFile(blob, fileName));
					});
				}
			} else {
				result[i]['/master/material/photo'] = '-';
			}
		}
		gridColumnLink(base.grid, result, ["material"], "javascript:base.viewLink([[key]])", ["seq", "plant"]);
		return result;
	},
	viewLink: function (seq, plant) {
		hash.set({ "service": "master/material/view&seq=" + seq + "&plant=" + plant });
	},
	view: function (obj) {
		hash.set({ "service": "master/material/view&seq=" + $(obj).attr("seq") + "&plant=" + $(obj).attr("plant") });
	},
	modify: function (obj) {
		hash.set({ "service": "master/material/update&seq=" + $(obj).attr("seq") + "&plant=" + $(obj).attr("plant") });
	},

	remove_confirm: function (obj) {
		var material = $(obj).attr("material");
		var plant = $(obj).attr("plant");

		popup.create({
			title: "자재 삭제"
			, width: 320
			, height: 200
			, type: "confirm"
			, message: "Material : " + material + " <br> Plant : " + plant + "<br> 자재를 삭제하시겠습니까?"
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
			, material: $(obj).attr("material")
			, plant: $(obj).attr("plant")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/material/delete",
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
	imagePopup: function (obj) {
		var param = {
			filePath: $(obj).attr("filePath")
			, fileName: $(obj).attr("fileName")
		};
		console.log(param);
		$.ajax({
			url: "/mes/front/file/download",
			data: param,
			type: 'POST',
			cache: false,
			xhrFields: {
				responseType: "blob",
			}
		}).done(function (blob, status, xhr) {
			// check for a filename
			var fileName = "";
			var disposition = xhr.getResponseHeader("Content-Disposition");
			if (disposition && disposition.indexOf("attachment") !== -1) {
				var filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				var matches = filenameRegex.exec(disposition);
				if (matches != null && matches[1]) {
					fileName = decodeURI(matches[1].replace(/['"]/g, ""));
				}
			}
			base.imageBlob = file.blobToFile(blob, fileName);
			popup.create({ title: "형상정보", width: 700, height: 700, type: "content", href: "/mes/front/common/image.html" });
		});
	},
	project_update: function (obj) {
		var array = Array();
		var list = base.grid.getCheckedRows();
		if (list.length > 0) {
			for (var i = 0; i < list.length; i++) {
				array.push(list[i].material);
			}
		}
		if (array.length == 0) {
			$.alert("수정할 Material을 선택해 주세요.");
			return;
		}
		base.target = $(obj);
		popup.create({ title: "일괄 Project 적용", width: 550, height: 600, type: "content", href: "/mes/front/master/material/projectUpdate.html" });
	}
}
$(document).ready(base.init);
$(window).resize(function () {
	if (base.grid) {
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight - 200);
	}
});