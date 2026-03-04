var base = {
	target:null,
	init:function(){		

		$.loading.make({ment:"데이터를 불러오는 중입니다."});		

		if(parent.base.targetTr) {
			var parentObj = $(parent.base.targetTr).find("input[name=standard_text_title]");
			base.getStandardText(parentObj.attr("standard_text_code"));
			//base.getStandardText 로 값 불러오는 로직 변경 후 주석 처리
//			$("#standard_title").val(parentObj.attr("standard_text_title"));
//			$("#standard_revision").val(parentObj.attr("standard_text_revision"));
//			$("#standard_text").val(parentObj.attr("standard_text"));  
			if(parentObj.attr("standard_text_code")) {
				$("#standard_title").attr("disabled", true);
				$("#standard_text").attr("disabled", true);
			}	  
			base.target = parent.base.targetTr;
		}else {
			var parentObj = parent.$('#pop_iframe0').get(0).contentWindow.base.targetTr.find("input[name=standard_text_title]");
			base.getStandardText(parentObj.attr("standard_text_code"));
			//base.getStandardText 로 값 불러오는 로직 변경 후 주석 처리
//			$("#standard_title").val(parentObj.attr("standard_title"));
//			$("#standard_revision").val(parentObj.attr("standard_text_revision"));
//			$("#standard_text").val(parentObj.attr("standard_text"));  
			if(parentObj.attr("standard_text_code")) {
				$("#standard_title").attr("disabled", true);
				$("#standard_text").attr("disabled", true);
			}
			base.target = parent.$('#pop_iframe0').get(0).contentWindow.base.targetTr;
		}
		$.loading.del();
	},
	getStandardText:function(value){
		var param = {
			sort:"code"
			,sortType:"asc"
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/standardText/read",
			data:param,
			success:function(json, status, res){
				try{
					var nowValue;
					for(var i=0;i<json.data.length;i++){
						var data = json.data[i];
						$("#standard_text_code_list").append($("<option value='"+data.code+"' seq='"+data.seq+"' standard_title='"+data.title+"' standard_text='"+data.standard_text+"' standard_revision='"+data.revision+"' inspection_code='"+data.inspection_code+"' title='"+data.code+"'>"+data.title+" ("+data.revision+")"+((data.active_flag)?" - Active":"")+"\n"+data.standard_text+"</option>"));
						if(json.data[i].code === value){
							nowValue = json.data[i];
						}
					}		
					if(value){
						setTimeout(function(){
							$("#standard_text_code").val(value);
							$("#standard_title").val(nowValue.title);
							$("#standard_text").val(nowValue.standard_text);
							$("#standard_revision").val(nowValue.revision);
						},10);
					} else {
						setTimeout(function(){
							var parentObj = $(parent.base.targetTr).find("input[name=standard_text_title]");
							$("#standard_title").val(parentObj.attr("standard_title"));
							$("#standard_revision").val(parentObj.attr("standard_text_revision"));
							$("#standard_text").val(parentObj.attr("standard_text"));
						},10);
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
	standardTextChange:function(obj) {
		if($(obj).val()=="") {	  
			$("#standard_revision").val("");
			$("#standard_title").val("");
			$("#standard_text").val("");				
			$("#standard_text").attr("disabled", false);
			$("#standard_title").attr("disabled", false);
		}else {							
			var selectObj = $("#standard_text_code_list").children();
			var check = false;
			for(var i = 0; i < selectObj.length; i++){
				if(selectObj[i].value == $(obj).val()){
					$("#standard_title").val($(selectObj[i]).attr("standard_title"));
					$("#standard_revision").val($(selectObj[i]).attr("standard_revision"));
					$("#standard_text").val($(selectObj[i]).attr("standard_text"));
					$("#standard_title").attr("disabled", true);
					$("#standard_text").attr("disabled", true);
					check = true;
				}
			}
			if(!check){
				$(obj).val("");
				$("#standard_revision").val("");
				$("#standard_title").val("");
				$("#standard_text").val("");				
				$("#standard_text").attr("disabled", false);
				$("#standard_title").attr("disabled", false);
			}
		}
	},
	save:function(){									   		
		if($("#standard_text").val().trim().length > 0) {
			if($("#standard_title").val().trim() == "") {
				$.alert("Standard Text를 입력할시 Standard Text Title은 필수로 입력하셔야 합니다.");
				return false;
			}
		}
		var selected = $("#standard_text_code").val()
		var seq = $("#standard_text_code_list option[value='"+ selected +"']").attr("seq");
		if($("#standard_title").val().trim().length > 0){
			$(base.target).find("input[name=standard_text_title]").val($("#standard_title").val()+($("#standard_text").val()?" - "+$("#standard_text").val():""));
		}else {
			$(base.target).find("input[name=standard_text_title]").val('');
		}
		$(base.target).find("input[name=standard_text_title]").attr("standard_title", $("#standard_title").val());
		$(base.target).find("input[name=standard_text_title]").attr("standard_seq", seq);								   
		$(base.target).find("input[name=standard_text_title]").attr("standard_text_code", $("#standard_text_code").val());
		$(base.target).find("input[name=standard_text_title]").attr("standard_text_revision", $("#standard_revision").val());
		$(base.target).find("input[name=standard_text_title]").attr("standard_text", $("#standard_text").val());
		$(base.target).find("input[name=standard_text_title]").attr("title", $("#standard_text").val());
		if($("#standard_text_code_list option[value='"+ selected +"']").attr("inspection_code")) {
			$(base.target).find("select[name=inspection_code]").val($("#standard_text_code_list option[value='"+ selected +"']").attr("inspection_code"));
		}else {
			$(base.target).find("select[name=inspection_code]").val('');
		}
		parent.popup.close();
	}
}
$(document).ready(base.init);