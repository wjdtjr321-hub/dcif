var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
			,attach:true
			,attachTargetSeq:hash.get("seq")
			,attachTargetName:"/master/equipmentCyclespec/attach"
		};
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/equipmentCyclespec/read",
			data:param,
			success:function(json, status, res){
				try{
					base.set(json);
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}
		});
	},
	set:function(data){
		var formData = data.data;
		var attachData = data.files;
		createForm.set({
			width:1000
			,title:"장비별 Cycle Spec 조회"
			,makeType:"view"
			,divisionType:null
			,service:"/master/equipmentCyclespec/update"
			,defaultValue:{
				seq:hash.get("seq")
				,attachDelete:"delete" // "delete = forever delete,update = deletion_flag = 'X'"
			}
			,formData:formData
			,attachData:attachData
			,beforeHandler:function(){
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					location.reload();
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Cycle Spec"
						,id:"cycle_spec"
						,type:"input"
						,width:450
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
						title:"장비"
						,id:"equipment_name"
						,type:"select"
						,width:250
						,data:common.getEquipment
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
				]]
			}
		]});
	}
}
$(document).ready(base.init);