var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"mtrl_cd",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	sort2:(hash.get("sort2"))?hash.get("sort2"):"effctv_dt",
	sortType2:(hash.get("sortType2"))?hash.get("sortType2"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title:"관리",id:"manage",
				grid:{resizable:false,width:90}
			},{
				title:"상태",id:"status_nm",
				grid:{width:70, resizable: false, sortable:true},
				excel:{width:70},
				search:{type:"input",width:200}
			},{
				title:"상태 변경 일자",id:"status_dtm",
				grid:{width:100, resizable: false, sortable:true},
				excel:{width:100}
			},{
				title:"상태 변경 일자",id:"status_dtm_from",
				search:{type:"date"}
			},{
				title:"~",id:"status_dtm_to",
				search:{type:"date"}
			},{
				title:"Material",id:"mtrl_cd",
				grid:{width:200, resizable: false,upper:true, sortable:true},
				excel:{width:250},
				search:{type:"input",width:200}
			},{
				title:"Plant",id:"plant_cd",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"datalist",width:200,data:common.getPlant,datalistPaste:true}
			},{
				title:"Component",id:"cmpnt_cd",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"S/N",id:"effctv_sn",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Batch No",id:"bat_no",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"규격",id:"mtrl_spec",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"시효일",id:"effctv_dt",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200}
			},{
				title:"시효일",id:"effctv_dt_from",
				search:{type:"date"}
			},{
				title:"~",id:"effctv_dt_to",
				search:{type:"date"}
			},{
				title:"HANDLING LIFE",id:"hndlng_life_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200}
			},{
				title:"MECHANICAL LIFE",id:"mchncl_life_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200}
			},{
				title:"AMR",id:"amr_flag",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",switch:true,value:"X"}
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
				frozenCount: 7,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns,"grid"));
		list.set(
			base.columns
			,{
				button:[
					//{position:0,cssClass:"middle color blue",name:"<img src=/front/common/img/icon/checkbox_on_16.png> 선택 상태 변경",handler:base.changeStatus}
					{position:0,cssClass:"middle color blue",name:"<img src=/mes/front/common/img/icon/checkbox_on_16.png> 바코드 출력",handler:base.barcode}
				]
				,excel:{api:"master/compositeMaterialEffective/read",fileName:(main.nowMenu.name).replaceAll("/","-")}
			}
		);

		var buttonGroup = $(".searchButtonArea");
		$("<div class='inputWrap'><input id='batchNo' type='text' autocomplete='off' title='Batch No'/><div class='underline'></div></div>").prependTo(buttonGroup);
		$("#batchNo").focus();
		$("#batchNo").keydown(function(e){
			if(e.which == 13){
				var batchNo = $(this).val();
				if(batchNo==""){
					base.load();
					return;
				}
				/*var arrBatchNo = batchNo.split("/");

				if(arrBatchNo.length!=4){
					$.alert("잘못된 정보가 입력되었습니다.");
					return;
				}*/

				if(batchNo.indexOf("effctv")==-1){
					$.alert("잘못된 정보가 입력되었습니다.");
					return;
				}

				var param = {
					paging:true
					,page:base.page
					,pageSize:base.pageSize
					,sort:base.sort
					,sortType:base.sortType
					,seq:batchNo.replace("effctv","")
					/*,mtrl_cd: arrBatchNo[0]
					,plant_cd: arrBatchNo[1]
					,cmpnt_cd: arrBatchNo[2]
					,effctv_sn: arrBatchNo[3]*/
				};

				param = Object.assign(param,hash.array());
				base.search(param, 'change');
			}
		});
		var descArea = $("<div/>").appendTo($("div#mainTitleArea")).addClass("descriptionArea");
		var style = "right:500px";
		descArea.attr("style", style);
		$("<div/>").appendTo(descArea).addClass("contentArea warn");
		$("<span/>").appendTo(descArea).text("경고").attr("title","시효일이 7일 이내인 품목");
		base.load();
	},
	load:function(){
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
			,sort2:base.sort2
			,sortType2:base.sortType2
		};
		param = Object.assign(param,hash.array());

		base.search(param, 'load');
	},
	search:function(param, type){
		base.grid.dispatch('setLoadingState', 'LOADING');
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/compositeMaterialEffective/read",
			data:param,
			success:function(json, status, res){
				try{
					base.grid.resetData(base.makeData(json.data));
					$("#pageArea").paging({
						total:json.total
						,pageSize:base.pageSize
						,page:base.page
					});
					if(type=="change"){
						if(json.data[0].status!="E"){
							base.grid.checkAll(true);
							base.changeStatus();
						}else{
							$.alert("소진된 자재는 상태변경이 불가능합니다.");
							return;
						}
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
	makeData:function(json){
		var result = [];
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			if(data.warn_flag=="X"){
				result[i]._attributes = {
					className : {row:['warn']}
				}
			}
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall color red' seq='"+data.seq+"' compositeMaterial='"+data.mtrl_cd+"''  effctv_sn='"+data.effctv_sn+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
			result[i].amr_flag = (result[i].amr_flag == "X")?"<img src='/mes/front/common/img/icon/checkbox_on_16.png'>":"";
		}
		return result;
	},
	changeStatus:function(obj){
		var array = Array();
		var list = base.grid.getCheckedRows();
		if(list.length > 0) {
			var checkStatus = list[0].status;
			var checkCount = 0;
			for(var i=0;i<list.length;i++) {
				if(checkStatus != list[i].status){
					checkCount++;
				}
			}
		}else{
			$.alert("선택한 정보가 없습니다.");
			return;
		}
		if(checkCount > 0) {
			$.alert("같은 상태의 정보만 상태 변경이 가능합니다.");
			return;
		}
		popup.create({title:"상태변경",width:600,height:500,type:"content",href:"/mes/front/master/composite/compositeMaterialEffective/changeStatus.html"});
	},
	printType: "B",
	barcode:function(){
		var list = base.grid.getCheckedRows();
		if(list.length==0) {
			$.alert("선택한 정보가 없습니다.");
			return;
		}
		popup.create({title:"Tag 출력",width:600,height:500,type:"content",href:"/mes/front/master/composite/compositeMaterialEffective/barcode.html?printType="+base.printType});
	},
	view:function(obj){
		hash.set({"service":"master/composite/compositeMaterialEffective/view&seq="+$(obj).attr("seq")});
	},
	update:function(obj){
		hash.set({"service":"master/composite/compositeMaterialEffective/update&seq="+$(obj).attr("seq")});
	},
	remove_confirm:function(obj){
		var compositeMaterial = $(obj).attr("compositeMaterial");
		var effctv_sn = $(obj).attr("effctv_sn");
		popup.create({
			title:"복합재 시효 삭제"
			,width:320
			,height:190
			,type:"confirm"
			,message:"복합재 : "+compositeMaterial+" <br>S/N : "+effctv_sn+" <br>삭제하시겠습니까?"
			,button:[{
				title:"<strong>네</strong> (삭제)"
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
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/compositeMaterialEffective/delete",
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("삭제되었습니다.");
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
	}
}
$(document).ready(base.init);
$(window).resize(function(){
	if(base.grid){
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight-200);
	}
});