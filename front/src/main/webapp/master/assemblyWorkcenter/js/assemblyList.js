var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"workct_code",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,	
	init:function(){
		try{
			var windowHeight = document.documentElement.offsetHeight;
			base.columns = [{
					title:"관리",id:"manage",
					grid:{resizable:false,width:90}
				},{
					title:"작업장코드",id:"workct_code",
					grid:{resizable: false,width:180, sortable:true},
					excel:{width:250},
					search:{type:"input",width:200}
				},{
					title:"작업장명",id:"workct_nm",
					grid:{width:200, align:"center", sortable:true},
					excel:{width:300},
					search:{type:"input",width:200}
				},{
					title:"Category",id:"workct_categry_name",
					grid:{width:120, align:"center", sortable:true},
					excel:{width:150},					
					search:{type:"customize",html:"<select class='customize' id='workcenter_category' title='workcenter_category' style='width:150px;'><option value='A'>조립</option></select>"}
				},{
					title:"L/T(일)",id:"lt_day",
					grid:{width:100, align:"center", sortable:true},
					excel:{width:140},
					search:{type:"input",width:200,dataType:"int"}
				},{
					title:"Factor (%)",id:"work_time_factor_val",
					grid:{width:100, align:"center", sortable:true},
					excel:{title:"Factor",width:140},
					search:{type:"input",width:200,dataType:"int"}
				},{
					title:"자원수(장비)",id:"multi_work_count",
					grid:{width:120, align:"center", sortable:true},
					excel:{width:150}
				},{
					title:"Remark",id:"remark",
					grid:{align:"center", sortable:true},
					excel:{width:300},
					search:{type:"input",width:200}
				},{
					title:"생성자",id:"reg_user_name",
					grid:{resizable: false,width:150, sortable:true},
					excel:{width:150},
					search:{type:"input",width:150}
				},{
					title:"생성일",id:"reg_dt",
					grid:{resizable: false,width:150, sortable:true},
					excel:{width:150}
				},{
					title:"생성일(시작)",id:"reg_dt_from",
					search:{type:"date"}
				},{
					title:"생성일(종료)",id:"reg_dt_to",
					search:{type:"date"}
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
					frozenCount: 2,
					frozenBorderWidth: 1,
					virtualScrolling: true,
					resizable: true
				}
			});
			base.grid.setColumns(list.get(base.columns,"grid"));
			//list.set(base.columns,{excel:{api:"master/workcenter/read",fileName:main.nowMenu.name}});
			list.set(base.columns,{excel:{api:"apsAssembly/workcenter/read",fileName:main.nowMenu.name},customize:[{html:"<span id='assembly_span'>&nbsp;<input type='checkbox' id='assembly_chk' value='A' onClick='base.workerCategoryChk(this);' checked ><label for='assembly_chk'>조립&nbsp;</label></span>"}]});
			
			base.load();			
			//base.setCustomFunction(2);
		}catch(e){
			setTimeout(base.init,100);
		}
	},
	workerCategoryChk:function(obj){
		if(!obj.checked){
			hash.set({"service":"master/assemblyWorkcenter/list"});
		}
		//base.load();
	},
	load:function(){
		var param = {
			paging:true
			,page:base.page
			,pageSize:base.pageSize
			,sort:base.sort
			,sortType:base.sortType
			,use_check:true
			,workcenter_category:base.workcenter_category
		};
		param = Object.assign(param,hash.array());
	    base.grid.dispatch('setLoadingState', 'LOADING');		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/workcenter/read",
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
	setCustomFunction:function(frozenCount) {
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
					var seq = base.grid.getValue(ev.rowKey, "assemb_workct_seq");
					if(seq != null) {
						//hash.set({"service":baseUri+seq});
						base.view($("#view_button_"+seq));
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
			
			result[i].ccr_flag = (result[i].ccr_flag == "X")?"<img src='/mes/front/common/img/icon/ccr_icon.png'>":"";

			if(Number(data.use_count)>0){
				//result[i].manage = "<span class='btn-group'><button class='btn xsmall' assemb_workct_seq='"+data.assemb_workct_seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' assemb_workct_seq='"+data.assemb_workct_seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' title='사용중인 작업장은 삭제할 수 없습니다.' onclick=base.use_info()>삭제</button></span>";
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.assemb_workct_seq+"' assemb_workct_seq='"+data.assemb_workct_seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red disable' title='사용중인 작업장은 삭제할 수 없습니다.' onclick=base.use_info()>삭제</button></span>";
			}else{
				//result[i].manage = "<span class='btn-group'><button class='btn xsmall' assemb_workct_seq='"+data.assemb_workct_seq+"' onclick='base.view(this)'>조회</button><button class='btn xsmall' assemb_workct_seq='"+data.assemb_workct_seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' assemb_workct_seq='"+data.assemb_workct_seq+"' workct_code='"+data.workct_code+"' onclick='base.remove_confirm(this)'>삭제</button></span>";	
				result[i].manage = "<span class='btn-group'><button class='btn xsmall' id='view_button_"+data.assemb_workct_seq+"' assemb_workct_seq='"+data.assemb_workct_seq+"' onclick='base.modify(this)'>수정</button><button class='btn xsmall color red' assemb_workct_seq='"+data.assemb_workct_seq+"' workct_code='"+data.workct_code+"' onclick='base.remove_confirm(this)'>삭제</button></span>";	
			}
		}
		gridColumnLink(base.grid, result, ["workct_code", "workct_nm"], "javascript:base.viewLink([[key]])", ["assemb_workct_seq"]);
		return result;
	},
	use_info:function(){
		$.alert("사용중인 작업장은 <br>삭제할 수 없습니다.");
	},
	viewLink:function(seq){
		hash.set({"service":"apsAssembly/workcenter/assemblyView&seq="+seq});
	},
	view:function(obj){
		hash.set({"service":"apsAssembly/workcenter/assemblyView&seq="+$(obj).attr("assemb_workct_seq")});		
	},
	modify:function(obj){
		hash.set({"service":"apsAssembly/workcenter/assemblyUpdate&seq="+$(obj).attr("assemb_workct_seq")});
	},
	remove_confirm:function(obj){
		var workct_code = $(obj).attr("workct_code");
		popup.create({
			title:"작업장 삭제"
			,width:320
			,height:160
			,type:"confirm"
			,message:"작업장 : "+workct_code+"을(를) 삭제하시겠습니까?"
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
			assemb_workct_seq:$(obj).attr("assemb_workct_seq")
			,workct_code:$(obj).attr("workct_code")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/workcenter/delete",
			data:param,
			success:function(json, jsonStatus, res){
				try{
					if(!json.error){
						$.info("삭제되었습니다.");
						setTimeout(function(){
							//location.reload();
							base.load();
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