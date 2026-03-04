var mesConfig = {
	// 조립 그룹
	is_assembly: function (company) {
		if (company === undefined || company === null || company === "") {
			company = sessionStorage.getItem("company");
		}
		return company === "L02460" || company === "L07880";
	},
	// 고도화 그룹
	is_noncore: function (company) {
		if (company === undefined || company === null || company === "") {
			company = sessionStorage.getItem("company");
		}
		return base.company == 'L02460' || base.company == 'LZ0006';
	},
	// S&K
	is_snk: function (company) {
		if (company === undefined || company === null || company === "") {
			company = sessionStorage.getItem("company");
		}
		return base.company == 'L02460';
	},
};

var urlParam = {
	get: function (key) {
		key = key.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
		var regex = new RegExp("[\\?&]" + key + "=([^&#]*)");
		var results = regex.exec(location.search);
		return results == null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
	},
	set: function (key, value) {
		var results = "?";
		var href = location.search.replace(/\?/g, "");
		href = href.split("&");
		var regex = new RegExp("([^&#]*)=([^&#]*)");
		var k = 0;
		for (var i = 0; i < href.length; i++) {
			var result = regex.exec(href[i]);
			if (result[0]) {
				if (result[1] == key) {
					results += result[1] + "=" + value + "&";
					k++;
				} else {
					results += result[1] + "=" + result[2] + "&";
				}
			}
		}
		if (k == 0) {
			results += key + "=" + value + "&";
		}
		return results.slice(0, -1);
	}
}

var hash = {
	get: function (key) {
		var hashs = decodeURIComponent(window.location.hash.substr(1));
		var obj = hashs.replace("#", "");
		var result = [];
		var val = obj.split("&");
		for (var i = 0; i < val.length; i++) {
			var tmp = val[i].split("=");
			if (tmp[0] == key) {
				return result[tmp[0]] = tmp[1];
				break;
			}
			result[tmp[0]] = tmp[1];
		}
		if (key) {
			return "";
		} else {
			return result;
		}
	},
	set: function (option) {
		var hashs = decodeURIComponent(window.location.hash.substr(1));
		var str = "";
		var param = this.array();
		for (var param_key in param) {
			var param_value = param[param_key];
			var cnt = 0;
			for (var key in option) {
				if (key == param_key) {
					cnt++;
				}
			}
		}
		for (var key in option) {
			var value = option[key];
			str += "&" + key + "=" + value;
		}
		if (str.charAt(0) === '&') {
			str = str.slice(1);
		}
		if (hashs != str) {
			window.location.hash = "#" + encodeURIComponent(str);
		} else {
			return false;
		}
	},
	add: function (option) {
		var hashs = decodeURIComponent(window.location.hash.substr(1));
		var str = "";
		var param = this.array();
		for (var param_key in param) {
			var param_value = param[param_key];
			var cnt = 0;
			for (var key in option) {
				if (key == param_key) {
					cnt++;
				}
			}
			if (cnt == 0) {
				if (param_key) {
					str += "&" + param_key + "=" + param_value;
				}
			}
		}
		for (var key in option) {
			var value = option[key];
			str += "&" + key + "=" + value;
		}
		if (str.charAt(0) === '&') {
			str = str.slice(1);
		}
		window.location.hash = "#" + encodeURIComponent(str);
	},
	array: function () {
		var hashs = decodeURIComponent(window.location.hash.substr(1));
		var obj = hashs.replace("#", "");
		var result = [];
		var val = obj.split("&");
		for (var i = 0; i < val.length; i++) {
			var tmp = val[i].split("=");
			result[tmp[0]] = tmp[1];
		}
		if ($(".searchBody").length > 0) {
			result = $(".searchBody").serialize(result, { type: "hashmap" });
		}
		if (hash.get("multiSearch")) {
			var multi = JSON.parse(hash.get("multiSearch"));
			for (key in multi) {
				delete result[key];
			}
		}
		return result;
	},
	change: function (handler) {
		handler.call(this);
	}
}

$.datepicker.setDefaults({
	dateFormat: 'yy/mm/dd',
	prevText: '이전 달',
	nextText: '다음 달',
	monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
	monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
	dayNames: ['일', '월', '화', '수', '목', '금', '토'],
	dayNamesShort: ['일', '월', '화', '수', '목', '금', '토'],
	dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
	showMonthAfterYear: true,
	yearSuffix: '년',
	weekHeader: '주'
});

