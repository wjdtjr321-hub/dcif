var base = {
	init:function(){
		$("input[num=true]").each(function(){			
			$(this).on("input",function(){
				$(this).val($(this).val().replace(/[^0-9]/g,''));
			});								 
		});		
	},
	lastEffChange:function() {
		if($("#last_flag").attr("checked")) {
			$("#last_flag").removeAttr("checked");
			$("#eff_to").val("");
			$("#eff_to").attr("disabled", false);
		}else {
			$("#last_flag").attr("checked",true);
			$("#eff_to").val("99999");
			$("#eff_to").attr("disabled", true);
		}
	},
	create:function(){	  	
		
		if($("#sysCd").val().trim() == "") {
			parent.$.alert("시스템코드를 입력해 주세요.");
			$("#sysCd").focus();
			return false;											
		}			

		if($("#menuCode").val().trim() == "") {
			parent.$.alert("메뉴Code를 입력해 주세요.");
			$("#menuCode").focus();
			return false;											
		}			                            

		if($("#reqId").val().trim() == "") {
			parent.$.alert("요청자 정보가 없습니다.");
			$("#reqId").focus();
			return false;											
		}			

		if($("#reqNm").val().trim() == "") {
			parent.$.alert("요청자 정보가 없습니다.");
			$("#reqNm").focus();
			return false;											
		}			

		if($("#csrTitle").val().trim() == "") {
			parent.$.alert("요청제목을 입력해 주세요.");
			$("#csrTitle").focus();
			return false;											
		}

		if($("#csrCompCd").val().trim() == "") {
			parent.$.alert("요청회사 정보를 찾을 수 없습니다.");
			//$("#csrCompCd").focus();
			return false;											
		}
		
		var param = {
			 sysCd:$("#sysCd").val().trim()
			,menuCode:$("#menuCode").val().trim()
			,reqId:$("#reqId").val().trim()
			,reqNm:$("#reqNm").val().trim()
			,csrTitle:$("#csrTitle").val().trim()
			,csrNote:editor.getHTML().trim()
			,csrCompCd:$("#csrCompCd").val().trim()
		};
		
		$.loading.make({ment:"처리중입니다."});
		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			contentType: 'application/json',
			url:"/mes/itsm/sr/create",
			data:JSON.stringify(param),
			success:function(json, status, res){
				try{
					if(json.error) {
						parent.$.alert(json.error);
					}else {
						parent.$.info("요청되었습니다.");
						if(parent.base.load) {
							parent.base.load();
						};
						parent.popup.close();
					}
				}catch(e){
					console.log(e);
				}finally{
				  	$.loading.del();
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	}
}
$(document).ready(base.init);