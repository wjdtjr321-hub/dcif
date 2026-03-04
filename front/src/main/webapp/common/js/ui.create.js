var createForm = {
	data: null,
	formData: null,
	attachData: null,
	option: null,
	listColumns: null,
	_this: this,
	set: function (option) {
		option = (option) ? option : {};
		this.data = option.data;
		this.formData = option.formData;
		this.attachData = option.attachData;
		if (option.formData) {
			$.loading.make({ target: $("#mainContent") });
		}
		this.option = option;
		var windowHeight = document.documentElement.offsetHeight;
		var target = (option.target) ? option.target : "#createWrap";
		var main = $("<div/>").appendTo($(target)).addClass("createForm").height(windowHeight - 150);
		if (option.width) {
			main.css("width", option.width);
		}
		var titleArea = null;
		var title = null;
		if (!option.removeTitleArea) {
			titleArea = $("<div/>").appendTo(main).addClass("createTitle");
			title = $("<h1/>").appendTo(titleArea).html(option.title);
		}
		if (option.makeType != "view" && option.createButtonView != false) {
			var btnArea = $("<div/>").appendTo(titleArea).addClass("btn-group");
			var clear = $("<button/>").appendTo(btnArea).addClass("btn xlarge clear").html("초기화");
			var createBtnName = (option.createBtnName) ? option.createBtnName : "생성하기";
			var create = $("<button/>").appendTo(btnArea).addClass("btn xlarge color blue create").html(createBtnName).attr({ id: "createButton" });
			clear.click(function () {
				createForm.formReset();
			});
			create.click(function () {
				createForm.submit();
			});
		}
		if (option.makeType == "view" && option.moveUpdateButton) {
			var btnArea = $("<div/>").appendTo(titleArea).addClass("btn-group");
			var createBtnName = (option.createBtnName) ? option.createBtnName : "수정하기";
			var create = $("<button/>").appendTo(btnArea).addClass("btn xlarge color blue create").html(createBtnName).attr({ id: "createButton" });
			create.click(function () {
				hash.set({ "service": "master/routing/update&seq=" + hash.get("seq") });
			});
		}
		var formArea = $("<div/>").appendTo(main).addClass("formArea scrollbar-inner");
		$('.scrollbar-inner').scrollbar();
		if (option.divisionType == "tab") {
			createForm.makeTab();
			$(".formArea").addClass("tab");
		} else {
			createForm.makeNormal();
		}
		if (option.formData) {
			setTimeout(function () {
				$.loading.del();
			}, 100);
		}

	},
	formReset: function () {
		$(".createForm").remove();
		createForm.set(createForm.option);
		try {
			base.make();
		} catch (e) {
		}
	},
	makeBase: function (datas, target) {
		if (datas.list == true) {
			createForm.list.create(datas);
		}
		if (!datas.data) return;
		for (var i = 0; i < datas.data.length; i++) {
			var line = $("<div/>").appendTo(target).addClass("createLine");
			for (var j = 0; j < datas.data[i].length; j++) {
				var data = datas.data[i][j];
				if (createForm.option.makeType == "view") {
					data.makeType = "view";
					data.readonly = true;
				}
				var inputArea = $("<span/>").appendTo(line).addClass("inputArea").width(data.width).height(data.height);
				var must = (data.must == true && createForm.option.makeType != "view") ? "<span class='must'>*</span>" : "";
				var title = $("<label/>").appendTo(inputArea).addClass("inputTitle " + data.id).html(must + "" + data.title);
				if (data.help != null && data.help.length > 0) {
					var help = $("<icon/>").appendTo(title).addClass("formHelp").attr("title", data.help);
					help.mouseover(function () {
						$(this).attr("data-title", $(this).attr("title")).attr("title", "");
						var toolTip = $("<div/>").appendTo($("body")).addClass("helpToolTip").html($(this).attr("data-title"));
						toolTip.css({ "left": $(this).offset().left - (toolTip.width() / 2), "top": $(this).offset().top + 16 }).delay(300).fadeIn();
					}).mouseout(function () {
						$(this).attr("title", $(this).attr("data-title")).attr("data-title", "");
						$(".helpToolTip").stop(true, true).fadeOut(function () { $(this).remove() });

					});
				}
				if (data.titleAlign) {
					title.css("text-align", data.titleAlign);
				}
				var inputWrap = $("<div/>").appendTo(inputArea).addClass("inputWrap");
				var input = null;
				switch (data.type) {
					case "input":
						if (data.checkbox == true || data.radio == true || data.switch == true) {
							inputArea.addClass("checkbox");
						}
						input = form.make.input(inputWrap, data);
						if (input != null && this.formData != null) {
							if (createForm.getValue(data)) {
								input.val(createForm.getValue(data));
							}
						}
						break;
					case "textarea":
						input = form.make.textarea(inputWrap, data);
						if (input != null && this.formData != null) {
							if (createForm.getValue(data)) {
								input.val(createForm.getValue(data));
							}
						}
						break;
					case "select":
						if (this.formData != null) {
							var dataParam = (data.dataParam) ? data.dataParam : {};
							dataParam["value"] = createForm.getValue(data);
							data.dataParam = dataParam;
						}
						input = form.make.select(inputWrap, data);
						break;
					case "date":
						input = form.make.date(inputWrap, data);
						if (input != null && this.formData != null) {
							if (createForm.getValue(data)) {
								input.val(createForm.getValue(data));
							}
						}
						break;
					case "customize":
						form.make.customize(inputWrap, data);
						break;
					case "attach":
						form.make.attach(inputWrap, data);
						if (this.attachData) {
							file.view(data, this.attachData);
						}
						break;
					case "switch":
						let switchWrap = form.make.switch(inputWrap, data);
						if (switchWrap != null && this.formData != null) {
							createForm.setSwitchValue(switchWrap, data);
						}
						break;
				}
				if (input != null) {
					if (data.tooltip) {
						input.prop("title", input.val());
					}
					if (data.readonly == true) {
						input.prop("readonly", true).addClass("readonly");
					}
					if (data.border == false) {
						input.addClass("noBorder");
					}
				}
			}

		}
	},
	getValue: function (datas) {
		for (var i = 0; i < this.formData.length; i++) {
			var formData = this.formData[i];
			if(formData){
				if (formData[datas.id]) {
					return formData[datas.id];
				}
			}
			
		}
	},
	reset: function () {
		if (createForm.option) {
			var target = (createForm.option.target) ? createForm.option.target : "#createWrap";
			$(target).find(".createForm").remove();
		}
	},
	checkAll: function () {
		if ($(".listForm input[type=checkbox]:first").is(":checked")) {
			$(".listForm input[type=checkbox]").prop("checked", true);
		} else {
			$(".listForm input[type=checkbox]").prop("checked", false);
		}
	},
	getSwitchData: function () {
		let switchData = {};
		for (let i = 0; i < $(".switchTab.create").length; i++) {
			let switchId = null;
			let type = null;
			let switchTabObj = $(".switchTab.create").eq(i);
			let temp = "";
			for (let j = 0; j < switchTabObj.find("input").length; j++) {
				let input_switch = switchTabObj.find("input").eq(j);
				if (switchId == null) {
					switchId = input_switch.attr('id');
					type = input_switch.attr('type');
				}
				if (type == "radio") {
					if (input_switch.prop('checked')) {
						temp = input_switch.val();
					}
				} else {
					if (input_switch.prop('checked')) {
						temp += "1";
					} else {
						temp += "0";
					}
				}
			}
			switchData[switchId] = temp;
		}
		return switchData;
	},
	setSwitchValue: function (switchWrap, datas) {
		for (var i = 0; i < this.formData.length; i++) {
			var formData = this.formData[i];
			if (formData[datas.id]) {
				let data = formData[datas.id];
				if (datas.checkbox == true) {
					for (let j = 0; j < switchWrap.find("input").length; j++) {
						let input_switch = switchWrap.find("input").eq(j);
						if (data[j] == 1) {
							input_switch.prop("checked", true);
						} else {
							input_switch.prop("checked", false);
						}
					}
				} else {
					for (let j = 0; j < switchWrap.find("input").length; j++) {
						let input_switch = switchWrap.find("input").eq(j);
						if (input_switch.val() == data) {
							input_switch.prop("checked", true);
						}
					}
				}
			}
		}
	},
	list: {
		create: function (datas) {
			try {
				if ($(".tabArea button.tab").length > 0) {
					$("#" + datas.target).show().css("margin-top", "-1000px");
				}
				$("#" + datas.target).attr("listId", datas.id).addClass("listForm");
				if (!base.grid) {
					base.grid = [];
				}
				
				base.grid[datas.id] = new tui.Grid({
					el: document.getElementById(datas.target),
					bodyHeight: datas.bodyHeight,
					afterLoad: true,
					headerSelect: false,
					rowHeight: 45,
					scrollX: datas.scrollX,
					scrollY: datas.scrollY,
					columns: [],
					columnOptions: {
						frozenCount: datas.frozenCount,
						frozenBorderWidth: 1,
						colRange: datas.colRange, // (2023.04.18 김규현)
						resizable: true
					},
					sortDefault: datas.sortDefault,
					sortHandler: datas.sortHandler,
					sortOptions: datas.sortOptions
				});
				if (!base.listColumns) {
					base.listColumns = [];
				}
				base.listColumns[datas.id] = datas.columns;
				base.grid[datas.id].setColumns(datas.columns);
				if (datas.header) {
					base.grid[datas.id].setHeader({ height: 60, complexColumns: datas.header.complexColumns });
				}
				setTimeout(function () {
					for (var i = 0; i < datas.columns.length; i++) {
						if (datas.columns[i].must == true) {
							var column = $(".tui-grid-cell-header[data-column-name=" + datas.columns[i].name + "]").eq(0);
							column.html("<strong class='must'>*</strong>" + column.html());
						}
					}
					if (datas.listData) {
						for (var i = 0; i < datas.listData.length; i++) {
							createForm.list.addRow(datas.listData[i], datas.target, datas);
						}
						//						base.grid.resetData(datas.listData);
					}
					if ($(".tabArea button.tab").length > 0) {
						if (datas.display == "show") {
							$("#" + datas.target).css("margin-top", "0px");
						} else {
							$("#" + datas.target).hide().css("margin-top", "0px");
						}
					}
					if (datas.buttonArea) {
						var buttonArea = null;
						if (datas.buttonArea.position == "top") {
							buttonArea = $("<div/>").prependTo($("#" + datas.target)).addClass("listButtonArea");
						} else if (datas.buttonArea.position == "bottom") {
							buttonArea = $("<div/>").appendTo($("#" + datas.target)).addClass("listButtonArea bottom");
						}
						if (datas.buttonArea.height) {
							buttonArea.height(datas.buttonArea.height);
						}
					}

				}, 100);

			} catch (e) {
				setTimeout(createForm.list.create, 100, datas);
			}
		},
		remove: function (obj) {
			var table = $(obj).closest(".listForm");
			var target = table.attr("id");
			var id = table.attr("listid");
			var index = $(obj).parents(".tui-grid-row").index();
			for (var i = 0; i < $("#" + target + " .tui-grid-body-area .tui-grid-table").length; i++) {
				$("#" + target + " .tui-grid-body-area .tui-grid-table").eq(i).find("tr").eq(index).remove();
			}
			if ($("#" + target + " .tui-grid-rside-area .tui-grid-row").length == 0) {
				base.grid[id].dispatch('setLoadingState', 'EMPTY');
			}

		},
		removeAll: function (listId) {
			$(".listForm[listid=\'" + listId + "\'] .tui-grid-body-area .tui-grid-table tbody").html("");
			base.grid[listId].dispatch('setLoadingState', 'EMPTY');
		},
		getAllData: function () {
			var listData = {};
			for (var i = 0; i < $(".listForm").length; i++) {
				var listId = $(".listForm").eq(i).attr("listId");
				var tableObj = $(".listForm").eq(i);
				listData[listId] = [];
				for (var j = 0; j < tableObj.find(".tui-grid-rside-area tr.tui-grid-row").length; j++) {
					var rside = tableObj.find(".tui-grid-rside-area tr.tui-grid-row").eq(j);
					var lside = tableObj.find(".tui-grid-lside-area tr.tui-grid-row").eq(j);
					listData[listId].push(rside.serialize(lside.serialize({}, { type: "hashmap" }), { type: "hashmap" }));
				}
			}
			return listData;
		},
		getCount: function (listId) {
			let count = $(".listForm tr.tui-grid-row").length / 2;
			if (listId) {
				count = $(".listForm[listid=\'" + listId + "\'] tr.tui-grid-row").length / 2;
			}
			return count;
		},
		reset: function (target) {
			$("#" + target + " .tui-grid-body-area .tui-grid-table tr").remove();
		},
		addRow: function (values, target, mainOption) {
			var mainOption = mainOption ? mainOption : [];
			try {
				var id = $("#" + target).attr("listid");
				base.grid[id].dispatch('setLoadingState', 'DONE');
				var trArray = new Array();
				for (var i = 0; i < $("#" + target + " .tui-grid-body-area .tui-grid-table").length; i++) {
					var table = $("#" + target + " .tui-grid-body-area .tui-grid-table").eq(i);
					var tr = $("<tr/>").appendTo(table).addClass("tui-grid-row");
					trArray.push(tr);
					tr.mouseenter(function () {
						for (var i = 0; i < $("#" + target + " .tui-grid-body-area .tui-grid-table").length; i++) {
							$("#" + target + " .tui-grid-body-area .tui-grid-table").eq(i).find("tr").eq($(this).index()).addClass("hover");
						}
					}).mouseleave(function () {
						for (var i = 0; i < $("#" + target + " .tui-grid-body-area .tui-grid-table").length; i++) {
							$("#" + target + " .tui-grid-body-area .tui-grid-table").eq(i).find("tr").eq($(this).index()).removeClass("hover");
						}
					});
					if (mainOption.attr) {
						if (mainOption.attr.target == "tr") {
							for (var j = 0; j < mainOption.attr.attr.length; j++) {
								tr.attr(mainOption.attr.attr[j], createForm.list.getValue(mainOption.attr.attr[j], values));
							}
						}
					}
					for (var j = 0; j < table.find("col").length; j++) {
						var col = table.find("col").eq(j);
						var key = col.attr("data-column-name");
						var td = $("<td/>").appendTo(tr).addClass("tui-grid-cell tui-grid-cell-has-input").attr({ "data-column-name": key });
						var option = createForm.list.getOptions(key, id);
						option.value = createForm.list.getValue(key, values);
						option.title = option.tooltip ? option.value : option.header;
						if (option.attr) {
							for (var a = 0; a < option.attr.length; a++) {
								td.attr(option.attr[a], createForm.list.getValue(option.attr[a], values));
							}
						}
						if (createForm.option) {
							if (createForm.option.makeType == "view") {
								option.readonly = true;
								option.makeType = createForm.option.makeType;
							}
						}
						if (key == "_checked") {
							var wrap = $("<div/>").appendTo(td).addClass("tui-grid-row-header-checkbox tui-grid-cell-content");
							wrap.html("<input type='checkbox' name='_checked'>");
						} else {
							var wrap = $("<div/>").appendTo(td).addClass("tui-grid-cell-content");
						}

						if (option.type == "input") {
							if (option.switch == true) {
								if (option.value) {
									if (option.value == "X") {
										option.checked = true;
									}
								} else {
									option.checked = false;
								}
							}
							var input = form.make.input(wrap, option);
							input.addClass("grid-input").css("text-align", option.textAlign);
							var value = null;
							if (option.autoIncrement) {
								var identity = createForm.list.autoIncrement(option);
								value = identity;
								input.attr("identity", identity);
							}
							if (option.zeroFill) {
								value = (option.value) ? option.value : value;
								value = createForm.list.zeroFill(option.zeroFill, value);
							}
							if (value) {
								input.val(value);
							}
							if (option.attribute) {
								if (option.attributeParam) {
									createForm.list.setAttributeAll(option.attributeParam, values, input);
								}
							}
						} else if (option.type == "text") {
							var input = form.make.text(wrap, option);
						} else if (option.type == "date") {
							var value = option.value;
							value = (option.defaultValue) ? option.defaultValue : value;
							var input = form.make.date(wrap, option);
							if (value) {
								input.val(value);
							}
						} else if (option.type == "select") {
							var input = form.make.select(wrap, option);
						} else if (option.type == "customize") {
							form.make.customize(wrap, option);
							var input = wrap.find("input");
							if (input.attr("name")) {
								input.val(createForm.list.getValue(key, values));
								if (option.attribute) {
									if (option.attributeParam) {
										createForm.list.setAttributeAll(option.attributeParam, values, input);
									}
								}
							}
						} else if (option.type == "textarea") {
							var input = form.make.textarea(wrap, option);
						} else if (option.type == "date") {
							var input = form.make.date(wrap, option);
						} else if (option.type == "datalist") {
							var input = form.make.datalist(wrap, option);
						}
						if (option.focus == true) {
							input.focus();
						}
						if (input != null) {
							if (option.readonly == true) {
								input.prop("readonly", true).addClass("readonly");
							}
							if (option.border == false) {
								input.addClass("noBorder");
							}
							if (option.align) {
								input.css("text-align", option.align);
							}
						}
						if (mainOption.effect != false) {
							$.lineEffect({ target: td });
						}
					}
				}
				if (mainOption.autoScroll != false) {
					$("#" + target + " .tui-grid-body-area").scrollTop(30000);
				}
				if (mainOption.scrollTop >= 0) {
					$("#" + target + " .tui-grid-body-area").scrollTop(mainOption.scrollTop);
				}
				return trArray;
			} catch (e) {
				log(e);
			}
		},
		setAttributeAll: function (attrParam, values, input) {
			if (values) {
				for (var key in attrParam) {
					input.attr(key, values[attrParam[key]]);
				}
			}
		},
		getOptions: function (key, id) {
			var result = [];
			for (var i = 0; i < base.listColumns[id].length; i++) {
				if (base.listColumns[id][i].name == key) {
					result = base.listColumns[id][i];
					break;
				}
			}
			return result;
		},
		getValue: function (key, values) {
			for (var param_key in values) {
				if (param_key == key) {
					return values[param_key];
				}
			}
		},
		autoIncrement: function (option) {
			var target = $(".grid-input[name=" + option.name + "]");
			var identity = (target.eq(target.length - 2).attr("identity")) ? target.eq(target.length - 2).attr("identity") : 0;
			identity = parseInt(identity, 10) + option.autoIncrement;
			return identity;
		},
		zeroFill: function (point, value) {
			value = (value) ? value : 0;
			var width = (value + "").length;
			return width >= point ? value : new Array(point - width + 1).join('0') + value;
		}
	},
	submit: function () {
		var fileCount = 0;
		var form = new FormData();
		if ($(".listForm").length > 0) {
			form.append("listData", JSON.stringify(createForm.list.getAllData()));
		}

		if (!createForm.mustCheck()) {
			return;
		}
		var param = $(".createForm").serialize();
		for (var i = 0; i < param.length; i++) {
			form.append(Object.keys(param[i]), Object.values(param[i]).map(function (value) {
				return value.trim();
			}));
		}
		for (var i = 0; i < file.fileArray.length; i++) {
			for (var j = 0; j < file.fileArray[i].length; j++) {
				form.append("file" + fileCount, file.fileArray[i][j].file);
				form.append("path" + fileCount, file.fileArray[i][j].option.path);
				form.append("targetName" + fileCount, file.fileArray[i][j].option.targetName);
				fileCount++;
			}
		}
		if (file.delFileArray.length > 0) {
			form.append("delFiles", JSON.stringify(file.delFileArray));
		}
		form.append('fileCount', fileCount);
		var defaultValue = createForm.option.defaultValue;
		if (defaultValue) {
			for (var i = 0; i < Object.keys(defaultValue).length; i++) {
				form.append(Object.keys(defaultValue)[i], Object.values(defaultValue)[i]);
			}
		}
		if (createForm.option.beforeHandler) {
			if (!createForm.option.beforeHandler.call(this, form)) {
				return false;
			}
		}

		if ($(".switchTab.create").length > 0) {
			let switchData = createForm.getSwitchData();
			$.each(switchData, function (key, value) {
				form.delete(key);
				form.append(key, value);
			});
		}

		// for (var pair of form.entries()) {
		// 	var key = pair[0];
		// 	var value = pair[1];
		// 	console.log(key + ': ' + value);
		// }

		$.loading.make({ progress: (fileCount > 0) ? true : false, ment: "데이터를 저장하는 중입니다." });
		$.ajax({
			xhr: function () {
				var xhrobj = $.ajaxSettings.xhr();
				if (xhrobj.upload) {
					if (form.get("fileCount") > 0) {
						xhrobj.upload.addEventListener('progress', function (event) {
							var percent = 0;
							var position = event.loaded || event.position;
							var total = event.total;
							if (event.lengthComputable) {
								percent = Math.ceil(position / total * 100);
								$("#mainLoadingArea .progressInner").animate({ "background-size": percent + "%" }, 100, function () {
									$(this).html(percent + "%");
								});
							}
						}, false);
					}
				}
				return xhrobj;
			},
			type: "POST",
			dataType: "json",
			processData: false,
			contentType: false,
			cache: false,
			url: createForm.option.service,
			data: form,
			success: function (json, status, res) {
				try {
					if (json.error) {
						$.alert(json.error);
					} else {
						if (createForm.option.afterMessageDisplay != false) {
							$.info("정상적으로 저장되었습니다.");
						}
						if (createForm.option.afterHandler) {
							createForm.option.afterHandler.call(this, json);
						}
					}
					$.loading.del();
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	mustCheck: function () {
		var isValid = true;
		$(".createForm").find("input,textarea,select").each(function (i) {
			if ($(this).attr("must") == "true") {
				var value = ($(this).val()) ? $(this).val() : "";
				if ($(this).attr("type") == 'radio') {
					value = $('input[type="radio"][id="' + $(this).attr("id") + '"]:checked').val() ? $('input[type="radio"][id="' + $(this).attr("id") + '"]:checked').val() : "";
				}
				if (value.replace(/ /g, "") == "") {
					$.alert("<strong>[" + $(this).attr("title") + "]</strong> 필수 입력값입니다.");
					$(this).focus();
					isValid = false;
					return false;
				}
			}
		});
		return isValid;
	},
	tabChange: function (obj) {
		$(".tabForm").removeClass("on");
		$(".tabArea .tab").removeClass("on");
		$(obj).addClass("on");
		$("#" + $(obj).attr("target")).addClass("on");
	},
	makeTab: function () {
		var tabArea = $("<div/>").insertAfter($(".createTitle")).addClass("tabArea");
		for (var i = 0; i < createForm.data.length; i++) {
			var data = createForm.data[i];
			if (createForm.option.excelUpload) {
				if (i == 0) {
					let formDownload = $("<button/>").appendTo(tabArea).addClass("btn color green middle strong addBtn").css("right", "115px").html("<img src='/mes/front/common/img/icon/table-excel.png'>양식다운로드");
					formDownload.click(function () {
						// console.log(createForm.data);
						$.loading.make({ ment: "양식을 다운로드 중입니다." });
						var request = new XMLHttpRequest();
						request.open('POST', "/mes/util/excel/formDown", true);
						request.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
						var param = {
							formData: createForm.data
						};
						request.send(JSON.stringify(param));
						request.responseType = 'blob';
						request.onload = function (e) {
							if (this.status === 200) {
								var blob = this.response;
								if (blob.size == 0) {
									$.alert("다운로드 받을 데이터가 없습니다.");
								} else {
									$.info("정상적으로 양식 파일을 생성하였습니다.", { time: 20000 });
									saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), createForm.option.title + ".xlsx");
								}
								$.loading.del();
							}
						};
					});
					$("<button/>").appendTo(tabArea).addClass("btn color green middle strong addBtn").html("<label for='excel_file' style='cursor:pointer; display:inline-block;'><img src='/mes/front/common/img/icon/table-excel.png'>엑셀업로드</label>");
					let excelUpload = $("<input/>").appendTo(tabArea).attr({ "type": "file", "id": "excel_file" }).css({ "display": "none" });
					excelUpload.change(function (obj) {
						createForm.uploadExcel(obj.currentTarget)
					});
					excelUpload.click(function (obj) {
						obj.currentTarget.value = null
					});
				}
			} else if (createForm.option.excelUploadTemp) {
				if (i == 0) {
					let formDownload = $("<button/>").appendTo(tabArea).addClass("btn color green middle strong addBtn").css("right", "115px").html("<img src='/mes/front/common/img/icon/table-excel.png'>양식다운로드");
					formDownload.click(function () {
						// console.log(createForm.data);
						$.loading.make({ ment: "양식을 다운로드 중입니다." });
						var request = new XMLHttpRequest();
						request.open('POST', "/mes/util/excel/formDownTemp", true);
						request.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
						var param = {
							formData: createForm.data
						};
						request.send(JSON.stringify(param));
						request.responseType = 'blob';
						request.onload = function (e) {
							if (this.status === 200) {
								var blob = this.response;
								if (blob.size == 0) {
									$.alert("다운로드 받을 데이터가 없습니다.");
								} else {
									$.info("정상적으로 양식 파일을 생성하였습니다.", { time: 20000 });
									saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), createForm.option.title + ".xlsx");
								}
								$.loading.del();
							}
						};
					});
					let excelUpload = $("<button/>").appendTo(tabArea).addClass("btn color green middle strong addBtn").html("<img src='/mes/front/common/img/icon/table-excel.png'>엑셀업로드");
					excelUpload.click(function () {
						popup.create({ title: createForm.option.title, fullSize: true, type: "content", href: "/mes/front/common/excelUpload.html" });
					});
				}
			}
			var tab = $("<button/>").appendTo(tabArea).addClass("tab").html(data.name).attr({ "target": "form" + i });
			tab.click(function () {
				createForm.tabChange(this);
			});
			var area = $("<div/>").appendTo($(".formArea").eq(1)).addClass("mainForm tabForm").attr({ "id": "form" + i });
			createForm.makeBase(data, area);
			if (i == 0) {
				tab.addClass("on");
				area.addClass("on");
			}
		}
		setTimeout(function () {
			createForm.tabChange($(".tabArea button[target=form0]"));
		}, 100);
	},
	makeNormal: function () {
		for (var i = 0; i < createForm.data.length; i++) {
			var data = createForm.data[i];
			if (data.name) {
				var title = $("<h1/>").appendTo($(".formArea").eq(1)).html(data.name).addClass("divisionTitle").attr({ "target": "form" + i });
			}
			if (createForm.option.excelUpload) {
				if (i == 0) {
					let formDownload = $("<button/>").appendTo(title).addClass("btn color green middle strong addBtn").css("right", "115px").html("<img src='/mes/front/common/img/icon/table-excel.png'>양식다운로드");
					formDownload.click(function () {
						// console.log(createForm.data);
						$.loading.make({ ment: "양식을 다운로드 중입니다." });
						var request = new XMLHttpRequest();
						if (createForm.option.excelCombineSheet) {
							request.open('POST', "/mes/util/excel/combineFormDown", true);
						} else {
							request.open('POST', "/mes/util/excel/formDown", true);
						}
						request.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
						var param = {
							formData: createForm.data
						};
						request.send(JSON.stringify(param));
						request.responseType = 'blob';
						request.onload = function (e) {
							if (this.status === 200) {
								var blob = this.response;
								if (blob.size == 0) {
									$.alert("다운로드 받을 데이터가 없습니다.");
								} else {
									$.info("정상적으로 양식 파일을 생성하였습니다.", { time: 20000 });
									saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), createForm.option.title + ".xlsx");
								}
								$.loading.del();
							}
						};
					});
					$("<button/>").appendTo(title).addClass("btn color green middle strong addBtn").html("<label for='excel_file' style='cursor:pointer; display:inline-block;'><img src='/mes/front/common/img/icon/table-excel.png'>엑셀업로드</label>");
					let excelUpload = $("<input/>").appendTo(title).attr({ "type": "file", "id": "excel_file" }).css({ "display": "none" });
					excelUpload.change(function (obj) {
						createForm.uploadExcel(obj.currentTarget)
					});
					excelUpload.click(function (obj) {
						obj.currentTarget.value = null
					});
				}
			} else if (createForm.option.excelUploadTemp) {
				if (i == 0) {
					let formDownload = $("<button/>").appendTo(title).addClass("btn color green middle strong addBtn").css("right", "115px").html("<img src='/mes/front/common/img/icon/table-excel.png'>양식다운로드");
					formDownload.click(function () {
						// console.log(createForm.data);
						$.loading.make({ ment: "양식을 다운로드 중입니다." });
						var request = new XMLHttpRequest();
						request.open('POST', "/mes/util/excel/formDownTemp", true);
						request.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
						var param = {
							formData: createForm.data
						};
						request.send(JSON.stringify(param));
						request.responseType = 'blob';
						request.onload = function (e) {
							if (this.status === 200) {
								var blob = this.response;
								if (blob.size == 0) {
									$.alert("다운로드 받을 데이터가 없습니다.");
								} else {
									$.info("정상적으로 양식 파일을 생성하였습니다.", { time: 20000 });
									saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), createForm.option.title + ".xlsx");
								}
								$.loading.del();
							}
						};
					});
					let excelUpload = $("<button/>").appendTo(tabArea).addClass("btn color green middle strong addBtn").html("<img src='/mes/front/common/img/icon/table-excel.png'>엑셀업로드");
					excelUpload.click(function () {
						popup.create({ title: createForm.option.title, fullSize: true, type: "content", href: "/mes/front/common/excelUpload.html" });
					});
				}
			}
			var area = $("<div/>").appendTo($(".formArea").eq(1)).addClass("mainForm").attr({ "id": "form" + i });
			createForm.makeBase(data, area);
		}
	},
	uploadExcel: function (obj) {
		// 파일을 여러개 선택할 수 있으므로 files 라는 객체에 담긴다.
		console.log("imageInput: ", obj.files)

		if (obj.files.length === 0) {
			$.alert("파일을 선택해주세요.");
			return;
		}
		const formData = new FormData();
		formData.append(obj.files[0].name, obj.files[0]);
		formData.append("option", JSON.stringify(createForm.option));
		$.loading.make({ ment: "생성중입니다." });
		$.ajax({
			type: "POST",
			url: "/mes/util/excel/upload",
			enctype: 'multipart/form-data',
			processData: false,
			contentType: false,
			data: formData,
			timeout: 600000,
			success: function (json) {
				if (json.error) {
					$.alert(json.error, { time: 10000 });
				} else {
					if (createForm.option.afterMessageDisplay != false) {
						$.info(json.data);
					}
					if (createForm.option.afterHandler) {
						json.excelUpload = true;
						createForm.option.afterHandler.call(this, json);
					}
				}
			},
			err: function (err) {
				console.log("err:", err)
			}
		}).always(function () {
			$.loading.del();
		});
	},
}

$(window).resize(function () {
	var windowHeight = document.documentElement.offsetHeight;
	$(".createForm").height(windowHeight - 150);
});