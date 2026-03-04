var list = {
	set:function(data,option){
		search.set(list.get(data,"search"));
		var option = (option)?option:{};
		var target = (option.target)?option.target:"#mainTitleArea";
		var excelDown = (option.excel && option.excel.api)?true:false;
		if(option.tab){
			list.tab.make(option);
		}
		$(".searchButtonArea").remove();
		var group = $("<div/>").appendTo($(target)).addClass("searchButtonArea");
		if(excelDown){
//			group.addClass("btn-group");
			var excelButton = $("<button/>").appendTo(group).addClass("btn color green middle strong").html("<img src='/mes/front/common/img/icon/table-excel.png'>엑셀다운로드");
			excelButton.click(function(){
				excel.download(list.get(data,"excel"),option.excel);
			});
		}
		var searchButton = '';
		if(sessionStorage.getItem("company")=="L33130"){
			var isHidden = true; // 초기에는 숨겨진 상태로 설정
			searchButton = $("<button/>").appendTo(group).addClass("btn middle strong searchOpen").html("<img src='/mes/front/common/img/icon/document-search-result.png'>검색설정");	
			searchHidden = $("<button/>").attr("id", "hideBtnGroup").appendTo(group).addClass("btn middle").html("<span class='rightArrow' style ='margin-left: -10px;'></span>");	
			searchHidden.click(function(){
				if (isHidden) {
					$("#mainTitleArea").children("div").not(".searchButtonArea").hide();
					$(".searchButtonArea").children().not("#hideBtnGroup").hide();
					$(this).children().removeClass("rightArrow").addClass("leftArrow");
					isHidden = false; // 상태 변경
				} else{
					$("#mainTitleArea").children("div").not(".searchButtonArea").show();
			        $(".searchButtonArea").children().not("#hideBtnGroup").show();
			        $(this).children().removeClass("leftArrow").addClass("rightArrow");
			        isHidden = true; // 상태 변경
				}
			});
		}
		else{
			var searchButton = $("<button/>").appendTo(group).addClass("btn middle strong searchOpen").html("<img src='/mes/front/common/img/icon/document-search-result.png'>검색설정<span class='rightArrow'></span>");
		}
		searchButton.click(function(){
			search.open();
		});

		if(option.button){
			for(var i=0;i<option.button.length;i++){
				if(option.button[i].position || option.button[i].position == 0){
					var poitionButton = group.find("button").eq(option.button[i].position);
					poitionButton.before($("<button/>"));
					poitionButton.prev().addClass("btn "+option.button[i].cssClass).html(option.button[i].name);
					if(option.button[i].handler){
						poitionButton.prev().on("click",{handler:option.button[i].handler},function(e){
							e.data.handler.call(this);
						});
					}
				}
			}
		}
		
		if(option.text) {
			for(var i = 0; i < option.text.length; i++) {
				if(option.text[i].position || option.text[i].position == 0){
					var poitionText = group.find("button").eq(option.text[i].position);
					poitionText.before($("<input/>"));
					poitionText.prev().addClass("text "+option.text[i].cssClass).html(option.text[i].name).attr({"id":option.text[i].id});
				}
			}
		}
		
		if(option.customize){
			for(var i=0;i<option.customize.length;i++){
				var poitionButton = group.find("button").eq(0);
				poitionButton.before(option.customize[i].html);
			}			
		}
		
		if(group.find("button").length > 1){
			group.addClass("btn-group");
		}
		if($('#grid')){
			//shift누르고 checkbox 클릭
			$('#grid').on('click', function(e) {
				
	        // Shift 키가 눌려있는지 확인
		        if (e.shiftKey && $(e.target).attr('name') =='_checked') {
		        	var checkedRows = base.grid.getCheckedRows();
		        	var fromRowKey = 0;
		        	if(checkedRows.length>0){
						fromRowKey = checkedRows[checkedRows.length - 1].rowKey;
					}
		        	var toRowKey = $(e.target).parents("tr").find("[data-column-name=_checked]").attr("data-row-key");
		        	var resultArray = list.rangeArray(fromRowKey,toRowKey);
		        	resultArray.forEach(value => {
					    base.grid.check(value);
					});
		        	//base.grid.check(2);//체크해제
		        }
	        });
        }
	},
	rangeArray:function(start, end){
		const step = start <= end ? 1 : -1;
	    const length = Math.abs(end - start) + 1;
	
	    return Array.from({ length }, (_, index) => start + index * step);
	},
	tab:{
		make:function(option){
			var option = option.tab;
			$("<span/>").prependTo($("#mainTitleArea h1")).addClass("listHeadTabArea");
			for(var i=0;i<option.data.length;i++){
				var data = option.data[i];
				var tabs = $("<button/>").appendTo($(".listHeadTabArea").eq(0)).addClass("tab").html(data.name);
				/*
				if(i == 0){
					tabs.addClass("on");
				}
				*/
				if(data.on == true){
					tabs.addClass("on");
				}
				if(data.handler){
					tabs.on("click",{option:data},function(e){
						var tabOption = e.data.option;
						$(".listHeadTabArea .tab").removeClass("on");
						$(this).addClass("on");
						if(tabOption.data && tabOption.grid){
							tabOption.grid.setColumns(list.get(tabOption.data,"grid"));
							if(tabOption.frozen){
								tabOption.grid.setFrozenColumnCount(tabOption.frozen);
							}
						}
						tabOption.handler.call(this);
					});
				}
			}
		}
	},
	get:function(datas,type){
		var result = [];
		var k=0;
		for(var i=0;i<datas.length;i++){
			var data = datas[i];
			if(type == "grid"){
				if(data.grid){
					data.grid.name = (data.grid.name)?data.grid.name:data.id;
					data.grid.header = (data.grid.header)?data.grid.header:data.title;
					result[k] = data.grid;
					k++;
				}
			}else if(type == "search"){
				if(data.search){
					data.search.id = (data.search.id)?data.search.id:data.id;
					data.search.title = (data.search.title)?data.search.title:data.title;
					result[k] = data.search;
					k++;
				}
			}else if(type == "excel"){
				if(data.excel){
					data.excel.id = (data.excel.id)?data.excel.id:data.id;
					data.excel.title = (data.excel.title)?data.excel.title:data.title;
					result[k] = data.excel;
					k++;
				}
			}
		}

		return result;
	},
	dispatch:function(type){
		try{
			for(var param_key in base.grid){
				base.grid[param_key].dispatch('setLoadingState', type);
			}
		}catch(e){
			base.grid.dispatch('setLoadingState', type);
		}
	}
};