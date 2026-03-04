var base = {
	extend:false,
	temp:[],
	init:function(){
		$("#date").val(urlParam.get("date"));
		$("#date_from").val(urlParam.get("date"));
		$("#workType").html("<option value=''></option>");
		var data;
		for(var i=0;i<parent.base.workType.length;i++){
			data = parent.base.workType[i];
			$("#workType").append($("<option value='"+data.work_type+"' title='"+(data.remark?data.remark:"")+"' workTypeSeq='"+data.seq+"' total_time='"+data.total_time+"' remark='"+data.remark+"' time_from='"+data.time_from+"' time_to='"+data.time_to+"'>"+data.work_type+" - "+data.remark+"</option>"));
		}
		var data = parent.base.finalData[urlParam.get("date").replace(/\//g,"-")];

		if(!data.work_flag){
			$("#workCategory").val("N");
			base.categoryChange($("#workCategory"));
		}else if(data.work_flag == "X" && data.holiday_work_flag == "X"){
			$("#workCategory").val("T");
			$("#workType").val(data.work_type);
			base.getBreakType();
		}else{
			$("#workType").val(data.work_type);
			base.getBreakType();
		}
		$("#remark").val(data.remark);
		$("#workTypeFactor").val(data.work_type_factor);

		if(urlParam.get("type") == 'view') {
			$("#after_save").css("display","none");
			$("#remark").prop("disabled",true);
			$("#workType").prop("disabled",true);
			$("#workTypeFactor").prop("disabled",true);
			$("#workCategory").prop("disabled",true);
			$("#workCategory").prop("disabled",true);
			$("#save_button").css("display","none");
		}
		$("input[name=multi_save_flag]").change(function(){
			if(!this.checked){
				$("input[name=multi_save_weekday]:checked").each(function(i){
					$(this).prop("checked",false); 
				});
			}
		});
		$("input[name=multi_save_weekday]").change(function(){
			var multi_save_weekday = [];
			$("input[name=multi_save_weekday]:checked").each(function(i){
				multi_save_weekday.push($(this).val());
			});
			if(multi_save_weekday.length>0){
				$("input:checkbox[id='multi_save_flag']").prop("checked", true); 
			}
		});
		$("#date_from").datepicker({
			showButtonPanel: true,
			showOtherMonths: true,
			selectOtherMonths: true,
			numberOfMonths: 1,
			changeMonth: true,
			changeYear: true
		});
		$("#date_from").on("dblclick",function(){
			$(this).val("");
		});
		$("#date_to").datepicker({
			showButtonPanel: true,
			showOtherMonths: true,
			selectOtherMonths: true,
			numberOfMonths: 1,
			changeMonth: true,
			changeYear: true
		});
		$("#date_to").on("dblclick",function(){
			$(this).val("");
		});
		$("img.calendarIcon").click(function(){
			$("#"+$(this).attr("target")).focus();
		});
		base.set();
	},
	categoryChange:function(obj){
		if($(obj).val() == "N"){
			$(".workType.must").hide();
			$(".workTypeFactor.must").hide();
			$("#workType").prop("disabled",true).val("");
			$("#workTypeFactor").prop("disabled",true).val("");
			$("#breakType").html("");
			$("#workTypeTime").val("");
		}else{
			$(".workType.must").show();
			$(".workTypeFactor.must").show();
			$("#workType").prop("disabled",false);
			$("#workTypeFactor").prop("disabled",false).val("100");
		}
	},	
	getBreakType:function(obj){
		$("#breakType").html("");
		
		if ($("#workType").val() != ''){
			$("#workTypeTime").val($("#workType option:selected").attr("remark")+" "+$("#workType option:selected").attr("time_from").replace(/\B(?<!\.\d*)(?=(\d{2})+(?!\d))/g, ":")+" ~ "+$("#workType option:selected").attr("time_to").replace(/\B(?<!\.\d*)(?=(\d{2})+(?!\d))/g, ":") + " ("+parseFloat($("#workType option:selected").attr("total_time")).toFixed(2)+" h)");
			var workTypeSeq = $("#workType option:selected").attr("workTypeSeq");
			var data;
			for(var i=0;i<parent.base.breakType.length;i++){
				data = parent.base.breakType[i];
				if(data.work_type_seq == workTypeSeq){
					$("<div/>").appendTo($("#breakType")).addClass("list").html("<span class='title'>"+data.remark+"</span><span class='time'>"+data.time_from.replace(/\B(?<!\.\d*)(?=(\d{2})+(?!\d))/g, ":")+" ~ "+data.time_to.replace(/\B(?<!\.\d*)(?=(\d{2})+(?!\d))/g, ":")+"</span>");
				}
			}
		}
	},
	save:function(){
		if($("#workCategory").val() != "N"){
			if(!$("#workType").val()){
				parent.$.alert("가동코드는 필수 입니다.");
				$("#workType").focus();
				return false;
			}
			if($("#workTypeFactor").val().replace(/ /g,"") == ""){
				parent.$.alert("Factor는 필수 입니다.");
				$("#workTypeFactor").focus();
				return false;
			}
		}

		if($("#multi_save_flag").prop("checked")) {
			if($("#date_from").val().replace(/ /g,"") == ""){
				parent.$.alert("반영기간(From)을 입력해주세요.");
				$("#date_from").focus();
				return false;
			}
			if($("#date_to").val().replace(/ /g,"") == ""){
				parent.$.alert("반영기간(To)을 입력해주세요.");
				$("#date_to").focus();
				return false;
			}
			var date_from = new Date($("#date_from").val().replace(/ /g,"").replace("/","-"));
			var date_to = new Date($("#date_to").val().replace(/ /g,"").replace("/","-"))
			if(date_from > date_to){
				parent.$.alert("시작일이 종료일보다 클 수 없습니다.");
				$("#date_to").focus();
				return false;
			}
		}

		var multi_save_weekday = [];
		$("input[name=multi_save_weekday]:checked").each(function(i){
			multi_save_weekday.push($(this).val());
		});
		let calendar_key = {};
		if(base.extend){
			$("input[name=workcenter]:checked").each(function(i){
				base.temp.push($(this).val());
				let parent_workcenter=$(this).val();
				let child_equipment=[];
				$("input[parent="+parent_workcenter+"]:checked").each(function(i){
					child_equipment.push($(this).val());
				});
				if((parent.$("#workcenter").val()!="")&&(parent.$("#equipment").val()!="")&&(parent.$("#workcenter").val()==$(this).val())){
					if(!child_equipment.includes(parent.$("#equipment option:selected").attr("equipment_seq"))){
						child_equipment.push(parent.$("#equipment option:selected").attr("equipment_seq"));
					}
				}
				calendar_key[parent_workcenter]=child_equipment;
			});
			if(parent.$("#workcenter").val() && parent.$("#equipment").val()&&!base.temp.includes(parent.$("#workcenter").val())){
				let child_equipment=[];
				child_equipment.push(parent.$("#equipment option:selected").attr("equipment_seq"));
				calendar_key[parent.$("#workcenter").val()]=child_equipment;
			}
		}else{
			if(parent.$("#workcenter").val() && parent.$("#equipment").val()){
				let child_equipment=[];
				child_equipment.push(parent.$("#equipment option:selected").attr("equipment_seq"));
				calendar_key[parent.$("#workcenter").val()]=child_equipment;
			}else{
				if(parent.$("#workcenter").val()){
					let child_equipment=[];
					child_equipment.push(parent.$("#workcenter").val());
					calendar_key["ASSEMBLY"]=child_equipment;
				}
			}
			
		}
		var param = {
			work_flag:$("#workCategory").val() == "W" || $("#workCategory").val() == "T"?"X":""
			,holiday_work_flag:$("#workCategory").val() == "T"?"X":""
			,work_type:$("#workType").val()
			,work_type_factor:$("#workTypeFactor").val()
			,remark:$("#remark").val()
			,date:$("#date").val()
			,multi_save_flag:$("#multi_save_flag").prop("checked")?"X":""
			,multi_save_holiday_flag:$("#multi_save_holiday_flag").prop("checked")?"X":""
			,multi_save_weekday:JSON.stringify(multi_save_weekday)
			,date_from:$("#date_from").val()
			,date_to:$("#date_to").val()
		};
		if(Object.keys(calendar_key).length>0){
			param["calendar_type"] = "workcenter";
			param["multi_calendar_key"] = JSON.stringify(calendar_key);
			if(!parent.$("#workcenter").val() && !parent.$("#equipment").val()){
				param["common"] = true;
			}
		}
		$.loading.make({ment:"저장중입니다."});
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/factoryCalendar/snkUpdate",
			data:param,
			success:function(json, status, res){
				try{
					parent.$.info("정상적으로 수정하였습니다.");
					parent.base.load();
					parent.popup.close();
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}
		});

	},
	set:function () {
		// 장비별 일괄적용 버튼 체크
		parent.document.getElementsByClassName('headerButton')[0].addEventListener('click', function () {
			if ($(".extend").css('display')=="none") {
				parent.document.getElementsByClassName('popLayer')[0].style.width = '910px';
				parent.document.getElementsByClassName('popLayer')[0].style.marginLeft = '-455px'
				parent.document.getElementsByClassName('headerButton')[0].children[0].className="leftArrow";
				$(".extend").css('display','block');
				base.extend=true;
			}else{
				parent.document.getElementsByClassName('popLayer')[0].style.width = '400px';
				parent.document.getElementsByClassName('popLayer')[0].style.marginLeft = '-200px'
				parent.document.getElementsByClassName('headerButton')[0].children[0].className="rightArrow";
				$(".listForm input[type=checkbox]").prop("checked", false);
				$(".extend").css('display','none');
				base.extend=false;
			}
		});
		// 작업장 목록 로드
		createForm.set({
			width:500
			,divisionType:null
			,removeTitleArea:true
			,target:".extend"
			,data:[{
				list:true
				,id:"workcenterTree"
				,bodyHeight:document.documentElement.offsetHeight-145
				,target:"form0"
				,columns:[
					{header:'작업장코드',name:'workcenter', width:110,resizable: false}
					,{header:'작업장',name:'name', resizable: false}
					,{header:'<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>',name:'_checked', width:30, resizable: false}
				]
			}
			]
		});
		setTimeout(function(){
			base.load();
		},100);
	},	
	load:function(){
		var param = {
			sort:"workcenter"
			,sortType:"ASC"
			,ccr_flag: 'X'
			,treeType:true			
		};
		base.grid["workcenterTree"].dispatch('setLoadingState','LOADING');
		$.ajax({ 
			type:"POST",
			dataType:"json",
			//url:"/mes/master/workcenter/read",
			url:"/mes/apsAssembly/workcenter/readSnkCalendar",
			data:param,
			success:function(json, status, res){
				try {
					$(".beforeLoad").remove();
					$(".tui-grid-rside-area .tui-grid-body-area").html("<div class='treeArea' ></div>");
					base.grid["workcenterTree"].dispatch('setLoadingState','DONE');
					for(var i=0;i<json.data.length;i++){
						var data = json.data[i];
						let equipment = data.equipment;
						if (equipment.length > 0){
							base.makeLine({parent_workcenter:data.workcenter,name:data.name,child_count:equipment.length,level:0});
							for(var j=0;j<equipment.length;j++){
								base.makeLine({parent_workcenter:data.workcenter,equipment_seq:equipment[j].equipment_seq,name:equipment[j].equipment_name,child_count:0,level:1});
							}
						}
					}
					
					base.makeLine({parent_workcenter:'ASSEMBLY',name:'조립 작업장',child_count:data.multi_work_count,level:0});
					for(var i=0;i<json.data.length;i++){
						var data = json.data[i];
						if (data.category == "A"){
							base.makeLine({parent_workcenter:'ASSEMBLY',equipment_seq:data.workcenter,name:data.name,child_count:0,level:1});
						}
					}
					
					var lastLevel = 0;
					var lastTarget = $(".treeArea");
					for(var i=0;i<$(".treeArea .childArea").length;i++){
						var area = $(".treeArea .childArea").eq(i);
						var child = area.find(".line[parent="+area.attr("parent")+"]");
						for(var j=0;j<child.length;j++){
							if(j == child.length-1){
								child.eq(j).addClass("lastChild");
							}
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
	makeLine:function(data){
		var target = ($(".childArea[parent="+data.parent_workcenter+"]").length > 0)?$(".childArea[parent="+data.parent_workcenter+"]").eq(-1):$(".treeArea").eq(-1);
		var line = $("<div/>").appendTo(target).addClass("line level"+data.level).attr({"parent":data.parent_workcenter,"child":data.child_count,"name":data.name,"level":data.level});
		let workcenter=null;
		let name=null;
		if(data.level==0){
			/*workcenter = $("<span/>").appendTo(line).addClass("workcenter").width($("th[data-column-name=workcenter]").width()+102).html(data.parent_workcenter);
			name = $("<span/>").appendTo(line).addClass("name").width($("th[data-column-name=name]").width() + 334);
			var workcenterChk = $("<input type=\'checkbox\' onChange=\'base.checkWorkcenter(this)\' name=\'workcenter\' value=\'"+data.parent_workcenter+"\'>").appendTo(line).width($("th[data-column-name=_checked]").width() + 62);*/
			
			workcenter = $("<span/>").appendTo(line).addClass("workcenter").width($("th[data-column-name=workcenter]").width()+122).html(data.parent_workcenter);
			name = $("<span/>").appendTo(line).addClass("name").width($("th[data-column-name=name]").width() + 314);
			var workcenterChk = $("<input type=\'checkbox\' onChange=\'base.checkWorkcenter(this)\' name=\'workcenter\' value=\'"+data.parent_workcenter+"\'>").appendTo(line).width($("th[data-column-name=_checked]").width() + 61);
		}
		if(data.level==1){
			/*workcenter = $("<span/>").appendTo(line).addClass("workcenter").width($("th[data-column-name=workcenter]").width()+102);
			name = $("<span/>").appendTo(line).addClass("name").width($("th[data-column-name=name]").width() + 334);
			var equipmentChk = $("<input type=\'checkbox\' onChange=\'base.checkEquipment(this)\' name=\'equipment\' parent=\'"+data.parent_workcenter+"\' value=\'"+data.equipment_seq+"\'>").appendTo(line).width($("th[data-column-name=_checked]").width() + 62);*/
			workcenter = $("<span/>").appendTo(line).addClass("workcenter").width($("th[data-column-name=workcenter]").width()+122);
			name = $("<span/>").appendTo(line).addClass("name").width($("th[data-column-name=name]").width() + 314);
			var equipmentChk = $("<input type=\'checkbox\' onChange=\'base.checkEquipment(this)\' name=\'equipment\' parent=\'"+data.parent_workcenter+"\' value=\'"+data.equipment_seq+"\'>").appendTo(line).width($("th[data-column-name=_checked]").width() + 61);
		}
		for(var i=0;i<data.level+1;i++){
			var depth = $("<u/>").appendTo(name).addClass("depth");
			if(i == data.level){
				var icon = $("<icon/>").appendTo(depth);
				if(data.child_count == 0){
					icon.addClass("noChild");
				}else{
					icon.click(function(){
						base.childSpread(this);
					});
				}
			}else if(i == data.level-1){
				depth.addClass("border near");
			}else{
				depth.addClass("border");
			}
		}
		$("<label/>").appendTo(name).html(data.name);
		if(data.child_count > 0){
			$("<div/>").appendTo(target).addClass("childArea level"+data.level+1).attr("parent",data.parent_workcenter);
		}
	},
	childSpread:function(obj){
		$(obj).closest(".line").disableSelection();
		var parent_workcenter = $(obj).closest(".line").attr("parent");
		if($(".childArea[parent="+parent_workcenter+"]").css("display") == "block"){
			$(obj).addClass("open");
			$(".childArea[parent="+parent_workcenter+"]").slideUp({duration:300,easing:"easeInOutQuart"});
		}else{
			$(obj).removeClass("open");
			$(".childArea[parent="+parent_workcenter+"]").slideDown({duration:300,easing:"easeInOutQuart"});
		}
		setTimeout(function(){
			$(obj).closest(".line").enableSelection();
		},300);
	},
	checkWorkcenter:function(obj){
		// 작업장 체크 시 작업장 소속 장비 전체 체크
		if ($(obj).is(":checked")) {
			$(".childArea input[parent="+$(obj).val()+"]").prop("checked", true);
		} else {
			$(".childArea input[parent="+$(obj).val()+"]").prop("checked", false);
		}
	},
	checkEquipment:function(obj){
		// 장비 체크 
		let parent_workcenter=$(obj).attr('parent');
		var total = $(".childArea input[parent="+parent_workcenter+"]").length;
		var checked = $(".childArea input[parent="+parent_workcenter+"]:checked").length;
		if (checked > 0) {
			$(".treeArea input[value="+parent_workcenter+"]").prop("checked", true);
		}else{
			$(".treeArea input[value="+parent_workcenter+"]").prop("checked", false);
		}
	}
}
$(document).ready(base.init);

$(window).resize(function(){
	var windowHeight = document.documentElement.offsetHeight;
	// 작업장-장비 목록 높이, 패딩 설정
	$(".createForm").height(windowHeight-103);
	$(".formArea").height("calc(100%)");
	$(".formArea").css("margin", 0);
	$(".listForm").css("padding", 0);
});