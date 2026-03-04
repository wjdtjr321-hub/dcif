var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"create_date",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"DESC",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title:"관리",id:"manage",
				grid:{resizable:false,width:90}
			},{
				title:"Tool No",id:"tool_no",
				grid:{width:200, resizable: false, sortable:true,
				      className: 'bold-underline', 
				      onClick: { 
					               handler: base.viewLink, 
					               args: ['seq', 'extra_code','tool_no', 'tool_sn', 'revision']
								   
					           }},
				excel:{width:250},
				search:{type:"input",width:200}
			},{
				title:"S/N",id:"tool_sn",
				grid:{width:150, align:"center", sortable:true},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Revision",id:"revision",
				grid:{width:80, align:"center", sortable:true,resizable:false},
				excel:{width:150},
				search:{type:"input",width:100}
			}, {
				title:"구분", id:"division", data: common.getCodeMaster,
				search:{id:"tool_type", type:"datalist" ,width:200, data:common.getCodeMaster, dataParam:{'type': 'tool_type'}, datalistPaste:true}
			},{
				title:"Gage Code",
				search:{id:"gage_code",type:"datalist",width:200,data:common.getCodeMaster,dataParam:{"type":"measuring_code"}, datalistPaste:true}
			},{
				title:"Tool Code",id:"tool_code_name",
				grid:{width:200, align:"center", sortable:true,resizable:false},
				excel:{width:150},
				search:{id:"tool_code",type:"datalist",width:200,data:common.getCommonCode,dataParam:{"type":"tool_code"}, datalistPaste:true}
			},{
				title:"Class",id:"tool_class",
				grid:{width:80, align:"center", sortable:true,resizable:false},
				excel:{width:150},
				search:{type:"datalist",width:100,data:common.getCommonCode,dataParam:{"type":"tool_class"}, datalistPaste:true}
			},{
				title:"검사주기",id:"inspection_cycle",
				grid:{width:80, align:"center", sortable:true,resizable:false},
				excel:{width:150},
				search:{type:"input",width:100,dataType:"int"}
			},{
				title:"주기기준",id:"inspection_cycle_unit_name",
				grid:{width:80, align:"center", sortable:true,resizable:false},
				excel:{width:150},
				search:{id:"inspection_cycle_unit",type:"datalist",width:100,data:common.getCommonCode,dataParam:{"type":"inspection_cycle_unit"}, datalistPaste:true}
			},{
				title:"Spec",id:"spec",
				grid:{width:300, align:"center", sortable:true,resizable:false},
				excel:{width:300},
				search:{type:"input",width:200}
			},{
				title:"Description",id:"description",
				grid:{width:300, align:"center", sortable:true,resizable:false},
				excel:{width:300},
				search:{type:"input",width:200}
			},{
				title:"Project",id:"project_name",
				grid:{width:200, align:"center", sortable:true,resizable:false},
				excel:{width:200},
				search:{id:"project_code", type:"datalist",width:100,data:common.getProject, datalistPaste:true}
			},{
				title:"Location",id:"location",
				grid:{width:200, align:"center", sortable:true,resizable:false},
				excel:{width:200},
				search:{type:"input",width:200}
			},{
				title:"Remark",id:"remark",
				grid:{width:200, align:"center", sortable:true,resizable:false},
				excel:{width:200}
			},{
				title:"생성자",id:"creator_name",
				grid:{resizable: false,width:150, sortable:true},
				excel:{width:150},
				search:{type:"input",width:150}
			},{
				title:"생성일",id:"create_date",
				grid:{resizable: false,width:150, sortable:true},
				excel:{width:150}
			},{
				title:"생성일(시작)",id:"create_date_from",
				search:{type:"date"}
			},{
				title:"생성일(종료)",id:"create_date_to",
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
				frozenCount: 3,
				frozenBorderWidth: 1,
				virtualScrolling: true,
				resizable: true
			}
		});
		base.grid.setColumns(list.get(base.columns,"grid"));
		list.set(base.columns,{excel:{api:"master/tool/read",fileName:(main.nowMenu.name).replaceAll("/","-")}});
		base.load();
		if($('#tool_type').val()){
			if($('#tool_type').val() == 'G'){
			    $('.wrap_tool_code').parents('.searchLine').css('display', 'none');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'block');
			}else{
				$('.wrap_tool_code').parents('.searchLine').css('display', 'block');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'none');
			}
		}else{
		    $('.wrap_tool_code').parents('.searchLine').css('display', 'none');
			$('.wrap_gage_code').parents('.searchLine').css('display', 'none');
		}
		$('.wrap_tool_type').find('.multiBtn').css('display', 'none');
		$('#tool_type').on('change', function(){
			var selectedDivision = $('#tool_type').val();
			
			if(selectedDivision == 'G'){
				delete search.paste.datas['tool_code'];
				delete search.datalistPaste.datas['tool_code']; 
				
				$('#tool_code').val('');
				$('.wrap_tool_code').parents('.searchLine').css('display', 'none');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'block');
			}else{
				delete search.paste.datas['gage_code'];
				delete search.datalistPaste.datas['gage_code'];
				
				$('#gage_code').val('');
				$('.wrap_gage_code').parents('.searchLine').css('display', 'none');
				$('.wrap_tool_code').parents('.searchLine').css('display', 'block');
			}
		});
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
			url:"/mes/master/tool/read",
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
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			result[i].manage = "<span class='btn-group' seq='" + data.seq + "' extra_code='" + data.extra_code +"' tool_sort='" + data.tool_sort + "' tool_no='" + data.tool_no + "' tool_sn='" + data.tool_sn + "' revision='" + data.revision + "'>" 
			                     + "<button class='btn xsmall' onclick='base.update(this)'>수정</button>" 
			                     + "<button class='btn xsmall color red' onclick='base.remove_confirm(this)'>삭제</button>"
			                   "</span>";
		}
		//gridColumnLink(base.grid, result, ["tool_no"], "javascript:base.viewLink([[key]])", ["seq","tool_sort"]);				
		return result;
	},
	viewLink:function(seq, extra_code, tool_no, tool_sn, revision){
		if(extra_code == 'H'){
			hash.set({service:'master/toolhand/management/view&seq=null&tool_no=' + tool_no + '&tool_sn=' + tool_sn + '&revision=' + revision});
		}else if(extra_code == 'G'){
			hash.set({service: 'nfront/gage/master/view&seq=' + seq + '&tool_no=' + tool_no + '&tool_sn=' + tool_sn + '&revision=' + revision});
	    }else{
			hash.set({service:'master/tool/view&seq=' + seq});
		}
	},
	view:function(obj){
		hash.set({"service":"master/tool/view&seq="+$(obj).attr("seq")});
	},
	update:function(obj){
		var target = $(obj).closest('span');
		var tool_sort = $(target).attr("extra_code");
		if(tool_sort =='H'){
			hash.set({"service":"master/toolhand/management/update&seq="+$(target).attr("seq")});
		}else if(tool_sort == 'G'){
			var param = {
				tool_no: $(target).attr("tool_no"),
		        tool_sn: $(target).attr("tool_sn"),
		        revision: $(target).attr("revision")
			}
			$.ajax({ 
				type: "POST",
				dataType: "json",
				url: "/mes/tool/gageManagement/gageMasterRead",
				data: param,
				success:function(json, status, res){
					try{
						hash.set({'service':'nfront/gage/master/update&seq=' + json.data[0].seq + '&revision=' + json.data[0].revision});
					}catch(e){
						console.log(e);
					}
				},
				error:function(e){
					console.log(e);
				}   
			});
		}else{
		    hash.set({"service":"master/tool/update&seq="+$(target).attr("seq")});	
		}
	},
	remove_confirm:function(obj){
		var target = $(obj).closest('span');
		var tool_no = $(target).attr("tool_no");
		var tool_sn = $(target).attr("tool_sn");
		var revision = $(target).attr("revision");
		popup.create({
			title:"치공구/Tool 마스터 삭제"
			,width:320
			,height:220
			,type:"confirm"
//			,message:"TOOL No : "+tool_no+" / Serial No : "+tool_sn+" / Revision :  "+revision+" <br>Tool을 삭제하시겠습니까?"
			,message:"Tool No : "+tool_no+" <br> Serial No : "+tool_sn+" <br> Revision :  "+revision+" <br>Tool을 삭제하시겠습니까?"
			,button:[{
				title:"<strong>네</strong> (삭제)"
					,keyCode:13
					,handler:function(){
						base.remove(target);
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
		var tool_sort = $(obj).attr('tool_sort');
		var deleteUrl = "";
		
		var param = {
			tool_no: $(obj).attr("tool_no"),
			tool_sn: $(obj).attr("tool_sn"),
			revision: $(obj).attr("revision")
		};
		if(tool_sort != 'G'){
			param.seq = $(obj).attr("seq");
			deleteUrl = "/mes/master/tool/toolhandDelete";
		}else{
			deleteUrl = '/mes/tool/gageManagement/gageMasterDelete';
		}
		
		param.seq = $(obj).attr("seq");
		$.ajax({ 
			type: "POST",
			dataType: "json",
			url: deleteUrl,
			data: param,
			success: function(json, jsonStatus, res){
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