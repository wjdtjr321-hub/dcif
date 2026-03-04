var base = {
	pageSize:25,
	sort:(hash.get("sort"))?hash.get("sort"):"create_date",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"desc",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		var windowHeight = document.documentElement.offsetHeight;
		base.columns = [{
				title:"관리",id:"manage",
				grid:{resizable:false,width:150}
			},{
				title:"Nc Program No",id:"nc_pgm_no",
				grid:{resizable: true,width:250, sortable:true},
				// grid:{resizable: false,width:150, sortable:true,className:"bold-underline",onClick:{handler:base.view,args:["seq"]}},
				excel:{width:200},
				search:{type:"input",width:200,upper:true,paste:true}
			},{
				title:"Class",id:"nc_class",
				grid:{width:100,sortable:true,resizable:true},
				excel:{width:100},
				search:{type:"select",width:120}
			},{
				title:"Part No",id:"part_no",
				grid:{width:250, align:"center", sortable:true},
				excel:{width:250},
				search:{type:"input",width:200}
			},{
				title:"Part Name",id:"part_name",
				grid:{width:250, align:"center", sortable:true},
				excel:{width:250},
				//search:{type:"input",width:200}
			},{
				title:"고객 Program No",id:"customer_pgm_no",
				excel:{width:235},
			},{
				title:"Project",id:"project_name",
				excel:{width:235},
			},{
				title:"DWG/MBD Set Name",id:"dwg_set_name",
				excel:{width:235},
			},{
				title:"DWG/MBD Revision",id:"dwg_revision",
				grid:{resizable:false,width:90,sortable:false},
				excel:{width:150},
			},{
				title:"PL Revision",id:"pl_revision",
				excel:{width:150},
			},{
				title:"PIT No",id:"pit_no",
				grid:{width:120, align:"center", sortable:true},
				excel:{width:150},
			},{
				title:"PIT Revision",id:"pit_revision",
				grid:{width:90,sortable:true,resizable:false},
				excel:{width:90}
			},{
				title:"CIS No",id:"cis_no",
				grid:{resizable:true,width:120,sortable:true},
				excel:{width:150}
			},{
				title:"CIS Revision",id:"cis_revision",
				grid:{width:90, align:"center", sortable:true},
				excel:{width:90}
			},{
				title:"NC Revision",id:"nc_revision",
				grid:{resizable:false,width:90,sortable:false},
				excel:{width:90}
			},{
				title:"Program Revision",id:"pgm_revision",
				excel:{width:150},
			},{
				title:"MJS Revision",id:"mjs_revision",
				excel:{width:150},
			},{
				title:"NC Catia Data Set",id:"nc_catia_data_set",
				excel:{width:150},
			},{
				title:"NC Machine",id:"nc_machine",
				excel:{width:150},
				search:{type:"input",width:200}
			},{
				title:"적용공정",id:"apply_op",
				excel:{width:150},
			},{
				title:"Programmer",id:"programmer",
				excel:{width:150},
				search:{type:"input",width:120}
			},{
				title:"Program Date",id:"pgm_date",
				excel:{width:150},
			},{
				title:"ME",id:"me",
				excel:{width:150},
				search:{type:"input",width:200}
			},{
				title:"ME 부서",id:"me_department",
				excel:{width:150},
			},{
				title:"QC",id:"qc",
				excel:{width:150},
				search:{type:"input",width:200}
			},{
				title:"QC Date",id:"qc_date",
				excel:{width:150},
			},{
				title:"Source Data",id:"src_data",
				excel:{width:150},
			},{
				title:"Source Revision",id:"src_revision",
				excel:{width:150}, 
			},{
				title:"Approval Date",id:"approval_date",
				excel:{width:150},
			},{
				title:"생성자",id:"creator_name",
				grid:{resizable:false,width:100, sortable:true},
				excel:{width:150}
			},{
				title:"생성일",id:"create_date",
				excel:{width:200},
				grid:{resizable:false,width:150, sortable:true}
			},{
				title:"최종 변경자",id:"udt_user_name",
				excel:{width:150},
			},{
				title:"최종 변경일",id:"udt_dtm",
				excel:{width:150},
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
		list.set(base.columns,{excel:{api:"master/ncProgram/read",fileName:(main.nowMenu.name).replaceAll("/","-")}});
		base.load();
		setTimeout(() => {base.setCustomFunction(2, "master/ncProgram/view&seq=")}, 100);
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
			url:"/mes/master/ncProgram/read",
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
					var seq = base.grid.getValue(ev.rowKey, "seq");
					if(ev.columnName == "manage"){
						return;
					}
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
			result[i].manage = "<span class='btn-group' seq='"+data.seq+"' nc_pgm_no='"+data.nc_pgm_no+"' nc_class='"+data.nc_class+"'><button class='btn xsmall' onclick='base.update(this)'>수정</button><button class='btn xsmall color blue' onclick='base.reportSelect(this)'>Report</button><button class='btn xsmall color red' onclick='base.remove_confirm(this)'>삭제</button></span>";
		}
		gridColumnLink(base.grid, result, ["nc_pgm_no"], "javascript:base.viewLink([[key]])", ["seq"]);
		$("#nc_class").html("<option value=''><option value='NC'>NC</option></option><option value='CMM'>CMM</option>");
		return result;
	},
	viewLink:function(seq){
		hash.set({"service":"master/ncProgram/view&seq="+seq});
	},
	update:function(obj){
		var target = $(obj).closest("span");
		hash.set({"service":"master/ncProgram/update&seq="+target.attr("seq")+"&nc_pgm_no="+target.attr("nc_pgm_no")+"&nc_class="+target.attr("nc_class")});
	},
	remove_confirm:function(obj){
		var target = $(obj).closest("span");
		var nc_pgm_no = target.attr("nc_pgm_no");
		popup.create({
			title:"NC Program 삭제"
			,width:320
			,height:170
			,type:"confirm"
			,message:"NC Program Number : "+nc_pgm_no+" <br> NC Program을 삭제하시겠습니까?"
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
		var target = $(obj).closest("span");
		var param = {
			seq:target.attr("seq")
		   ,nc_pgm_no:target.attr("nc_pgm_no")
		   ,nc_class:target.attr("nc_class")
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/ncProgram/delete",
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
	},
	reportSelect: function (obj) {
		base.reportTarget = obj;
		popup.create({ title: "NC Program Report", width: 900, height: 620, type: "content", href: "/mes/front/master/ncProgram/reportSelect.html" });
	},
	report:function(data){
		const reportDataElement = $(base.reportTarget).parent();
		const seq = reportDataElement.attr("seq");
		const dataParam = {
			"sheetVal" : "nc_sheet_dongyoung",
			"request_note" : data["request_note"],	
			"configuration_info" : data["configuration_info"],
			"gop_list" : data["gop_list"]
		}

		var datetime = new Date();
		var fileName = datetime.getTime();

		excel.time = new Date();
	    base.grid.dispatch('setLoadingState', 'LOADING');											 
		var xhr = new XMLHttpRequest();												 
		xhr.open('POST', "/mes/util/pdf/ncProgramApproval", true);											 
		xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
		xhr.responseType = 'blob';
		xhr.onload = function(e) {
			if(this.status === 200) {
				var blob = this.response;
				if(blob.size == 0){
					$.alert("다운로드 받을 데이터가 없습니다.");
				}else{
					base.reportBlob = new Blob([blob],{type:"application/pdf"});													 
					base.reportBlob.fileName = fileName;
					popup.create({title:"Routing Report",width:1000,height:800,type:"content",href:"/mes/front/common/report.html"});
				}
				base.grid.dispatch('setLoadingState', 'DONE');
			}
		};

		// 추후에 여러 개를 출력을 위해
		xhr.send("array="+JSON.stringify([seq])+"&param="+JSON.stringify(dataParam));
	}
}
$(document).ready(base.init);
$(window).resize(function(){
	if(base.grid){
		var windowHeight = document.documentElement.offsetHeight;
		base.grid.setBodyHeight(windowHeight-200);
	}
});