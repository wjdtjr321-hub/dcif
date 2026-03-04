var excel = {
	time: null,
	download: function (data, option) {
		var option = option ? option : {};
		try {
			if (typeof option.befoerFunc == "function") {
				var rValue = eval(option.befoerFunc)();
				if (!rValue) return;
			}
		} catch (e) {
			console.log(e);
		}

		var param = {
			api: option.api
			, fileName: option.fileName
			, header: JSON.stringify(data)
		};
		excel.time = new Date();
		list.dispatch('LOADING');
		var request = new XMLHttpRequest();
		request.open('POST', "/mes/util/excel/listDown", true);
		request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
		request.responseType = 'blob';
		request.onload = function (e) {
			if (this.status === 200) {
				var blob = this.response;
				if (blob.size == 0) {
					$.alert("다운로드 받을 데이터가 없습니다.");
				} else {
					$.info("정상적으로 엑셀 파일을 생성하였습니다. <br>소요시간 : " + excel.leadTime(), { time: 20000 });
					saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), option.fileName + ".xlsx");
				}
				try {
					for (var param_key in base.grid) {
						base.grid[param_key].dispatch('setLoadingState', 'LOADING');
					}
				} catch (e) {
					base.grid.dispatch('setLoadingState', 'LOADING');
				}
				list.dispatch('DONE');
			}
		};
		var searchParam = $(".searchBody").serialize();
        if(base.searchParam && base.searchParam.length!=0){
            searchParam = base.searchParam.concat();
        }else{
            // 엑셀 다운로드 다건검색 처리
            var multi = {};
            var k=0;
            if (typeof search !== 'undefined') {
                for (var key in search.paste.datas) {
                    multi[key] = search.paste.datas[key];
                    k++;
                }
                if(k > 0){
                    var multiSearch = {};
                    var searchParamLength = searchParam.length;
                    for(var i=searchParamLength-1;i>=0;i--){
                        let key = Object.keys(searchParam[i])[0];
                        let value = multi[Object.keys(searchParam[i])[0]];
                        if (key in multi) {
                            multiSearch[key]=value
                            searchParam.splice(i, 1);
                        }
                    }
                searchParam.push({"multiSearch": JSON.stringify(multiSearch)});
                }
            }
        }
        searchParam.push({"excel":"true"});
        if (option.search) {
            searchParam.push(option.search);
        }
        if(base.sort){
            searchParam.push({"sort":base.sort});
        }
        if(base.sortType){
            searchParam.push({"sortType":base.sortType});
        }
        if(option.active_flag) {                       
            searchParam.push({"active_flag":option.active_flag});
        }        
        if(option.standard_flag) {                     
            searchParam.push({"standard_flag":option.standard_flag});
        }
        if (option.downLimit) {
	        $.info("최대 " + option.downLimit + "건만 다운 가능합니다.");
            searchParam.push({"downLimit":option.downLimit});
        }
        var params = "api="+option.api+"&fileName="+option.fileName+"&excelType="+(option.type?option.type:'default')+"&header="+encodeURIComponent(JSON.stringify(data))+"&search="+encodeURIComponent(JSON.stringify(searchParam));//+"&paging=true&pageSize=3000&page=1";
        if(option.addSheet) {                      
            params += "&addSheet="+encodeURIComponent(JSON.stringify(option.addSheet));
        }
        request.send(params);
	},
	downloadCustom: function (datas, option) {
		excel.time = new Date();
		base.grid.dispatch('setLoadingState', 'LOADING');
		var request = new XMLHttpRequest();
		request.open('POST', "/mes/util/excel/listDown", true);
		request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
		request.responseType = 'blob';
		request.onload = function (e) {
			if (this.status === 200) {
				var blob = this.response;
				if (blob.size == 0) {
					$.alert("다운로드 받을 데이터가 없습니다.");
				} else {
					$.info("정상적으로 엑셀 파일을 생성하였습니다. <br>소요시간 : " + excel.leadTime(), { time: 20000 });
					saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), option.fileName + ".xlsx");
				}
				base.grid.dispatch('setLoadingState', 'DONE');
			}
		};
		let excelData = [];
		let k = 0;
		for (let i = 0; i < datas.length; i++) {
			let temp = {};
			let data = datas[i];
			temp.id = (data.name ? data.name : data.id);
			temp.title = (data.header ? data.header : data.title);
			temp.width = data.width;
			excelData[k] = temp;
			k++;
		}
		var params = "api=" + option.api + "&fileName=" + option.fileName + "&header=" + encodeURIComponent(JSON.stringify(excelData)) + "&search=" + encodeURIComponent(JSON.stringify([option.param]));
		if (option.addSheet) {
			params += "&addSheet=" + encodeURIComponent(JSON.stringify(option.addSheet));
		}
		request.send(params);
	},
	multiSheetDown: function (data, option) {
		var option = option ? option : {};
		try {
			if (typeof option.befoerFunc == "function") {
				var rValue = eval(option.befoerFunc)();
				if (!rValue) return;
			}
		} catch (e) {
			console.log(e);
		}

		var param = {
			api: option.api
			, fileName: option.fileName
			, header: JSON.stringify(data)
		};
		excel.time = new Date();
		list.dispatch('LOADING');
		var request = new XMLHttpRequest();
		request.open('POST', "/mes/util/excel/multiSheetDown", true);
		request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
		request.responseType = 'blob';
		request.timeout = 10000;
		request.onload = function (e) {
			if (this.status === 200) {
				var blob = this.response;
				if (blob.size == 0) {
					$.alert("다운로드 받을 데이터가 없습니다.");
				} else {
					$.info("정상적으로 엑셀 파일을 생성하였습니다. <br>소요시간 : " + excel.leadTime(), { time: 20000 });
					saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), option.fileName + ".xlsx");
				}
				try {
					for (var param_key in base.grid) {
						base.grid[param_key].dispatch('setLoadingState', 'LOADING');
					}
				} catch (e) {
					base.grid.dispatch('setLoadingState', 'LOADING');
				}
				list.dispatch('DONE');
			}
		};
		request.timeout = 0;
		var searchParam = $(".searchBody").serialize();
		if (base.searchParam && base.searchParam.length != 0) {
			searchParam = base.searchParam.concat();
		} else {
			// 엑셀 다운로드 다건검색 처리
			var multi = {};
			var k = 0;
			if (typeof search !== 'undefined') {
				for (var key in search.paste.datas) {
					multi[key] = search.paste.datas[key];
					k++;
				}
				if (k > 0) {
					var multiSearch = {}
					for (var i = 0; i < searchParam.length; i++) {
						let key = Object.keys(searchParam[i])[0];
						let value = multi[Object.keys(searchParam[i])[0]];
						if (key in multi) {
							multiSearch[key] = value
							searchParam.splice(i, 1);
						}
					}
					searchParam.push({ "multiSearch": JSON.stringify(multiSearch) });
				}
			}
		}
		searchParam.push({ "excel": "true" });
		if (option.search) {
			searchParam.push(option.search);
		}
		if (base.sort) {
			searchParam.push({ "sort": base.sort });
		}
		if (base.sortType) {
			searchParam.push({ "sortType": base.sortType });
		}
		if (option.active_flag) {
			searchParam.push({ "active_flag": option.active_flag });
		}
		if (option.standard_flag) {
			searchParam.push({ "standard_flag": option.standard_flag });
		}
		if (option.downLimit) {
			$.info("최대 " + option.downLimit + "건만 다운 가능합니다.");
			searchParam.push({ "downLimit": option.downLimit });
		}
		var params = "api=" + option.api + "&fileName=" + option.fileName + "&header=" + encodeURIComponent(JSON.stringify(data)) + "&search=" + encodeURIComponent(JSON.stringify(searchParam));//+"&paging=true&pageSize=3000&page=1";
		if (option.addSheet) {
			params += "&addSheet=" + encodeURIComponent(JSON.stringify(option.addSheet));
		}
		request.send(params);
	},
	makeForm: function (datas, option, callback) {
		excel.time = new Date();
		var request = new XMLHttpRequest();
		request.open('POST', "/mes/util/excel/makeForm", true);
		request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
		request.responseType = 'blob';
		request.onload = function (e) {
			if (this.status === 200) {
				console.log(this.response);
				var blob = this.response;
				if (blob.size == 0) {
					$.alert("다운로드 받을 데이터가 없습니다.");
				} else {
					$.info("정상적으로 엑셀 파일을 생성하였습니다. <br>소요시간 : " + excel.leadTime(), { time: 20000 });
					saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), option.file_name);
				}
				if (callback && typeof callback === 'function') {
					callback(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })); // 콜백 함수를 호출하여 blob을 전달
				}
			}
		};
		if (option.dataList) {
			request.send("dataList=" + encodeURIComponent(JSON.stringify(datas)) + "&param=" + encodeURIComponent(JSON.stringify(option)));
		} else {
			request.send("data=" + encodeURIComponent(JSON.stringify(datas)) + "&param=" + encodeURIComponent(JSON.stringify(option)));
		}


	},
	set: function (data, option) {
		var option = option ? option : {};
		var sheetCount = option.sheetCount ? option.sheetCount : 1;
		return;
		var header = new Array();
		var wscols = new Array();
		var headers = new Array();
		for (var i = 0; i < data.length; i++) {
			headers.push(data[i].text);
			wscols.push({ wpx: data[i].width });
		}
		header.push(headers);
		var wb = XLSX.utils.book_new();
		XLSX.utils.sheet_add_aoa(wb, header);
		json = [];
		var ws = XLSX.utils.sheet_add_json(wb, json, { origin: 'A2', skipHeader: true });
		ws["!cols"] = wscols;
		var ws = XLSX.utils.book_append_sheet(wb, ws, "테스트");
		var excels = XLSX.write(wb, { bookType: 'xlsx', type: 'binary' });
		saveAs(new Blob([excel.s2ab(excels)], { type: "application/octet-stream" }), "테스트.xlsx");
	},
	leadTime: function () {
		var gap = new Date() - excel.time;
		var hour = String(Math.floor((gap / (1000 * 60 * 60)) % 24));
		var minutes = String(Math.floor((gap / (1000 * 60)) % 60));
		var second = String(((gap / 1000) % 60).toFixed(3));
		var result = "";
		if (hour > 0) {
			result += hour + "시간 ";
		}
		if (minutes > 0) {
			result += minutes + "분 ";
		}
		result += second + "초 ";
		return result;
	}
}