var base = {
	init:function(){

		common.getPlant($("#plant"));
		common.getTypeVersion($("#tv"));

		$("input[num=true]").each(function(){			
			$(this).on("input",function(){
				$(this).val($(this).val().replace(/[^0-9]/g,''));
			});								 
		});		
		$("#material").on("focus",{handler:function(){base.findMaterial(base.selectMaterial)}},function(e){
			e.data.handler.call(this,this);
		});
		var help=$("icon.formHelp");
		for(let i=0;i<help.length;i++){
			$(help[i]).mouseover(function(){
				$(this).attr("data-title",$(this).attr("title")).attr("title","");
				var toolTip = $("<div/>").appendTo($("body")).addClass("helpToolTip").html($(this).attr("data-title"));
				toolTip.css({"left":$(this).offset().left-(toolTip.width()/2),"top":$(this).offset().top+16}).delay(300).fadeIn();
			}).mouseout(function(){
				$(this).attr("title",$(this).attr("data-title")).attr("data-title","");
				$(".helpToolTip").stop(true,true).fadeOut(function(){$(this).remove()});
			});
		}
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

		if($("#material").val().trim() == "") {
			parent.$.alert("Material을 입력해 주세요.");
			$("#material").focus();
			return false;											
		}			

		if($("#plant").val().trim() == "") {
			parent.$.alert("Plant를 선택해 주세요.");
			$("#plant").focus();
			return false;											
		}			                            

		if($("#tv").val().trim() == "") {
			parent.$.alert("Type Version을 선택해 주세요.");
			$("#tv").focus();
			return false;											
		}			

		if($("#eff_from").val().trim() == "") {
			parent.$.alert("Eff(From)을 입력해 주세요.");
			$("#eff_from").focus();
			return false;											
		}	
		
		if($("#eff_to").val().trim() == "") {
			parent.$.alert("Eff(To)을 입력해 주세요.");
			$("#eff_to").focus();
			return false;											
		}

		var param = {
			material:$("#material").val().trim()
			,plant:$("#plant").val().trim()
			,tv:$("#tv").val().trim()
			,eff_from:$("#eff_from").val().trim()
			,eff_to:$("#eff_to").val().trim()
			,remark:$("#remark").val().trim()
		};	  
		$.loading.make({ment:"처리중입니다."}); 			
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/changeNumber/create",
			data:param,
			success:function(json, status, res){
				try{
					if(json.error) {
						parent.$.alert(json.error);
					}else {
						parent.$.info("생성되었습니다.");
						parent.base.load();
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
	},
	findMaterial:function(handler){
		parent.popup.create({title:"자재마스터 검색",width:800,height:700,type:"content",href:"/mes/front/master/common/findMaterial.html?changeNo=true",handler:handler});
	},
	selectMaterial:function(data) {
		$("#material").val(data.material);
		$("#plant").val(data.plant);
	}
}
$(document).ready(base.init);