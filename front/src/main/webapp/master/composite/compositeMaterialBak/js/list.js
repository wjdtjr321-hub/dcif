var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"mtrl_cd",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.header = {
				height:80,
				complexColumns: [{
					header:"Earlyest"
					,name:"erlyst"
					,childNames:["effctv_erlyst_sn","effctv_erlyst_dt","hndlng_erlyst_life_val","mchncl_erlyst_life_val"]
				},{
					header:"Last"
					,name:"last"
					,childNames:["effctv_last_sn","effctv_last_dt","hndlng_last_life_val","mchncl_last_life_val"]
				},]
			};
		base.columns = [{
				title:"Material",id:"mtrl_cd",
				grid:{width:200, resizable: false,upper:true, sortable:true},
				excel:{width:250},
				search:{type:"input",width:200}
			},
			{
				title:"Plant",id:"plant",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{width:100,type:"select",data:common.getPlant}
			},
			{
				title:"Cycle Spec",id:"cycle_spec",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Tool 재질",id:"tool_mtrl_cd",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Safety Class",id:"safe_class",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Tool 개수",id:"tool_cnt",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Pmax",id:"pmax_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"S/N",id:"effctv_erlyst_sn",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"시효일",id:"effctv_erlyst_dt",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"date",width:200}
			},{
				title:"HANDLING LIFE",id:"hndlng_erlyst_life_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"MECHANICAL LIFE",id:"mchncl_erlyst_life_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"S/N",id:"effctv_last_sn",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"시효일",id:"effctv_last_dt",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"date",width:200}
			},{
				title:"HANDLING LIFE",id:"hndlng_last_life_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"MECHANICAL LIFE",id:"mchncl_last_life_val",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"CALL SIGN",id:"cllsgn_cd",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"단독 구분",id:"only_flag",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",switch:true,value:"X"}
			},{
				title:"관리",id:"manage",
				grid:{resizable:false,width:150}
			}
		];
		base.grid = new tui.Grid({
			el: document.getElementById('grid'),
			bodyHeight: windowHeight-240,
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
				frozenCount: 2,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setHeader(base.header);
		base.grid.setColumns(list.get(base.columns,"grid"));
		list.set(base.columns,{excel:{api:"master/compositeMaterial/read",fileName:(main.nowMenu.name).replaceAll("/","-")}});
		base.load();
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
			url:"/mes/master/compositeMaterial/read",
			data:param,
			success:function(json, status, res){
				try{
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
	
	makeData:function(json){
		var result = [];
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			result[i].manage = "<span class='btn-group'><button class='btn xsmall' seq='"+data.seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' seq='"+data.seq+"' onclick='base.update(this)'>수정</button><button class='btn xsmall color red' seq='"+data.seq+"' compositeMaterial='"+data.mtrl_cd+"' onclick='base.remove_confirm(this)'>삭제</button></span>";
			result[i].only_flag = (result[i].only_flag == "X")?"<img src='/front/common/img/icon/checkbox_on_16.png'>":"";
		}
		return result;
	},
	view:function(obj){
		hash.set({"service":"master/composite/compositeMaterial/view&seq="+$(obj).attr("seq")});
	},
	update:function(obj){
		hash.set({"service":"master/composite/compositeMaterial/update&seq="+$(obj).attr("seq")});
	},
	remove_confirm:function(obj){
		var compositeMaterial = $(obj).attr("compositeMaterial");
		popup.create({
			title:"복합재 관리 삭제"
			,width:320
			,height:220
			,type:"confirm"
			,message:"복합제 : "+compositeMaterial+" <br>삭제하시겠습니까?"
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
			url:"/mes/master/compositeMaterial/delete",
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