function Comma(val) {
	while (/(\d+)(\d{3})/.test(val.toString())) {
		val = val.toString().replace(/(\d+)(\d{3})/, '$1' + ',' + '$2');
	}
	return val;
}

function isEndWithConsonant(str) {
	var finalChrCode = str.charCodeAt(str.length - 1)
	// 0 = 받침 없음, 그 외 = 받침 있음
	var finalConsonantCode = (finalChrCode - 44032) % 28
	return finalConsonantCode !== 0
};

function attrToArray(obj) {
	var param = {};
	for (var i = 0; i < obj[0].attributes.length; i++) {
		param[obj[0].attributes[i].name] = obj[0].attributes[i].nodeValue;
	}
	return param;
}

function loadCss(url, id) {
	removeCss(id);
	var head = document.getElementsByTagName('head')[0];
	var css = document.createElement('link');
	css.rel = 'stylesheet';
	css.href = url + "?date=" + Date.now();
	css.id = id;
	head.appendChild(css);
}

function removeCss(id) {
	var allsuspects = document.getElementsByTagName("link");
	for (var i = 0; i < allsuspects.length; i++) {
		if (allsuspects[i].id == id) {
			$(allsuspects[i]).remove();
		}
	}
}

function stripTags(str) {
	try {
		return str.replace(/(<([^>]+)>)/ig, "");
	} catch (e) {
	}
}

function loadJs(url, callback, id) {
	removeJs(id);
	var head = document.getElementsByTagName('head')[0];
	var script = document.createElement('script');
	script.type = 'text/javascript';
	script.src = url + "?date=" + Date.now();
	script.id = id;

	script.onreadystatechange = callback;
	script.onload = callback;
	head.appendChild(script);
}

function removeJs(id) {
	var allsuspects = document.getElementsByTagName("script");
	for (var i = 0; i < allsuspects.length; i++) {
		if (allsuspects[i].id == id) {
			$(allsuspects[i]).remove();
		}
	}
}

String.prototype.toEncrypt = function () {
	var result = "";
	for (var i = 0; i < this.length; i++) {
		result += (this[i].charCodeAt(0).toString(16)).substr(-4);
	}
	return result;
}

function selectText(obj) {
	if (document.selection) { // IE
		var range = document.body.createTextRange();
		range.moveToElementText(obj);
		range.select();
	} else if (window.getSelection) {
		var range = document.createRange();
		range.selectNode(obj);
		window.getSelection().removeAllRanges();
		window.getSelection().addRange(range);
	}
}

function unSelectText() {
	if (document.selection) { // IE
		var range = document.body.createTextRange();
		range.select();
	} else if (window.getSelection) {
		var range = document.createRange();
		window.getSelection().removeAllRanges();
	}
}


function log(str) {
	try {
		if (str.toString() == "[object FormData]") {
			for (var pair of str.entries()) {
				console.log(pair[0] + ':' + pair[1]);
			}
		} else {
			//console.log(str);
		}
	} catch (e) {
	}
}

$.fn.serialize = function (results, option) {
	var results = (results) ? results : [];
	var option = (option) ? option : {};
	$(this).find("input,textarea,select").each(function (i) {
		var id = $(this).attr("id");
		var name = $(this).attr("name");
		if ($(this).val()) {
			if (option.type == "hashmap") {
				var array = results;
			} else {
				var array = {};
			}
			if ($(this).attr("type") == "checkbox") {
				//				log($(this).prop("checked"));
				if ($(this).prop("checked") == true) {
					array[id] = $(this).val();
				}
			} else if ($(this).attr("type") == "radio") {
				if ($(this).prop("checked") == true) {
					array[name] = $(this).val();
				}
			} else {
				if (!id && name) {
					array[name] = $(this).val();
				} else {
					array[id] = $(this).val();
				}
			}
			if (option.type == "hashmap") {
			} else {
				results.push(array);
			}
		}
	});
	return results;
}

/**
 * 문자열이 빈 문자열인지 체크하여 기본 문자열로 리턴한다.
 * @param str			: 체크할 문자열
 * @param defaultStr	: 문자열이 비어있을경우 리턴할 기본 문자열
 */
