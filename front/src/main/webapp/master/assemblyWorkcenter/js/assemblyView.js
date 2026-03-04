var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			assemb_workct_seq:hash.get("seq")
			,equipment:true
			,workcenter_category:"A"
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/apsAssembly/workcenter/read",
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
		
		createForm.set({
			width:1000
			,title:"작업장 조회"
			,makeType:"view"
			,divisionType:null
			,defaultValue:{
				assemb_workct_seq:hash.get("seq")
				,equipment_seq:0
			}
			,service:"/mes/apsAssembly/workcenter/update"
			,formData:formData
			,beforeHandler:function(){				
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					location.reload();
//					hash.set({"service":"master/workcenter/list"});
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Category"
						,id:"workct_categry"
						,type:"customize"
						,width:200
						,html:"<select class='customize' id='workcenter_category' title='workcenter_category' style='width:150px;'><option value='A'>조립</option></select>"						
					},{
						title:"작업장코드"
						,id:"workct_code"
						,type:"input"
						,width:200
						,must:true
					},{
						title:"작업장명"
						,id:"workct_nm"
						,type:"input"
						,width:550
						,must:true
					}
				],[
					{
						title:"L/T (일)"
						,id:"lt_day"
						,type:"input"
						,width:150						
						,dataType:"decimal"
						,point:3
						,maxLength:4					
					},{
						title:"Worktime Factor(%)"
						,id:"work_time_factor_val"
						,type:"input"
						,width:150						
						,dataType:"decimal"
						,value:"0"
						,point:3    
						,maxLength:4
					}
				],[
					{
						title:"Remark"
						,id:"remark"
						,type:"textarea"
						,width:970
						,height:100
					}
				]]
			}
		]});
		base.make();
	},
	make:function(){
		$("#workcenter_category").val('A')		
	}
}
$(document).ready(base.init);