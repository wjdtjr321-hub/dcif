var base = {
	init:function(){
		base.load();
		
		setTimeout(function(){
			base.appendDelete();
		},100);
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
		};
		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/comp/read",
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
		var formTitle = "업체정보 수정(시험버전)";
		var formButton = "수정하기";
		var formReadonly = true;
		createForm.set({
			width:1000
			,title:formTitle
			,createBtnName:formButton
			,divisionType:null
			,service:"/mes/master/comp/update"
			,formData:formData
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
						title:"업체ID"
						,id:"comp_cd"
						,type:"input"
						,width:180
						,must:true
						,maxLength:10
						,notKor:true   
					},
					{
						title:"업체명"
						,id:"comp_nm"
						,type:"input"
						,width:280
						,maxLength:50
						,must:true
					}
				],[						
					{
						title:"담당자"
						,id:"name"
						,type:"input"
						,width:240
						,maxLength:200
						,must:true
					},
					{
						title:"직급"
						,id:"positn_nm"
						,type:"input"
						,width:250
						,maxLength:50
						,must:true
					},
					{
						title:"부서명"
						,id:"depart_nm"
						,type:"input"
						,width:240
						,maxLength:200
						,must:true
					}
				],[
					{
						title:"연락처"
						,id:"tel"
						,type:"input"
						,width:200
						,maxLength:20
						,must:true
					},
					{
						title:"Email"
						,id:"email"
						,type:"input"
						,width:200
						,maxLength:100
						,must:true
					}
				]]
			}
		]});
	},
	appendDelete:function(){
		var delBtn = $("<button/>").addClass("btn xlarge color red delete").html("삭제").attr({id:"deleteButton"});
		$('.btn-group').append(delBtn);
		console.log(delBtn);
		delBtn.click(function(){
			base.delete();
		});
		
		return;		
	},
	delete:function(){
		if(confirm("현 업체정보를 삭제하시겠습니까?") == true){
			if(list.length > 0) {			  			 	
				for(var i=0;i<list.length;i++) {  
					console.log(list[i].seq);
				}
			}									  
		}
	}	
}
$(document).ready(base.init);