var base = {
	upChk:false,
	nextRevision:'',
	init:function(){
		base.load();
	},
	load:function(){
		var param = {
			seq:hash.get("seq")
		};
		if(sessionStorage.getItem("company") == "LZ0006"){
			param["next_revision"] = "true";
		}
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/standardText/read",
			data:param,
			success:function(json, status, res){
				try{
					base.set(json);
					$("#form0").append("<input type='hidden' value='N' id='rountingYn'><input type='hidden' value='N' id='orderYn'>");
					//낙원 자동으로 변경할 Revision 기본 세팅
					if(sessionStorage.getItem("company") == "LZ0006"){
						base.nextRevision = (json.data[0].next_revision);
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
	set:function(data){
		var formData = data.data;
		createForm.set({
			width:1000
			,title:"Standard Text 수정"
			,createBtnName:"수정하기"
			,divisionType:null
			,defaultValue:{
				seq:hash.get("seq")
			}
			,service:"/mes/master/standardText/update"
			,formData:formData
			,beforeHandler:function(){
				if(base.upChk){	
					return true;			
				} else {
					if($("#changeRevision").prop("checked") == true){
						if($("#revision").val().trim() == $("#newRevision").val().trim()) {
							$.alert("변경 전 Revision과 다른 정보를 입력해 주세요.");
							$("#newRevision").focus();
							return false;                                 
						}
					}
					//Routing 및 작업지시 적용 팝업.
					popup.create({
						title:"Routing 및 작업지시 수정 적용"
						,width:420
						,height:200
						,type:"content"
						,href:"/mes/front/master/standardText/option.html"
					});
					return false;				
				}
			}
			,afterHandler:function(json){
				setTimeout(function(){
					if(json.seq) {
						hash.add({"seq":json.seq});
					}else {
						location.reload();
					}
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Standard Text Code"
						,id:"code"
						,type:"input"
						,width:150
						,maxLength:20
						,must:true
						,disable:true
					},{
						title:"Standard Text Title"
						,id:"title"
						,type:"input"
						,width:400
						,maxLength:400
						,must:true
					},{
						title:"검사코드"
						,id:"inspection_code"
						,type:"select"
						,width:100
						,data:common.getCommonCode
						,dataParam:{"type":"inspection_code","viewType":"value"}
					},{
						title:"Revision"
						,id:"revision"
						,type:"input"
						,width:100
						,value:"-"
						,must:true
						,disable:true
					},{
						title:"Rev 변경"
						,id:"changeRevision"
						,type:"input"
						,width:70
						,dataType:"all"
						,titleAlign:"center"
						,switch:true
						,onChange:function(obj){
							base.revisionChange();
							form.make.must($("#newRevision"),$(this).prop("checked"));
						}
					},{
						title:"변경할 Revision"
						,id:"newRevision"
						,type:"input"
						,width:100
						,dataType:"all"
						,maxLength:10
						,disable:true
						,upper:true
						,notKor:true   
					}
				],[
					{
						title:"Standard Text"
						,id:"standard_text"
						,type:"textarea"
						,width:970
						,height:600
						,must:true
					}
				]]
			}
		]});
	},
	revisionChange:function(){
		if(sessionStorage.getItem("company") == "LZ0006"){
			if($("#changeRevision").prop("checked") == true){
				$("#newRevision").val(base.nextRevision);
			}else{	
				$("#newRevision").val('');
			}
		}
		else{
			if($("#changeRevision").prop("checked") == true){
				$("#newRevision").prop("disabled",false);
			}else{
				$("#newRevision").prop("disabled",true);
				$("#newRevision").val("");						
			}
		}
	}   
}
$(document).ready(base.init);