function nvl(str, defaultStr) {
	if (typeof defaultStr == "undefined" || defaultStr == null || defaultStr == "") {
		defaultStr = "";
	}
	if (typeof str == "undefined" || str == null || str == "") {
		str = defaultStr;
	}
	return str;
}

var common = {
	makeParam: function (dataParam) {
		var param = {};
		if (dataParam) {
			dataParam = $.makeArray(dataParam);
			for (var i = 0; i < dataParam.length; i++) {
				var keys = $.map(dataParam[i], function (value, key) { return key; });
				for (var j = 0; j < keys.length; j++) {
					param[keys[j]] = dataParam[i][keys[j]];
				}
			}
		}
		return param;
	},
	getToday: function (type, date, diff) {
		if (date) {
			date = date.replace("-", "/");
			var today = new Date(date);
		} else {
			var today = new Date();
		}
		if (diff) {
			today.setDate(today.getDate() + diff);
		}
		var year = today.getFullYear();
		var month = ((today.getMonth() + 1) < 10) ? "0" + (today.getMonth() + 1) : (today.getMonth() + 1);
		var day = (today.getDate() < 10) ? "0" + today.getDate() : today.getDate();
		var hour = (today.getHours() < 10) ? "0" + today.getHours() : today.getHours();
		var minute = (today.getMinutes() < 10) ? "0" + today.getMinutes() : today.getMinutes();
		var second = (today.getSeconds() < 10) ? "0" + today.getSeconds() : today.getSeconds();
		if (type == "1") {
			return year + "/" + month + "/" + day + " " + hour + ":" + minute + ":" + second;
		} else if (type == "2") {
			return year + "-" + month + "-" + day;
		} else if (type == "3") {
			return year + "." + month + "." + day;
		} else if (type == "4") {
			return year + "/" + month + "/" + day;
		} else if (type == "5") {
			return year + "-" + month + "-" + day + " " + hour + ":" + minute + ":" + second;
		} else if (type == "6") {
			return year + "/" + month + "/" + day + " " + hour + ":" + minute;
		} else {
			return year + "" + month + "" + day;
		}
	},
	dateCheck: function (start, end) {
		let today = new Date();
		let startDate = new Date(start);
		let endDate = new Date(end);
		if (startDate > endDate) {
			//console.log('시작일이 종료일보다 클 수 없습니다.')
			return 'E01';
		}
		if (endDate > today.setMinutes(today.getMinutes() + 30)) {
			//console.log('종료일이 현재보다 클 수 없습니다.')
			return 'E02';
		}
		return;
	},
	getYears: function (obj, dataParam) {
		var date = new Date();
		var currentYear = date.getFullYear();
		$(obj).html("<option value=''></option>");
		for (var i = (currentYear - dataParam.from); i <= (currentYear + dataParam.to); i++) {
			$(obj).append($("<option value='" + i + "' title='" + i + "'>" + i + "</option>"));
		}
	},
	getMonths: function (obj, dataParam) {
		$(obj).html("<option value=''></option>");
		for (var i = 1; i <= 12; i++) {
			$(obj).append($("<option value='" + i + "' title='" + i + "'>" + i + "</option>"));
		}
	},
	getPlant: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/plant/read",
			data: param,
			async: false,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.plant + "' title='" + (data.plant_name ? data.plant_name : "") + "'>" + data.plant + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							if ($(obj).get(0).tagName == "DATALIST") {
								$(obj).prev().val(param.value);
							} else {
								$(obj).val(param.value);
							}
						}, 10);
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
	getPlantLi: function (obj, dataParam,check) {
		var param = common.makeParam(dataParam);
		var url ='';
		if(check){
			url="/mes/master/jigtool/work/custListRead";
		}else{
			url="/mes/master/plant/read";
		}
		$.ajax({
			type: "POST",
			dataType: "json",
			url: url,
			data: param,
			success: function (json, status, res) {
				try {
					if(check =="multi"){
						$(obj).append(('<div style="display: flex;align-items: center;background:linear-gradient(to bottom, white, #F0F0F0)"><input type="checkbox" name="all" style="margin-left:5px;">' +"<li data-value='all'>" + "(모두선택)" + "</li></div>"));
					}
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if(check =="multi"){
							$(obj).append(('<div style="display: flex;align-items: center;background:linear-gradient(to bottom, white, #F0F0F0)"><input type="checkbox"name="cust" data-value ="'+data.plant+'" style="margin-left:5px;">' +"<li data-value='" + data.plant + "'>" + data.plant_name + "</li></div>"));
						}else{
							$(obj).append(("<li style='background:linear-gradient(to bottom, white, #F0F0F0)' data-value='" + data.plant + "'>" + data.plant_name + "</li>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).prev().val(param.value);
						}, 10);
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
	getPlantDivision: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/partprice/readDivision",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.plant_division + "' title='" + (data.plant_division ? data.plant_division : "") + "'>" + data.plant_division + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getProject: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/project/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.project_code + "'>" + (data.project_name ? data.project_name : "") + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							if ($(obj).get(0).tagName == "DATALIST") {
								$(obj).prev().val(param.value);
							} else {
								$(obj).val(param.value);
							}
						}, 10);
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
	getProjectLi: function (obj, dataParam,check) {
		var param = common.makeParam(dataParam);
		var url ='';
		if(check){
			url="/mes/master/jigtool/work/projectListRead";
		}else{
			url="/mes/master/project/read";
		}
		
		$.ajax({
			type: "POST",
			dataType: "json",
			url: url,
			data: param,
			success: function (json, status, res) {
				try {
					if(check =="multi"){
						$(obj).append(('<div style="display: flex;align-items: center;background:linear-gradient(to bottom, white, #F0F0F0);">' +"<li data-value='all' style='width:100px;'>" + '&nbsp;' + "</li></div>"));
					}
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if(check =="multi"){
							$(obj).append(('<div style="display: flex;align-items: center;background:linear-gradient(to bottom, white, #F0F0F0)"><input type="checkbox"name="project" data-value ="'+data.project_code+'" style="margin-left:5px;">' +"<li data-value='" + data.project_code + "'>" + data.project_name + "</li></div>"));
						}else{
							$(obj).append($("<li style = 'background:linear-gradient(to bottom, white, #F0F0F0);' data-value='" + data.project_code + "'>" + (data.project_name ? data.project_name : "") + "</li>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).prev().val(param.value);
						}, 10);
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
	getProjectName: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/project/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.project_name + "'>" + (data.project_name ? data.project_name : "") + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getProjectCode: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/project/readCode",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.project_code + "'>" + (data.project_name ? data.project_name : "") + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getToolCdLi: function (obj, dataParam,check) {
		var param = common.makeParam(dataParam);
		var url ='';
		url="/mes/master/jigtool/work/toolCdListRead";
		
		$.ajax({
			type: "POST",
			dataType: "json",
			url: url,
			data: param,
			success: function (json, status, res) {
				try {
					if(check =="multi"){
						$(obj).append(('<div style="display: flex;align-items: center;background:linear-gradient(to bottom, white, #F0F0F0);">' +"<li data-value='all' style='width:100px;'>" + '&nbsp;' + "</li></div>"));
					}
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if(check =="multi"){
							$(obj).append(('<div style="display: flex;align-items: center;background:linear-gradient(to bottom, white, #F0F0F0)"><input type="checkbox"name="toolCd" data-value ="'+data.tool_cd+'" style="margin-left:5px;">' +"<li data-value='" + data.tool_cd + "'>" + data.tool_cd + "</li></div>"));
						}else{
							$(obj).append($("<li style = 'background:linear-gradient(to bottom, white, #F0F0F0);width:100px' data-value='" + data.tool_cd + "'>" + (data.tool_cd ? data.tool_cd : "") + "</li>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).prev().val(param.value);
						}, 10);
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
	getWorkCenter: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (data.ccr_flag == 'X') {
							$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "'>[CCR] " + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						} else {
							$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "'>" + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getWorkCenterName: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (data.ccr_flag == 'X') {
							$(obj).append($("<option value='" + data.name + "' seq='" + data.seq + "'>[CCR] " + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						} else {
							$(obj).append($("<option value='" + data.name + "' seq='" + data.seq + "'>" + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getWorkCenterExternal: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/readExternal",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (data.ccr_flag == 'X') {
							$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "'>[CCR] " + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						} else {
							$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "'>" + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getCommonCode: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		var allCode = (param.allCode) ? param.allCode : "true";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/common/getCommonCode",
			data: param,
			success: function (json, status, res) {
				try {
					if (allCode == "true") {
						$(obj).html("<option value=''></option>");
					}
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + data.code + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + (data.code_name ? data.code_name : "") + "</option>"));
						} else if (viewType == "reverse") {
							$(obj).append($("<option value='" + data.code_name + "' title='" + (data.code) + "'>" + (data.code) + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getShiftCode: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/shift/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.code + "'>" + (data.name ? data.name : "") + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getUomCode: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/common/getUomCode",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.uom + "' " + selected + ">" + (data.uom ? data.uom : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getOrderCategory: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/orderCategory/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.category + "' " + selected + ">" + (data.name ? data.name : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getEquipment: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/equipment/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.seq + "' " + selected + " spindle='" + data.spindle + "'>" + (data.equipment_name ? data.equipment_name : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getEquipmentName: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/equipment/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.equipment_name + "' " + selected + " spindle='" + data.spindle + "'>" + (data.equipment_name ? data.equipment_name : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getEquipmentDataList: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/equipment/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.equipment_code + "' " + selected + " spindle='" + data.spindle + "'>" + (data.equipment_name ? data.equipment_name : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getEquipmentCategory: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/equipment/category",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.code_name + "' title='" + (data.code_name ? data.code_name : "") + "'>" + data.name + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getDepartment: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/user/getDepartment",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.department + "' " + selected + ">" + (data.department) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getDepartNm: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/department/getDepartCd",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.department + "' name='" + data.depart_cd + "' " + selected + ">" + (data.department) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
					$(obj).change(function (e) {
						var target = e.currentTarget;
						$("#depart_cd").val(target.options[target.selectedIndex].getAttribute("name")).prop("selected", true);
					});
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getAssemblyDepartment: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/pop/departmentRead",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.depart_cd + "' " + selected + ">" + (data.department) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getDepartCd: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/department/getDepartCd",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.depart_cd + "' " + selected + ">" + (data.depart_cd) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getBreakType: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/breakType/list",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.break_type + "' " + selected + ">" + (data.break_type) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getTypeVersion: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/typeVersion/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append("<option value='" + data.tv + "'>" + (data.tv) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	getCyclespec: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/cyclespec/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append("<option value='" + data.cyclespec + "'>" + (data.cyclespec) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	getSafetyClass: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/safetyClass/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append("<option value='" + data.safe_class + "'>" + (data.safe_class) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	getCallsign: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/callsign/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append("<option value='" + data.cllsgn_cd + "'>" + (data.cllsgn_cd) + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	getAssemblyWorkCenter: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/workcenter/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.workct_code + "' seq='" + data.assemb_workct_seq + "'>" + data.workct_code + " - " + (data.workct_nm ? data.workct_nm : "") + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.workct_code + "' seq='" + data.assemb_workct_seq + "'>" + (data.workct_nm ? data.workct_nm : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getAssemblyMachine: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/machine/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.machne_code + "' seq='" + data.machne_seq + "'>" + machne_code + " - " + (data.machne_nm ? data.machne_nm : "") + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.machne_code + "' seq='" + data.machne_seq + "'>" + (data.machne_nm ? data.machne_nm : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getAssemblyMachineType: function (obj, dataParam, handler) {
		$(obj).html("<option value=''></option>");
		$(obj).append($("<option value='MACHINE'>MACHINE</option>"));
		$(obj).append($("<option value='JIG'>JIG</option>"));
	},
	getAssemblyCalendarWorkCenter: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/factoryCalendar/workcenterRead",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (data.category == 'M') {
							$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "' category='" + data.category + "'>[CCR] " + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						} else {
							$(obj).append($("<option value='" + data.workcenter + "' seq='" + data.seq + "' category='" + data.category + "'>" + data.workcenter + " - " + (data.name ? data.name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getUser: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/worker/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.user_id + "' seq='" + data.seq + "'>" + data.worker_name + " (" + (data.department ? data.department : "-") + "" + ")</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getUserName: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/worker/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.worker_name + "' seq='" + data.seq + "'> (" + (data.department ? data.department : "-") + "" + ")</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getMasterUser: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/user/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.user_id + "' seq='" + data.seq + "'>" + data.name + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getAssemblyUser: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/worker/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.worker_id + "' seq='" + data.assemb_worker_seq + "'>" + data.worker_name + " (" + (data.worker_department ? data.worker_department : "-") + "" + ")</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getAssemblyMaterial: function (obj, dataParam, handler, objNm) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/material/readCdNm",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.mtrial_code + "' id='" + data.mtrial_code + "' desc='" + data.desc + "'>" + data.desc + "</option>"));
						if (objNm != null) {
							$(objNm).append($("<option value='" + data.desc + "'>" + data.mtrial_code + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getAssemblySchedule: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/apsAssembly/apsAssembly/scheduleSelectBox",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''>전체</option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.code + "'>" + data.code + " - " + (data.name ? data.name : "") + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.code + "'>" + (data.name ? data.name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	chkEmpty: function (value) {
		if (value === null) return true
		if (typeof value === 'undefined') return true
		if (typeof value === 'string' && value === '') return true
		if (Array.isArray(value) && value.length < 1) return true
		if (typeof value === 'object' && value.constructor.name === 'Object' && Object.keys(value).length < 1 && Object.getOwnPropertyNames(value) < 1) return true
		if (typeof value === 'object' && value.constructor.name === 'String' && Object.keys(value).length < 1) return true // new String()
		if (typeof value === 'object' && value.constructor.name === 'Array' && Object.keys(value).length < 1) return true
		if (typeof value === 'object' && value.constructor.name === 'r' && Object.keys(value).length < 1) return true

		return false
	},
	chkNotEmpty: function (value) {
		return !common.chkEmpty(value);
	},
	openedPopup: object = null,
	/*
	 * 팝업호출
	 */
	openPopup: function (url, param, specs) {
		let _specs = !common.chkEmpty(specs) ? specs : "toolbar=no, menubar=no, scrollbars=yes, resizable=no, location=no, width=1200, height=1000, left=0, top=0";
		let _action = url;
		let _regExp = /^_popupOpener[0-9]+$/;
		let _popTitle = _regExp.test(window.name) ? "_popupOpener" + (Number(window.name.replace(/^_popupOpener/, "")) + 1) : "_popupOpener1";
		let _frmPopup = $("#_frm_popup");
		let _method = common.chkEmpty(param["method"]) ? "post" : param["method"];
		if (common.chkEmpty(_frmPopup[0])) {
			$(document.body).append($('<form id="_frm_popup" style="display: none;" method="' + _method + '"></form>'));
			_frmPopup = $("#_frm_popup");
		}
		let _param_keys = Object.keys(param);
		let _param_vals = Object.values(param);
		for (let i = 0; i < _param_keys.length; i++) {
			let _paramKey = _param_keys[i];
			let _paramVal = _param_vals[i];
			if (_paramKey != "method") {
				//			if(_paramKey != "method" && _paramKey != "capImg") {
				_frmPopup.append($('<input id="' + _paramKey + '" name="' + _paramKey + '">').val(_paramVal));
			}
		}
		//팝업오픈한 메뉴코드 파라미터로 추가
		if (main.nowMenu) {
			_frmPopup.append($('<input id="openMenuCode" name="openMenuCode">').val(main.nowMenu.menu_cd));
		}

		//팝업 가운데로 띄우기
		let openToCenter = nvl(param.openToCenter, "Y");
		if (openToCenter == "Y") {
			let _arrSpecs = _specs.split(",");
			let _mapSpecs = {};
			if (_arrSpecs.length > 0) {

				_arrSpecs.forEach(function (spec) {
					let _spec_split = spec.split("=");
					_mapSpecs[_spec_split[0].trim()] = _spec_split[1].trim();

				});

				let popupWidth = _mapSpecs.width;
				let popupHeight = _mapSpecs.height;

				let left = (screen.availWidth - popupWidth) / 2;
				if (window.screenLeft < 0) {
					left += window.screen.width * -1;
				}
				else if (window.screenLeft > window.screen.width) {
					left += window.screen.width;
				}

				let top = (screen.availHeight - popupHeight) / 2 - 10;

				_mapSpecs.left = left;
				_mapSpecs.top = top;

				let _spec_keys = Object.keys(_mapSpecs);
				let _spec_vals = Object.values(_mapSpecs);

				let _tmp_specs = "";
				for (let i = 0; i < _spec_keys.length; i++) {
					_tmp_specs += ", " + _spec_keys[i] + "=" + _spec_vals[i];
				}

				_specs = _tmp_specs.substring(1, _tmp_specs.length);
			}
		}

		common.openedPopup = window.open('', _popTitle, _specs);

		_frmPopup[0].action = _action;
		_frmPopup[0].target = _popTitle;
		_frmPopup[0].submit();
		setTimeout(() => {
			_frmPopup.remove();
		}, 1000);
		return common.openedPopup;
	},
	/**
	 * 팝업 닫기 (레이어팝업 포함)
	 */
	closePopup: function () {
		let _regExp = /^_popupOpener[0-9]+$/;
		if (_regExp.test(window.name)) {
			if (opener.common.openedPopup != null) {
				common.openedPopup = null;
			}
			window.close();
		} else {
			if (parent.common.openedPopup != null) {
				common.openedPopup = null;
			}
			parent.popup.close();
		}
	},
	getRoutingUserAuth: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/routingApproval/routingUserAuthRead",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.user_id + "'>" + data.user_id + "-" + data.name + " (" + (data.department ? data.department : "-") + "" + ")</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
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
	getWorkCenterPlantDivision: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/readPlantDivision",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''>전체</option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.plant_division + "' title='" + (data.plant_division ? data.plant_division : "") + "'>" + data.plant_division + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getWorkCenterClass: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/workcenter/readClass",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''>전체</option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append($("<option value='" + data.workct_class + "' title='" + (data.workct_class ? data.workct_class : "") + "'>" + data.workct_class + "</option>"));
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	touchDrag: function (target) {
		function touchHandler(event) {
			var touches = event.changedTouches;
			var first = touches[0];
			var type = "";

			switch (event.type) {
				case "touchstart":
					type = "mousedown";
					break;
				case "touchmove":
					type = "mousemove";
					break;
				case "touchend":
					type = "mouseup";
					break;
				default:
					return;
			}

			var option = {
				bubbles: true,
				cancelable: true,
				view: window,
				clickCount: 1,
				screenX: first.screenX,
				screenY: first.screenY,
				clientX: first.clientX,
				clientY: first.clientY,
				ctrlKey: false,
				altKey: false,
				shiftKey: false,
				metaKey: false,
				button: 0,
				relatedTarget: null
			};

			var simulateEvent = new MouseEvent(type, option);

			first.target.dispatchEvent(simulateEvent);
			event.preventDefault();
		}
		target.on("touchstart", touchHandler);
		target.on("touchmove", touchHandler);
		target.on("touchend", touchHandler);
	},
	getNCommonCode: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/nfront/common/getCommonCode",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + data.code + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + (data.code_name ? data.code_name : "") + "</option>"));
						} else if (viewType == "codeName") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + data.code + " - " + (data.code_name ? data.code_name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getNCommonCodeSync: function (dataParam) {
		var param = common.makeParam(dataParam);
		var result = null;
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/nfront/common/getCommonCode",
			data: param,
			async: false,
			success: function (json, status, res) {
				try {
					result = json;
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
		return result;
	},
	getWarehouse: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/inventory/warehouse/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.warehouse + "' title='" + (data.name ? data.name : "") + "'>" + data.warehouse + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.warehouse + "' title='" + (data.name ? data.name : "") + "'>" + (data.name ? data.name : "") + "</option>"));
						} else if (viewType == "codeName") {
							$(obj).append($("<option value='" + data.warehouse + "' title='" + (data.name ? data.name : "") + "'>[" + data.warehouse + "] " + (data.name ? data.name : "") + "</option>"));
						} else if (viewType == "all") {
							$(obj).append($("<option value='" + data.warehouse + "' title='" + (data.name ? data.name : "") + "'>[ " + data.plant + " | " + data.warehouse + " ] " + (data.name ? data.name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
					result = json;
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	getWarehouseSync: function (dataParam) {
		var param = common.makeParam(dataParam);
		var result = null;
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/inventory/warehouse/read",
			data: param,
			async: false,
			success: function (json, status, res) {
				try {
					result = json;
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
		return result;
	},
	getCodeMaster: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		var viewType = (param.viewType) ? param.viewType : "name";
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/system/common/readCodeMaster",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						if (viewType == "value") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + data.code + "</option>"));
						} else if (viewType == "name") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + (data.code_name ? data.code_name : "") + "</option>"));
						} else if (viewType == "codeName") {
							$(obj).append($("<option value='" + data.code + "' title='" + (data.code_name ? data.code_name : "") + "'>" + data.code + " - " + (data.code_name ? data.code_name : "") + "</option>"));
						}
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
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
	getComp: function (obj, dataParam) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/comp/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.comp_cd + "' " + selected + ">" + (data.comp_nm ? data.comp_nm : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getVendorList: function(obj, dataParam, handler){
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/system/vendor/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='" + data.vendor_id + "' " + selected + ">" + (data.vendor_name ? data.vendor_name : "") + "</option>");
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getProjectDataList: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/project/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append(`<option value='${data.project_code}'>${(data.project_name ? data.project_name : "")}</option>`);
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getPlantDataList: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/plant/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						var selected = "";
						$(obj).append(`<option value='${data.plant}'>${(data.plant_name ? data.plant_name : "")}</option>`);
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	getSmwiCode: function (obj, dataParam, handler) {
		var param = common.makeParam(dataParam);
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/smwi/read",
			data: param,
			success: function (json, status, res) {
				try {
					$(obj).html("<option value=''></option>");
					for (var i = 0; i < json.data.length; i++) {
						var data = json.data[i];
						$(obj).append(`<option value='${data.smwi_code}'>${(data.smwi_nm ? data.smwi_nm : "")}</option>`);
					}
					if (param.value) {
						setTimeout(function () {
							$(obj).val(param.value);
						}, 10);
					}
					if (handler) {
						handler.call(this);
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}

		});
	},
	// PostgreSQL Numeric(13, 3) 검사
	validateNumeric: function (value) {
		var regex = /^\d{1,10}(\.\d{1,3})?$/;
		return regex.test(value);
	},
	// Numeric 소수점 자리 제한 없는 검사
	validateNumeric2: function (value) {
		var regex = /^\d+(\.\d+)?$/;
		return regex.test(value);
	},
	// UUID 생성 
	uuidv4: function () {
		return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c =>
			(c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
		);
	}
}

function gridColumnLink(grid, dataList, colNames, url, keys) {
	dataList.forEach(function (rowData) {

		var params = "";
		keys.forEach(function (key) {
			if (params != "") {
				params += ", ";
			}
			if (typeof (key) == "string") {
				params += "\"" + rowData[key] + "\"";
			} else {
				params += rowData[key];
			}
		});
		var rowUrl = url.replace("[[key]]", params);

		colNames.forEach(function (colName) {
			rowData[colName] = "<span onclick='" + rowUrl + "' style='cursor:pointer; color:black; font-weight:700; text-decoration: underline;'>" + rowData[colName] + "</span>";
		});
	});
}
/*api 전송데이터 저장 */
function getApiData(usese, data, userId) {
	var currentPath = window.location.pathname;
	var newPath = currentPath.replace(".html", "");
	newPath = newPath.replace("/mes", "");
	if (newPath == "/") {
		newPath = "/main"
	}
	var param = {
		usese: usese,
		path: newPath,
		company: sessionStorage.getItem("company"),
		user: userId ? userId : sessionStorage.getItem("user_id"),
		datausgqty: getByteCount(data)
	};
	$.ajax({
		type: "POST",
		dataType: "json",
		url: "/mes/front/create/api/date",
		data: param,
		success: function (json, status, res) {
			if (json.error) {
				return;
			}
			try {
				console.log(json);
			} catch (e) {
				console.log(e);
			}
		},
		error: function (e) {
			console.log(e);
			alert("서비스 오류 입니다.");
		}
	});
}
function getByteCount(jsonString) {
	const encoder = new TextEncoder('utf-8');
	const encoded = encoder.encode(jsonString);
	return encoded.length;
}

function getRgbToHexValue(rgb) {
	if (!rgb) {
		return '#FFFFFF'; //default color
	}
	var hex_rgb = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
	function hex(x) { return ("0" + parseInt(x).toString(16)).slice(-2); }
	if (hex_rgb) {
		return "#" + hex(hex_rgb[1]) + hex(hex_rgb[2]) + hex(hex_rgb[3]);
	} else {
		return rgb;
	}
}