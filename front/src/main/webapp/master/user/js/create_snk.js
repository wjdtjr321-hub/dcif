var base = {
	company: 'snk',
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"사용자 생성"
			,divisionType:null
			,service:"/mes/master/user/create/snk"
			,beforeHandler:function(){
				let regPass = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,20}$/;
				if($("#password").val() != $("#password_check").val()) {
					$.alert("입력한 비밀번호가 다릅니다.");
					return false;
				}else if(!regPass.test($("#password").val())){
					$.alert("영문, 숫자, 특수기호 조합으로 8-20자리 이상 입력해주세요.");
					return false;
				}
				return true;
			}
			,afterHandler:function(json){
				if (json.excelUpload) {
					setTimeout(function(){
						hash.set({"service":"master/user/list_snk"});
					},500);
				} else {
					popup.create({title:"작업자 및 자격 관리",width:500,height:300,type:"content",href:"/mes/front/master/user/createWorkerPopup_snk.html"});
				}
			}
			,excelUpload:true
			,data:[{
				name:"기본정보"
				,excelSheetHidden:[{
					title:"작업자 Category"
					,header:"작업자 Category"
					,id:"worker_category"
					,type:"select"
					,width:200
					,data:common.getCommonCode
					,dataParam:{"type":"worker_category"}
					,dataType:"all"
					,excelValidaton:"/mes/master/common/getCommonCode"
				},{
					title:"Shift"
					,header:"Shift"
					,id:"shift"
					,type:"select"
					,width:200
					,excelValidaton:"/mes/master/shift/read"
				},{
					title:"Remark"
					,header:"Remark"
					,id:"remark"
					,width:200
				}]
				,data:
				[[
					{
						title:"성명"
						,id:"name"
						,type:"input"
						,width:280
						,maxLength:50
						,must:true
					},
					{
						title:"이름(First Name)"
						,id:"first_nm"
						,type:"input"
						,width:280
						,maxLength:50
					},
					{
						title:"성(Last Name)"
						,id:"last_nm"
						,type:"input"
						,width:280
						,maxLength:50
					}
				],[
					{
						title:"ID"
						,id:"id"
						,type:"input"
						,width:180
						,must:true
						,maxLength:16
						,notKor:true   
					},
					{
						title:"비밀번호"
						,id:"password"
						,type:"input"
						,password:true
						,width:240
						,maxLength:200
						,must:true
					},
					{
						title:"비밀번호확인"
						,id:"password_check"
						,type:"input"
						,password:true
						,width:240
						,maxLength:200
						,must:true
					}
				],[						
					{
                        title:"부서코드"
                        ,id:"depart_cd"
                        ,type:"select"
                        ,data:common.getDepartCd
                        ,disable:true
                        ,width:150
                        ,maxLength:50
                        ,must:true
						,excelValidaton:"/mes/master/department/getDepartCd"
                    },
                    {
						title:"부서명"
						,id:"department"
						,type:"select"
						,data:common.getDepartNm
						,width:400
						,maxLength:50
						,must:true
						,excelHiddenHeader:true
					},
					{
						title:"직급"
						,id:"position"
						,type:"input"
						,width:400
						,maxLength:50
						,must:true
					}                      
				],[
					{
						title:"Tel"
						,id:"tel"
						,type:"input"
						,width:220
						,maxLength:50
						,must:true
					},
					{
						title:"Mobile"
						,id:"mobile"
						,type:"input"
						,width:220
						,maxLength:100
						,must:true
					},
					{
						title:"Email"
						,id:"email"
						,type:"input"
						,width:510
						,maxLength:100
						,must:true
					}                          
				],[
					{
						title:"입사일"
						,id:"hire_dt"
						,type:"date"
						,dataType:"date"
						,format:"yy/mm/dd"
					}
				]]
			}
		]});
	},
	getUserId: function() {
		return $("#id").val();
	},
	// 팝업에서 호출(기본 생성 시 user 목록으로 이동, 작업자까지 생성 시 작업자 목록으로 이동)
	pageMove: function(createWorker) {
		popup.close();
		if (createWorker) {
			$.info("작업자 생성이 완료되었습니다.");
			setTimeout(function(){
				hash.set({"service":"master/assemblyWorker/list"});
			},500);
		} else {
			setTimeout(function(){
				hash.set({"service":"master/user/list_snk"});
			},500);
		}
	}
}
$(document).ready(base.init);