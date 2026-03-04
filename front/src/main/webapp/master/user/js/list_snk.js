var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"user_id",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	max_login_attempts: null,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title:"관리",id:"manage",
				grid:{resizable:false,width:115}
			},{
				title:"ID",id:"user_id",
				grid:{resizable: false,width:150, sortable:true},
				excel:{width:250},
				search:{id:"id", type:"input",width:150,paste:true}
			},{
				title:"이름",id:"name",
				grid:{width:200, align:"center", sortable:true},
				excel:{width:300},
				search:{type:"input",width:200,paste:true}
			},{
                title:"부서코드",id:"depart_cd",
                grid:{align:"center", sortable:true,resizable:false},
                excel:{width:100},
                search:{type:"select",data:common.getDepartCd,width:200,disable:true}
            },{
				title:"부서명",id:"department",
				grid:{align:"center", sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"select",data:common.getDepartNm,width:200}
			},{
				title:"직급",id:"position",
				grid:{align:"center", width:130, sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"연락처",id:"tel",
				grid:{align:"center", width:130, sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"핸드폰",id:"mobile",
				grid:{align:"center", width:130, sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"E-MAIL",id:"email",
				grid:{align:"center", sortable:true,resizable:false},
				excel:{width:300},
				search:{type:"input",width:200}
			},{
				title:"입사일",id:"hire_dt",
				grid:{align:"center", width:100, sortable:true,resizable:false},
				excel:{width:200},
//				search:{type:"date"}
			},{
				title:"상태",id:"status_name",
				grid:{align:"center", width:90,sortable:true,resizable:false},
				excel:{width:200},
				search:{id:"status",type:"datalist",width:100,data:common.getCommonCode,dataParam:{"type":"user_status","viewType":"name"},datalistPaste:true, value:"1"}
			}
		];  
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight-200,
			afterLoad:true,
			rowHeaders: ['checkbox'],
			rowHeight: main.rowHeight,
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
				frozenCount: 2,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns,"grid"));
		
		//추가버튼
		var addBtnList = [];
		addBtnList.push({position:0,cssClass:"middle color blue manufactureListInput",name:"<img src=/mes/front/common/img/icon/checkbox_on_16.png>부서일괄수정",handler:base.popupChangeDepart});
		list.set(base.columns,{excel:{api:"master/user/read/snk",fileName:main.nowMenu.name},button:addBtnList});
		base.load();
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
	        	var resultArray = base.rangeArray(fromRowKey,toRowKey);
	        	resultArray.forEach(value => {
				    base.grid.check(value);
				});
	        	//base.grid.check(2);//체크해제
	        }
        });
		//base.setCustomFunction(2, "master/user/view_snk&seq=");
	},
	load:function(){
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
		};
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/user/read/snk",
			data:param,
			success:function(json, status, res){
				try{
					base.max_login_attempts = json.max_login_attempts;
					base.grid.resetData(base.makeData(json.data));
					$("#pageArea").paging({
						total:json.total
						,pageSize:base.pageSize
						,page:base.page
					});
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   

		});
	},		
	setCustomFunction:function(frozenCount, baseUri) {
		var idArr = [];
		for(i=0 ;i<frozenCount ; i++){
			idArr.push(base.columns[i].grid.name);
		}
		base.grid.on('onGridUpdated', function() {
			for(var i=0; i<base.grid.getRowCount(); i++){
				for(var j=0;j<frozenCount;j++){
					if(idArr[j] == "manage"){
						continue;
					}
					base.grid.getElement(i, idArr[j]).style.cursor = "pointer";
					base.grid.getElement(i, idArr[j]).style.fontWeight = "700";
					base.grid.getElement(i, idArr[j]).style.textDecoration = "underline";
				}
			}
		});
		base.grid.on('click', ev => {
				if(idArr.includes(ev.columnName)){
					if(ev.columnName == "manage"){
						return;
					}
					var seq = base.grid.getValue(ev.rowKey, "seq");
					if(seq != null) {
						hash.set({"service":baseUri+seq});
					}	
				}
	    	});
	},
	makeData:function(json){
		var result = [];
		var data = null;
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			//result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' user_id='"+data.user_id+"' name='"+data.name+"' onclick='base.remove_confirm(this)'>퇴사</button></span>";
			if(data.status_name == "퇴사"){
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color blue' seq='"+data.seq+"' user_id='"+data.user_id+"' name='"+data.name+"' onclick='base.join_confirm(this)'>퇴사취소</button></span>";
			}else{
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' user_id='"+data.user_id+"' name='"+data.name+"' onclick='base.remove_confirm(this)'>퇴사</button></span>";
			}

			// 2023-05-17 강지호 사원 추가 ( 로그인 실패 횟수 초과 시 계정 잠금 기능 추가 )
			let userLock = "";
			if (data.fail_cnt && data.fail_cnt >= base.max_login_attempts) {
				userLock = "<img src='/mes/front/common/img/icon/lock.svg' style='vertical-align:middle;margin-top:-3px;'>";
			}
			result[i].user_id = data.user_id + userLock;
		}
		gridColumnLink(base.grid, result, ["user_id", "name"], "javascript:base.viewLink([[key]])", ["seq"]);
		return result;
	},
	viewLink:function(seq){
		hash.set({"service":"master/user/view_snk&seq="+seq});
	},
	view:function(obj){
		hash.set({"service":"master/user/view_snk&seq="+$(obj).attr("seq")});
	},
	update:function(obj){
		hash.set({"service":"master/user/update_snk&seq="+$(obj).attr("seq")});
	},
	join_confirm:function(obj){
		var user_name = $(obj).attr("name");
		popup.create({
			title:"사용자 입사"
			,width:380
			,height:140
			,type:"confirm"
			,message:"사용자 : "+user_name+"을(를) 입사처리 하시겠습니까?"
			,button:[{
				title:"<strong>네</strong> (계속 진행)"
					,keyCode:13
					,handler:function(){
						base.join(obj);
						popup.close();
					}
					,cssClass:"btn color blue middle"
				},{
					title:"<strong>아니오</strong> (취소)"
					,keyCode:27
					,handler:function(){
						popup.close();
					}
					,cssClass:"btn middle"
				}						
			]
		});
	},
	join:function(obj){
		var param = {
			seq:$(obj).attr("seq")
			,id:$(obj).attr("user_id")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/user/join/snk",
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("입사처리가 완료되었습니다.");
						setTimeout(function(){
							location.reload();
						},500);
					}else{
						$.alert(json.error);
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}
		});
	},
	remove_confirm:function(obj){
		var user_name = $(obj).attr("name");
		popup.create({
			title:"사용자 퇴사"
			,width:380
			,height:180
			,type:"confirm"
			,message:"사용자 : "+user_name+"을(를) 퇴사처리 하시겠습니까? <br> (사용자의 데이터는 삭제되지 않고 퇴사상태로 변경됩니다.)"
			,button:[{
				title:"<strong>네</strong> (계속 진행)"
					,keyCode:13
					,handler:function(){
						base.remove(obj);
						popup.close();
					}
					,cssClass:"btn color red middle"
				},{
					title:"<strong>아니오</strong> (취소)"
					,keyCode:27
					,handler:function(){
						popup.close();
					}
					,cssClass:"btn middle"
				}						
			]
		});
	},
	remove:function(obj){
		var param = {
			seq:$(obj).attr("seq")
			,id:$(obj).attr("user_id")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/user/delete/snk",
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("퇴사처리가 완료되었습니다.");
						setTimeout(function(){
							location.reload();
						},500);
					}else{
						$.alert(json.error);
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}
		});
	},
	popupChangeDepart:function(){
		//검증
		if(base.grid.getCheckedRows().length==0){
			$.alert("선택한 건이 없습니다.");
			return;
		}
		//팝업
		popup.create({
			title:"부서수정"
			,width:1200
			,height:625
			,type:"content"
			,href:"/mes/front/master/user/changeDepart.html"
		});
	},
	rangeArray:function(start, end){
		const step = start <= end ? 1 : -1;
	    const length = Math.abs(end - start) + 1;
	
	    return Array.from({ length }, (_, index) => start + index * step);
	},
}
$(document).ready(base.init);
$(window).resize(function(){
	if(base.grid){
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight-200);
	}
});