var form = {
	make: {
		input: function (target, data) {
			var input = null;
			if (data.checkbox == true || data.radio == true) {
				var type = (data.checkbox) ? "checkbox" : "radio";
				var radio = (data.radio) ? " radio" : "";
				var labelLength = (data.labels) ? data.labels.length : 1;
				for (r = 0; r < labelLength; r++) {
					var checkBoxArea = $("<label/>").appendTo(target).addClass("checkboxArea");
					var checkboxWrap = $("<label/>").appendTo(checkBoxArea).addClass("checkboxWrap" + radio);
					input = $("<input/>").appendTo(checkboxWrap).attr({ "type": type, "id": data.id + "_" + r, "name": data.id }).addClass("checkboxInput" + radio).val(data.values[r]);
					$("<span/>").appendTo(checkboxWrap).addClass("checkboxLabel" + radio);
					var radioLabel = $("<label/>").appendTo(checkBoxArea).addClass("inputLabel").html(data.labels[r]).prop("for", data.id + "_" + r);
					if (data.checked[r] == "X") {
						input.prop("checked", true);
					}
					if (data.checkbox == true) {
						input.attr("id", data.ids[r]);
						radioLabel.prop("for", data.ids[r]);
					}
					if (data.readonly == true) {
						input.prop("disabled", true);
						$(".checkboxArea").addClass("readonly");
						$(".inputLabel").addClass("readonly");
						$(".checkboxWrap").addClass("readonly");
					}
				}
			} else if (data.switch == true) {
				var width = (data.width) ? data.width - 6 : 60 - 6;
				width = (data.switchWidth) ? data.switchWidth : width;
				var labelWrap = $("<label/>").appendTo(target).addClass("switchWrap").width(width);
				input = $("<input/>").appendTo(labelWrap).attr({ "type": "checkbox", "id": data.id, "name": data.id }).addClass("switchInput");
				var label = $("<span/>").appendTo(labelWrap).addClass("switchLabel").attr({ "dataOn": "ON", "dataOff": "OFF" });
				var handle = $("<span/>").appendTo(labelWrap).addClass("switchHandle");
				if (data.checked == true) {
					input.prop("checked", true);
				}
				if (data.readonly == true) {
					input.prop("disabled", true);
				}
			} else if (data.switchTab == true) {
				let index = $(target).parents(".tui-grid-row").index() + 1;
				let width = (data.width) ? data.width - 11 : 200 - 11;
				let switchTab = $("<div/>").appendTo(target).addClass("switchTab").width(width).css({ "height": "33px" });
				for (r = 0; r < data.labels.length; r++) {
					let label = data.labels[r];
					let labelWrap = $("<label/>").appendTo(switchTab);
					input = $("<input/>").appendTo(labelWrap).attr({ "type": data.switchType, "id": data.name + "_" + index, "name": data.name + "_" + index, "value": label.value }).addClass("switch_" + data.switchType);
					let span = $("<span/>").appendTo(labelWrap).css({ "height": "100%", "line-height": "33px" }).text(label.text);
					if (label.color) {
						input.addClass(label.color);
					}
				}
				if (data.readonly == true) {
					$('input[name="' + data.name + "_" + index + '"]').prop('disabled', true);
				}
			} else {
				var wrap = $("<div/>").appendTo(target).css("position", "relative");
				input = $("<input/>").appendTo(wrap).attr({ "type": "text", "id": data.id, "name": data.name, "autocomplete": "off", "dataType": data.dataType, "must": data.must, "title": data.title }).prop("maxLength", data.maxLength);
				if (data.password == true) {
					input.attr("type", "password");
				}
				if (data.upper == true) {
					input.css("text-transform", "uppercase");
					input.bind("keyup", function () { $(this).val($(this).val().toUpperCase()); });
				}
				if (data.notKor == true) {
					input.on("input", function () {
						$(this).val($(this).val().replace(/[^a-z0-9]/gi, ''));
					});
				}
				var underline = $("<div/>").appendTo(wrap).addClass("underline");
			}
			if (data.dataType == "int") {
				input.on("input", function () {
					$(this).val($(this).val().replace(/[^0-9]/g, ''));
				});
			}
			if (data.dataType == "decimal") {
				input.on("input", { point: data.point }, function (e) {
					var value = $(this).val().replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
					if (e.data.point) {
						var values = value.split(".");
						if (values.length > 1) {
							value = values[0] + "." + values[1].substring(0, e.data.point);
						}
					}
					$(this).val(value);
				});
			}
			if (data.search) {
				input.addClass("search").prop("readonly", true);
				input.on("focus", { handler: data.search }, function (e) {
					e.data.handler.call(this, this);
				});
			}
			if (input != null) {
				input.attr({ "must": data.must, "title": data.title });
				if (data.switchTab == true) {
					let index = $(target).parents(".tui-grid-row").index() + 1;
					$('input[name="' + data.name + "_" + index + '"][value="' + data.value + '"]').prop('checked', true);
				} else {
					if (data.value || data.value == 0) {
						input.val(data.value);
					}
				}
			}
			if (data.disable == true) {
				input.prop("disabled", true);
			}
			if (data.data) {
				if (data.value) {
					data.dataParam.value = data.value;
				}
				data.data.call(this, input, data.dataParam);
			}
			if (data.margin) {
				target.css("margin", data.margin);
			}
			if (data.onChange) {
				input.change(function () {
					data.onChange.call(this);
				});
			}
			if (data.onKeydown) {
				input.keydown(function () {
					data.onKeydown.call(this);
				});
			}
			if (data.onInput) {
				input.on("input", function () {
					data.onInput.call(this);
				});
			}

			return input;
		},
		textarea: function (target, data) {
			var wrap = $("<div/>").appendTo(target).css({ "position": "relative", "height": "100%" });
			var input = $("<textarea/>").appendTo(wrap).attr({ "id": data.id, "name": data.name, "must": data.must, "title": data.title }).val(data.value);
			var underline = $("<div/>").appendTo(wrap).addClass("underline");
			if (data.disable == true) {
				input.prop("disabled", true);
			}
			return input;
		},
		text: function (target, data) {
			if (data.tooltip) {
				$(target).attr({ "title": data.title });
			}
			var input = $("<div/>").appendTo(target).addClass("textLayer").html(data.value);
			return input;
		},
		select: function (target, data) {
			var wrap = $("<div/>").appendTo(target).css("position", "relative");
			if (data.readonly == true) {
				var input = $("<input/>").appendTo(wrap).attr({ "type": "text", "id": data.id, "name": data.name, "autocomplete": "off", "dataType": data.dataType, "must": data.must, "title": data.title }).prop("maxLength", data.maxLength);
				if (data.dataParam.value) {
					input.val(data.dataParam.value);
				}
			} else {
				var input = $("<select/>").appendTo(wrap).addClass("customize").attr({ "id": data.id, "name": data.name, "must": data.must, "title": data.title }).val(data.value);
				var underline = $("<div/>").appendTo(wrap).addClass("underline");
				if (data.data) {
					var dataParam = (data.dataParam) ? data.dataParam : {};
					if (data.value) {
						dataParam["value"] = data.value;
					} else {
						if (!input.attr("id")) dataParam["value"] = "";
					}
					data.data.call(this, input, dataParam);
				}
				if (data.value) {
					input.val(data.value);
				}
				if (data.disable == true) {
					input.prop("disabled", true);
				}
				if (data.onChange) {
					input.change(function () {
						data.onChange.call(this);
					});
				}
			}
			return input;
		},
		datalist: function (target, data) {
			var wrap = $("<div/>").appendTo(target).css("position", "relative");
			if (data.readonly == true) {
				var input = $("<input/>").appendTo(wrap).attr({ "type": "text", "id": data.id, "name": data.name, "autocomplete": "off", "dataType": data.dataType, "must": data.must, "title": data.title }).prop("maxLength", data.maxLength);
				if (data.dataParam.value) {
					input.val(data.dataParam.value);
				}
			} else {
				var input = $("<input/>").appendTo(wrap).attr({ "id": data.id, "list": data.id + "_list", "type": "text", "autocomplete": "off", "must": data.must, "title": data.title });
				var underline = $("<div/>").appendTo(wrap).addClass("underline");
				var datalist = $("<datalist/>").appendTo(wrap).addClass("customize").attr({ "id": data.id + "_list", "name": data.name }).val(data.value);
				if (data.value) {
					input.val(data.value);
				}
				if (data.data) {
					var dataParam = (data.dataParam) ? data.dataParam : {};
					if (data.value) {
						dataParam["value"] = data.value;
					} else {
						if (!datalist.attr("id")) dataParam["value"] = "";
					}
					data.data.call(this, datalist, dataParam);
				}
				if (data.disable == true) {
					target.find("input").prop("disabled", true);
				}
				if (data.onChange) {
					target.change(function () {
						data.onChange.call(this);
					});
				}
			}
			return datalist;
		},
		date: function (target, data) {
			var dateWrap = $("<span/>").appendTo(target).css({ "display": "inline-block" });
			var input = $("<input/>").appendTo(dateWrap).attr({ "type": "text", "id": data.id, "name": data.name, "autocomplete": "off", "dataType": data.dataType, "must": data.must, "title": data.title });
			var underline = $("<div/>").appendTo(dateWrap).addClass("underline");
			var calendar = dateWrap.after("<img src='/mes/front/common/img/icon/calendar_icon.png' class='calendarIcon' target='" + data.id + "'>");
			$(input).datepicker({
				showButtonPanel: true,
				showOtherMonths: true,
				selectOtherMonths: true,
				numberOfMonths: 1,
				changeMonth: true,
				changeYear: true,
				beforeShow: function () {
					setTimeout(function () {
						$('.ui-datepicker').css('z-index', 99999999);
					}, 0);
				}
			});
			$(input).on("input", function (event) {
				var input = event.target;
				var value = input.value;

				var validFormat = /^\d{4}(\/|-)\d{2}(\/|-)\d{2}$/;
				if (!validFormat.test(value)) {
					value = value.replace(/[^\d\/]/g, '');
					value = value.slice(0, 10);
					value = value.replace(/(\d{4})(\d{2})(\d{2})/, '$1/$2/$3');
					input.value = value;
					if (validFormat.test(input.value)) {
						if (!isNaN(Date.parse(value))) {
							$(this).datepicker("setDate", value);
						} else {
							input.value = "";
							$.alert("유효하지 않은 날짜입니다.");
						}
					}
				} else {
					if (!isNaN(Date.parse(value))) {
						$(this).datepicker("setDate", value);
					} else {
						input.value = "";
						$.alert("유효하지 않은 날짜입니다.");
					}
				}
			});
			$(input).on("focusout", function (event) {
				var input = event.target;
				var value = input.value;

				var validFormat = /^\d{4}(\/|-)\d{2}(\/|-)\d{2}$/;
				if (!validFormat.test(value)) {
					input.value = "";
				}
			});

			if (data.format) {
				$(input).datepicker("option", "dateFormat", data.format);
			}
			if (data.disable == true) {
				input.prop("disabled", true);
			}
			if (data.value) {
				input.val(data.value);
			}
			input.on("dblclick", function () {
				$(this).val("");
				if (data.onChange) data.onChange.call(this);
			});
			if (data.onChange) {
				input.change(function () {
					data.onChange.call(this);
				});
			}
			target.find(".calendarIcon").on("click", { target: input }, function (e) {
				$(e.data.target).focus();
			});
			return input;
		},
		month: function (target, data) {
			var monthWrap = $("<span/>").appendTo(target).css({ "display": "inline-block", "width": "calc(100% - 35px)" });
			var input = $("<input/>").appendTo(monthWrap).attr({ "type": "text", "id": data.id, "aria-label": "Date-Time", "name": data.name, "autocomplete": "off", "dataType": data.dataType, "readonly": true, "must": data.must, "title": data.title });
			var calendar = monthWrap.after("<img src='/mes/front/common/img/icon/calendar_icon.png' class='calendarIcon' target='" + data.id + "'>");
			var wrapper = $("<div/>").appendTo(target).attr({ "id": data.id + '_wrapper' });
			let monthPicker = new tui.DatePicker('#' + data.id + '_wrapper', {
				// date: new Date(),
				input: {
					element: '#' + data.id,
					format: (data.format ? data.format : 'yyyyMM')
				},
				type: 'month',
				language: 'ko'
			});
			monthPicker.addOpener($("img.calendarIcon[target=" + data.id + "]").get(0));
			if (data.disable == true) {
				input.prop("disabled", true);
			}
			if (data.value) {
				input.val(data.value);
			}
			if (data.onChange) {
				input.change(function () {
					data.onChange.call(this, this);
				});
			}
			input.on("dblclick", function () {
				$(this).val("");
			});
			return input;
		},
		year: function (target, data) {
			var monthWrap = $("<span/>").appendTo(target).css({ "display": "inline-block", "width": "calc(100% - 35px)" });
			var input = $("<input/>").appendTo(monthWrap).attr({ "type": "text", "id": data.id, "aria-label": "Date-Time", "name": data.name, "autocomplete": "off", "dataType": data.dataType, "readonly": true, "must": data.must, "title": data.title });
			var calendar = monthWrap.after("<img src='/mes/front/common/img/icon/calendar_icon.png' class='calendarIcon' target='" + data.id + "'>");
			var wrapper = $("<div/>").appendTo(target).attr({ "id": data.id + '_wrapper' });
			let monthPicker = new tui.DatePicker('#' + data.id + '_wrapper', {
				// date: new Date(),
				input: {
					element: '#' + data.id,
					format: (data.format ? data.format : 'yyyy')
				},
				type: 'year',
				language: 'ko'
			});
			monthPicker.addOpener($("img.calendarIcon[target=" + data.id + "]").get(0));
			if (data.disable == true) {
				input.prop("disabled", true);
			}
			if (data.value) {
				input.val(data.value);
			}
			input.on("dblclick", function () {
				$(this).val("");
			});
			return input;
		},
		dateMonthFromTo: function (target, data) {
			var monthWrap = $("<span/>").appendTo(target).css({ "display": "inline-block" });
			var input = $("<input/>").appendTo(monthWrap).attr({ "type": "text", "id": data.id, "aria-label": "Date-Time", "name": data.name, "autocomplete": "off", "dataType": data.dataType, "readonly": true, "must": data.must, "title": data.title });
			var underline = $('<b> ~ </b>').appendTo(monthWrap);
			var input1 = $("<input/>").appendTo(monthWrap).attr({ "type": "text", "id": data.id1, "aria-label": "Date-Time", "name": data.name1, "autocomplete": "off", "dataType": data.dataType, "readonly": true, "must": data.must, "title": data.title1 });
		
			var wrapper = $("<div/>").appendTo(target).attr({ "id": data.id + '_wrapper' });
			var wrapper1 = $("<div/>").appendTo(target).attr({ "id": data.id1 + '_wrapper' });
			let monthPicker = new tui.DatePicker('#' + data.id + '_wrapper', {
				// date: new Date(),
				input: {
					element: '#' + data.id,
					 format: 'yyyy-MM'
				},
				type: 'month',
				language: 'ko'
			});
			
			let monthPicker1 = new tui.DatePicker('#' + data.id1 + '_wrapper', {
				// date: new Date(),
				input: {
					element: '#' + data.id1,
					 format: 'yyyy-MM'
				},
				type: 'month',
				language: 'ko'
			});
			if (data.disable == true) {
				input.prop("disabled", true);
			}
			if (data.value) {
				input.val(data.value);
			}
			if (data.onChange) {
				input.change(function () {
					data.onChange.call(this, this);
				});
			}
			input.on("dblclick", function () {
				$(this).val("");
			});
			if (data.disable == true) {
				input1.prop("disabled", true);
			}
			if (data.value1) {
				input1.val(data.value1);
			}
			if (data.onChange) {
				input1.change(function () {
					data.onChange.call(this, this);
				});
			}
			input1.on("dblclick", function () {
				$(this).val("");
			});
			return {
				input: input,
				input1: input1
			};
		},
		dateFromTo: function (target, data) {
			var dateWrap = $("<span/>").appendTo(target).css({ "display": "inline-block" });
			var input = $("<input/>").appendTo(dateWrap).attr({ "type": "text", "id": data.id, "name": data.name, "autocomplete": "off", "dataType": data.dataType, "must": data.must, "title": data.title });
			var underline = $('<b> ~ </b>').appendTo(dateWrap);

			var input1 = $("<input/>").appendTo(dateWrap).attr({ "type": "text", "id": data.id1, "name": data.name1, "autocomplete": "off", "dataType": data.dataType, "must": data.must, "title": data.title1 });
			$(input).datepicker({
				showButtonPanel: true,
				showOtherMonths: true,
				selectOtherMonths: true,
				numberOfMonths: 1,
				changeMonth: true,
				changeYear: true,
				beforeShow: function () {
					setTimeout(function () {
						$('.ui-datepicker').css('z-index', 99999999);
					}, 0);
				}
			});
			$(input1).datepicker({
				showButtonPanel: true,
				showOtherMonths: true,
				selectOtherMonths: true,
				numberOfMonths: 1,
				changeMonth: true,
				changeYear: true,
				beforeShow: function () {
					setTimeout(function () {
						$('.ui-datepicker').css('z-index', 99999999);
					}, 0);
				}
			});

			$(input).on("input", function (event) {
				var input = event.target;
				var value = input.value;

				var validFormat = /^\d{4}(\/|-)\d{2}(\/|-)\d{2}$/;
				if (!validFormat.test(value)) {
					value = value.replace(/[^\d\/]/g, '');
					value = value.slice(0, 10);
					value = value.replace(/(\d{4})(\d{2})(\d{2})/, '$1/$2/$3');
					input.value = value;
					if (validFormat.test(input.value)) {
						if (!isNaN(Date.parse(value))) {
							$(this).datepicker("setDate", value);
						} else {
							input.value = "";
							$.alert("유효하지 않은 날짜입니다.");
						}
					}
				} else {
					if (!isNaN(Date.parse(value))) {
						$(this).datepicker("setDate", value);
					} else {
						input.value = "";
						$.alert("유효하지 않은 날짜입니다.");
					}
				}
			});

			$(input1).on("input", function (event) {
				var input = event.target;
				var value = input.value;

				var validFormat = /^\d{4}(\/|-)\d{2}(\/|-)\d{2}$/;
				if (!validFormat.test(value)) {
					value = value.replace(/[^\d\/]/g, '');
					value = value.slice(0, 10);
					value = value.replace(/(\d{4})(\d{2})(\d{2})/, '$1/$2/$3');
					input.value = value;
					if (validFormat.test(input.value)) {
						if (!isNaN(Date.parse(value))) {
							$(this).datepicker("setDate", value);
						} else {
							input.value = "";
							$.alert("유효하지 않은 날짜입니다.");
						}
					}
				} else {
					if (!isNaN(Date.parse(value))) {
						$(this).datepicker("setDate", value);
					} else {
						input.value = "";
						$.alert("유효하지 않은 날짜입니다.");
					}
				}
			});
			$(input).on("focusout", function (event) {
				var input = event.target;
				var value = input.value;

				var validFormat = /^\d{4}(\/|-)\d{2}(\/|-)\d{2}$/;
				if (!validFormat.test(value)) {
					input.value = "";
				}
			});

			$(input1).on("focusout", function (event) {
				var input = event.target;
				var value = input.value;

				var validFormat = /^\d{4}(\/|-)\d{2}(\/|-)\d{2}$/;
				if (!validFormat.test(value)) {
					input.value = "";
				}
			});
			if (data.format) {
				$(input).datepicker("option", "dateFormat", data.format);
				$(input1).datepicker("option", "dateFormat", data.format);
			}
			if (data.disable == true) {
				input.prop("disabled", true);
				input1.prop("disabled", true);
			}
			if (data.value) {
				input.val(data.value);
			}
			if (data.value1) {
				input1.val(data.value1);
			}
			input.on("dblclick", function () {
				$(this).val("");
				if (data.onChange) data.onChange.call(this);
			});
			input1.on("dblclick", function () {
				$(this).val("");
				if (data.onChange) data.onChange.call(this);
			});
			if (data.onChange) {
				input.change(function () {
					data.onChange.call(this);
				});
				input1.change(function () {
					data.onChange.call(this);
				});
			}
			return {
				input: input,
				input1: input1
			};
		},
		customize: function (target, data) {
			target.html(data.html);
			if (target.find('select')) {
				target.find('select').val(data.value);
			}
			if (data.data) {
				if (data.inputId) {
					var input = $("#" + data.inputId);
					var dataParam = (data.dataParam) ? data.dataParam : {};
					if (data.value) {
						dataParam["value"] = data.value;
					} else {
						if (!input.attr("id")) dataParam["value"] = "";
					}
					data.data.call(this, input, dataParam);
				}
			}
		},
		must: function (target, type) {
			var title = target.parents(".inputArea").find(".inputTitle");
			if (type == true) {
				target.attr("must", true);
				title.html("<span class='must'>*</span>" + title.html());
			} else {
				target.attr("must", null);
				title.find("span.must").remove();
			}
		},
		attach: function (target, data) {
			var attachArea = $("<div/>").appendTo(target).addClass("attachArea").attr({ "id": data.id, "name": data.name });
			var maxSize = (data.maxSize) ? data.maxSize : 500;
			file.make({
				target: data.id
				, buttonText: "내 PC에서 파일 찾기"
				, accept: data.accept
				, single: data.single
				, multiple: data.multiple
				, maxSize: maxSize
				, row: data.row
				, path: data.path
				, makeType: data.makeType
				, targetName: data.targetName
				, preview: data.preview
				, maxCount: data.maxCount
				, startHandler: function () {
					$("#fu_wrap").show();
				}
			});
		},
		switch: function (target, data) {
			let type = (data.checkbox == true ? "checkbox" : "radio");
			let wrap = $("<div/>").appendTo(target).addClass("switchTab create");
			let label_length = (data.labels) ? data.labels.length : 1;
			for (i = 0; i < label_length; i++) {
				let label = $("<label/>").appendTo(wrap).css("flex", i + 1);
				let input_switch = $("<input/>").appendTo(label).addClass("switch_" + type).attr({
					"type": type,
					"name": data.id + (data.checkbox == true ? "[]" : ""),
					"id": data.id,
					"value": data.labels[i]
				});
				if (data.checked == true) {
					input_switch.prop("checked", true);
				}
				if (data.disable == true || data.readonly == true) {
					input_switch.prop("disabled", true);
					wrap.addClass("disable");
				}
				let span = $("<span/>").appendTo(label).html(data.labels[i]);
				if (data.id == "week") {
					if (data.labels[i] == '일') {
						span.css("color", "#CE2020");
					} else if (data.labels[i] == '토') {
						span.css("color", "#2020CE");
					}
				}
			}
			return wrap;
		},
		multiSwitch: function (target, data) {
			var input = null;
			var width = (data.width) ? data.width - 16 : 60 - 16;
			width = (data.switchWidth) ? data.switchWidth : width;
			var subLabel = $("<label/>").appendTo(target).addClass("subtitle").text(data.label);
			subLabel.css("float", "left");
			var labelWrap = $("<label/>").appendTo(target).addClass("switchWrap").width(width);

			labelWrap.css("float", "left");
			subLabel.css("margin-right", "3px");
			if (data.margin) {
				labelWrap.css("margin-top", "8px");
				subLabel.css("margin-top", "14px");
			}
			if (data.left != 0) {
				subLabel.css("margin-left", data.left + "px");
			}

			input = $("<input/>").appendTo(labelWrap).attr({ "type": "checkbox", "id": data.id, "name": data.id }).addClass("switchInput");
			var label = $("<span/>").appendTo(labelWrap).addClass("switchLabel").attr({ "dataOn": "ON", "dataOff": "OFF", "width": width });
			var handle = $("<span/>").appendTo(labelWrap).addClass("switchHandle");
			if (data.checked == true) {
				input.prop("checked", true);
			}
			if (data.readonly == true) {
				input.prop("disabled", true);
			}
		},
	}
};