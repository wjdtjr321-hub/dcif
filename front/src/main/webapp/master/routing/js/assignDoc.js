var base = {
	gop:null,
	workcenter:null,
	type:urlParam.get("type"),
	target:null,
	init:function(){
		$.loading.make({ment:"데이터를 불러오는 중입니다."});

		if(parent.base.targetTr) {
			base.target = parent;	
		}else {
			base.target = parent.$('#pop_iframe0').get(0).contentWindow;
		}

		base.assignLoad();
		$("#search_value").on("keydown",function(e){
			if (e.key === 'Enter') {
				base.docReload();
			}
		});
	},
	assignLoad:function(){
		var data = base.target.base.targetTr.attr("Doc")?JSON.parse(base.target.base.targetTr.attr("Doc")):[];
		var height = base.type=="view"?590:210;
		base.columns = [
			{header:'<input type=\'checkbox\' id=\'checkbox1\' onclick=\'base.checkAll(this)\'>',name:'_checked', width:30,resizable: false}
			,{header:'Document No.',name:'document_no',resizable: true, minWidth:100, width:200,type:"text",align:"center"}
			,{header:'Type',name:'document_type',resizable: true,minWidth:100, type:"text"}
			,{header:'Project',name:'project_name',resizable: true,minWidth:100, type:"text"}
			,{header:'Revision',name:'revision',resizable: false,width:70,type:"text",align:"center"}
			,{header:'Sheet',name:'sheet',resizable: false,width:70,type:"text",align:"center"}
		];

		createForm.list.create({
			name:"Assign"
			,list:true
			,id:"assignTool"
			,listData:data
			,effect:false
			,autoScroll:false
			,bodyHeight:height
			,target:"form1"
			,columns:base.columns
		});

		const search_columns = ['document_no', 'document_type', 'project_name'];
		for (const col of base.columns) {
			if (search_columns.includes(col.name)) {
				$("#search_type").append($('<option>').val(col.name).text(col.header));
			}
		}
		$("#search_type").on("change", function() {
			$("#search_value").val("");
			// base.docReload();
		})

		if(base.type != "view"){
			base.docLoad();
		}else{
			$.loading.del();
			$(".hideArea").hide();
			setTimeout(function(){
				$(".tui-grid-row").addClass("default");
			},200);
		}
	},
	docLoad:function(){
		var param = {
			sort:"document_no"
			,sortType:"ASC"
			,active_flag:"X"
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/document/read",
			data:param,
			success:function(json, status, res){
				try{
					var datas = [];
					var k = 0;
					for(var i=0;i<json.data.length;i++){
						if(base.checkAssign(json.data[i])){
							datas[k++] = json.data[i];
						}
					}
					createForm.list.create({
						name:"Doc Master"
						,list:true
						,id:"document"
						,listData:datas
						,effect:false
						,autoScroll:false
						,bodyHeight:200
						,target:"form2"
						,columns:[
							{header:'<input type=\'checkbox\' id=\'checkbox2\' onclick=\'base.checkAll(this)\'>',name:'_checked', width:30,resizable: false}
							,{header:'Document No.',name:'document_no',resizable: true, minWidth:100, width:200,type:"text",align:"center"}
							,{header:'Type',name:'document_type',resizable: true,minWidth:100, type:"text"}
							,{header:'Project',name:'project_name',resizable: true,minWidth:100, type:"text"}
							,{header:'Revision',name:'revision',resizable: false,width:70,type:"text",align:"center"}
							,{header:'Sheet',name:'sheet',resizable: false,width:70,type:"text",align:"center"}
						]
					});
					$.loading.del();
					base.set();
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   

		});
	},
	checkAll:function(obj) {
		const objId = $(obj).attr("id");
		if (objId == "checkbox1") {
			const firstListForm = $("#form1");
			if (firstListForm.find("input[type=checkbox]:first").is(":checked")) {
				firstListForm.find("input[type=checkbox]").prop("checked", true);
			} else {
				firstListForm.find("input[type=checkbox]").prop("checked", false);
			}
		} else if (objId == "checkbox2") {
			const secondListForm = $("#form2");
			if (secondListForm.find("input[type=checkbox]:first").is(":checked")) {
				secondListForm.find("input[type=checkbox]").prop("checked", true);
			} else {
				secondListForm.find("input[type=checkbox]").prop("checked", false);
			}
		}
		// if($(".listForm input[type=checkbox]:first").is(":checked")){
		// 	$(".listForm input[type=checkbox]").prop("checked", true);
		// }else{
		// 	$(".listForm input[type=checkbox]").prop("checked", false);
		// }
	},
	checkAssign:function(data){
		var assignData = base.target.base.targetTr.attr("Doc")?JSON.parse(base.target.base.targetTr.attr("Doc")):[];
		for(var i=0;i<assignData.length;i++){
			var assign = assignData[i];
			if(data.document_no == assign.document_no && data.revision == assign.revision && data.sub_revision == assign.sub_revision && data.sheet == assign.sheet){
				return false;				
			}
		}
		return true;
	},
	set:function(){		
		setTimeout(function(){
			base.drag();
		},100);
		$("#form1").droppable({
			accept:"#form2 .tui-grid-row"
			,tolerance:"touch"
			,drop:function(event,ui){
				if ($("#form2 input[type=checkbox]:checked").closest("tr.tui-grid-row").length != 0) {
					for (const draggable of $("#form2 input[type=checkbox]:checked").closest("tr.tui-grid-row")) {
						const data = base.getData(draggable);
						createForm.list.addRow(data,"form1");
						createForm.list.remove($(draggable).find("td").eq(0));
					}
				} else {
					var data = base.getData(ui.draggable[0]);
					createForm.list.addRow(data,"form1");
					createForm.list.remove($(ui.draggable[0]).find("td").eq(0));
					base.drag();
				}
				
				$("#form2 input[type=checkbox]").prop("checked", false);
				base.drag();
			}
		});
		$("#form2").droppable({
			accept:"#form1 .tui-grid-row"
			,tolerance:"touch"
			,drop:function(event,ui){
				if ($("#form1 input[type=checkbox]:checked").closest("tr.tui-grid-row").length != 0) {
					for (const draggable of $("#form1 input[type=checkbox]:checked").closest("tr.tui-grid-row")) {
						const data = base.getData(draggable);
						createForm.list.addRow(data,"form2");
						createForm.list.remove($(draggable).find("td").eq(0));
					}
				} else {
					var data = base.getData(ui.draggable[0]);
					createForm.list.addRow(data,"form2");
					createForm.list.remove($(ui.draggable[0]).find("td").eq(0));
					base.drag();
				}
				
				$("#form1 input[type=checkbox]").prop("checked", false);
				base.drag();
			}
		});
	},
	drag:function(){
		$(".tui-grid-row").draggable({
			zIndex:100
			,revert:"invalid"
			,cursor:"move"
			,tolerance:"fit"
			,scroll: false
			,revertDuration: 100
			,start: function(event,ui){
				if ($("#form1 input[type=checkbox]:checked").length != 0) {
					$("#form1 input[type=checkbox]:checked").each(function() {
						$(this).addClass("dragStart");		
					});
				} else if ($("#form2 input[type=checkbox]:checked").length != 0) {
					$("#form2 input[type=checkbox]:checked").each(function() {
						$(this).addClass("dragStart");		
					});
				} else {
					$(event.target).addClass("dragStart");
				}
			}
			,stop: function(event,ui){
				if ($("#form1 input[type=checkbox]:checked").length != 0) {
					$("#form1 input[type=checkbox]:checked").each(function() {
						$(this).removeClass("dragStart");		
					});
				} else if ($("#form2 input[type=checkbox]:checked").length != 0) {
					$("#form2 input[type=checkbox]:checked").each(function() {
						$(this).removeClass("dragStart");		
					});
				} else {
					$(event.target).removeClass("dragStart");
				}
			}
			,helper: function(event,ui){
				const objList = [];
				const colList = [];
				if ($("#form1 input[type=checkbox]:checked").length != 0) {
					$("#form1 input[type=checkbox]:checked").each(function() {
						objList.push($(this).closest(".tui-grid-row"));
						colList.push($(this).closest(".tui-grid-table").find("colgroup"));
					});
				} else if ($("#form2 input[type=checkbox]:checked").length != 0) {
					$("#form2 input[type=checkbox]:checked").each(function() {
						objList.push($(this).closest(".tui-grid-row"));
						colList.push($(this).closest(".tui-grid-table").find("colgroup"));
					});
				} else {
					var obj = $(event.target).closest(".tui-grid-row");
					var col = $(event.target).closest(".tui-grid-table").find("colgroup");
					var div = $("<table class='dragHelper'/>").appendTo($("body")).html("<colgroup>"+col.html()+"</colgroup><tr>"+obj.html()+"</tr>");
					return div;
				}
				var div = $("<table class='dragHelper'/>").appendTo($("body"));
				var html = "";
				for (const i in objList) {
					// 50개 이상일 경우 일부만 표시
					if (i >= 50) {
						break;
					}
					html += "<colgroup>"+colList[i].html()+"</colgroup><tr>"+objList[i].html()+"</tr>";
				}
				div.html(html);
				$(div).find("input[type=checkbox]").click();

				return div;
			}
		});
	},
	getData:function(obj){
		var result = {};
		var td = $(obj).find("td");
		for(var i=0;i<td.length;i++){
			var key = td.eq(i).attr("data-column-name");
			var value = td.eq(i).find(".textLayer");
			result[key] = stripTags(value.html());
		}
		return result;
	},
	save:function(){
		var data = [];
		for(var i=0;i<$("#form1 .tui-grid-rside-area tr.tui-grid-row").length;i++){
			var tr = $("#form1 .tui-grid-rside-area tr.tui-grid-row").eq(i);
			data[i] = base.getData(tr);
		}
		base.target.base.assign("Doc",data);
		parent.popup.close();
	},
	docReload:function(){
		var param = {
			sort:"document_no"
			,sortType:"ASC"
			,active_flag:"X"
		};
		if($("#search_value").val().replace(/ /g,"") != ""){
			param[$("#search_type").val()] = "*"+$("#search_value").val()+"*";
		}
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/document/read",
			data:param,
			success:function(json, status, res){
				try{
					createForm.list.reset("form2");
					for(var i=0;i<json.data.length;i++){
						var datas = [];
						var k = 0;
						var target = $("#form1 .tui-grid-rside-area tr.tui-grid-row");
						for(let j=0;j<target.length;j++){
							var tr = target.eq(j);
							datas[k++] = stripTags(tr.find("td[data-column-name=document_no] .textLayer").html());
						}
						if(!datas.includes(json.data[i]['document_no'])){
							createForm.list.addRow(json.data[i],"form2");
						}
					}

					base.set();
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