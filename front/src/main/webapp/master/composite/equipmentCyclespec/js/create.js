var base = {
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"장비별 Cycle Spec 생성"
			,divisionType:null
			,service:"/mes/master/equipmentCyclespec/create"
			,beforeHandler:function(form){
				var equipmentData = new Array();
				for(var i=0;i<$(".equipmentArea .line").length;i++){
					var equipment = $(".equipmentArea .line").eq(i);
					var map = {
						"equipment_code":equipment.attr("equipment_code")
						,"equipment_name":equipment.attr("equipment_name")
					}
					equipmentData.push(map);

				}
				form.set("equipmentData",JSON.stringify(equipmentData));
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/composite/equipmentCyclespec/list"});
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Cycle Spec"
						,id:"cycle_spec"
						,type:"select"
						,width:450
						,maxLength:50
						,data:common.getCyclespec
						,dataType:"all"
						,must:true
					},
					{
						title:"MTIME"
						,id:"mtime"
						,type:"input"
						,width:250
						,maxLength:50
						,dataType:"int"
						,must:true
					},
					{
						title:"GOP"
						,id:"group_op_no"
						,type:"input"
						,width:250
						,maxLength:50
						,dataType:"int"
						,must:true
					}
				],[
					{
						title:"장비"
						,id:"equipment_customize"
						,width:970
						,type:"customize"
						,html:"<div class='equipmentSelect'><select class='customize' id='equipment'></select><button class='btn middle color blue' onclick='base.addEquipment()'>추가</button><button class='btn middle color blue' onclick='base.initEquipment()'>기본</button></div><div class='equipmentArea'><div class='equipmentMent'>장비를 추가해주세요.</div></div>"
						,inputId:"equipment"
						,data:common.getEquipment
						,help:"스케줄링시 사용할 장비를 추가할수 있습니다."
					}

				]]
			}
		]});
	},
	initEquipment:function(){
		$(".equipmentMent").hide();
		var line = $("<div/>").appendTo($(".equipmentArea")).addClass("line").attr({"equipment_code":7}).html("<span class='del' onclick='base.delEquipment(this)'></span>Autoclave 1호기");
		$(line).attr("equipment_name","Autoclave 1호기");

		var line = $("<div/>").appendTo($(".equipmentArea")).addClass("line").attr({"equipment_code":9}).html("<span class='del' onclick='base.delEquipment(this)'></span>Autoclave 3호기");
		$(line).attr("equipment_name","Autoclave 3호기");
		$("#equipment option[value=7]").prop("disabled",true);
		$("#equipment option[value=9]").prop("disabled",true);
//		$('#equipment').val('8').prop("selected",true);
	},
	addEquipment:function(){
		if($("#equipment").val()){
			$(".equipmentMent").hide();
			var line = $("<div/>").appendTo($(".equipmentArea")).addClass("line").attr({"equipment_code":$("#equipment").val()}).html("<span class='del' onclick='base.delEquipment(this)'></span>"+$("#equipment option:selected").text());
			$(line).attr("equipment_name",$("#equipment option:selected").text());
			$("#equipment option:selected").prop("disabled",true);
			$("#equipment").val("");
		}else{
			$.alert("장비를 선택해주세요");
			$("#equipment").focus();
		}
	},
	delEquipment:function(obj){
		var code = $(obj).parent().attr("equipment_code");
		$("#equipment option[value="+code+"]").prop("disabled",false);
		$(obj).parent().remove();
		if($(".equipmentArea .line").length == 0) $(".equipmentMent").fadeIn();
	}
}
$(document).ready(base.init);