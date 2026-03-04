var base = {
	cpny:sessionStorage.company,//업체코드 - 동화:L33130,대성:L50520,낙우:L17230,에이티:L01495
	init:function(){
		console.log("JS start." );
		$.loading.make({ment:"데이터를 불러오는 중입니다."});//로딩바 생성
		
		//부모창 메뉴
		var menu = urlParam.get("menu");
		
		//납품처리 목록 폼 생성
		var columns = [
				 {header:'ID',name:'id', width:90,resizable: false,type:"text",textAlign:"center"}
				,{header:'이름',name:'name', width:100,resizable: false,type:"text",textAlign:"center"}
				,{header:'부서 코드',name:'depart_cd', width:100,resizable: false,type:"text",textAlign:"center"}
				,{header:'부서명',name:'department', width:150,resizable: false,type:"text",textAlign:"center"}
				,{header:'직급',name:'position', width:100,resizable: false,type:"text",textAlign:"center"}
				,{header:'연락처',name:'tel', width:100,resizable: false,type:"text",textAlign:"center"}
				,{header:'핸드폰',name:'mobile', width:100,resizable: false,type:"text",textAlign:"center"}
				,{header:'E-MAILE',name:'email',resizable: false,type:"text",textAlign:"center"}
				,{header:'입사일',name:'hire_dt', width:90,resizable: false,type:"text",textAlign:"center"}
				,{header:'상태',name:'status_name', width:90,resizable: false,type:"text",textAlign:"center"}
				,{header:'user_seq',name:'seq', width:0,resizable: false,type:"input",textAlign:"center",hidden:true}
			];
		createForm.list.create({
			name:"사용자 목록"
			,list:true
			,id:"listInput"
			,listData:[]
			,bodyHeight:300
			,target:"form1"
			,columns:columns
		});
		
		//목록 데이터 생성
		var checkList = parent.base.grid.getCheckedRows();//부모창에서 체크 선택한 Order 정보 
		base.addList(checkList);
		common.getDepartNm($("#department"))

		$.loading.del();//로딩바 제거
	},
	/* 목록 추가 */
	addList:function(checkList){
		createForm.list.reset("form1");//초기화
		 
		window.setTimeout(function(){//타임아웃
			checkList.forEach(function(item,index){
				item.name = $(item.name).text();
				createForm.list.addRow(item,"form1");
			});
		},1);
	},
	/* 저장 */
	save:function(){
		//$.loading.make({ment:"데이터를 불러오는 중입니다."});//로딩바 생성
		//데이터 검증
		var checkList = parent.base.grid.getCheckedRows();//부모창에서 체크 선택한 Order 정보 
		if(checkList.length==0){
			parent.$.alert("선택 목록이 존재하지 않습니다.");
			return;
		} 
		if(!$("#department").val()){
			parent.$.alert("부서를 선택하여주세요.");
			return;
		} 
		var idArray = checkList.map(function(item) {
		  return item.id;
		});
		//파라미터세팅
		var param = {
			 idArray   : JSON.stringify(idArray) ,
			 department :$("#department").val(),
			 depart_cd : $("#department option:selected").attr("name")
		}
		//호출
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/user/changeDepart",
			data:param,
			success:function(json, status, res){
				if(json.error){
					alert(json.error);
					return;
				}
				try{
					parent.$.info("정상적으로 처리 되었습니다.");
					parent.base.load();
					parent.popup.close();
					
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
				alert("서비스 오류 입니다.");
			}
		});
	},
	/* 목록 제거 */
	remove:function(btnObj){
		//부모창 체크 해제
		var orderSeq = $(btnObj).closest(".tui-grid-row").find("[name=order_seq]").val();
		parent.base.workList.forEach(function(item,index){
			if(item.order_seq == orderSeq){
				parent.base.grid.store.data.rawData[index]._attributes.checked = false;
			}
		});
		//제거
		createForm.list.remove(btnObj);
	},
	/* 라디오 선택 변경이벤트 */
	changeColSelect:function(obj){
		//초기화
		$("[id*=_div]").hide();
		//SHOW
		var trgtId = $(obj).val() + "_div";
		$("#"+trgtId).show();
	},
}
$(document).ready(window.setTimeout(base.init,1));