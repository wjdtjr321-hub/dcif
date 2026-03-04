var base = {
	seq: "",
	status: "I",
	statusOrg: "I",
	amrFlag:"",
	amrFlagOrg:"",
	printType: "H",
	init:function(){		
		var array = parent.base.grid.getCheckedRows();
		
		base.seq = array[0].seq
		$("#mtrl_cd").val(array[0].mtrl_cd);
		$("#plant_cd").val(array[0].plant_cd);
		$("#cmpnt_cd").val(array[0].cmpnt_cd);
		$("#effctv_sn").val(array[0].effctv_sn);
		
		base.status = array[0].status;
		base.statusOrg = array[0].status;
		
		base.amrFlag = array[0].amr_flag==""?"":"X";
		base.amrFlagOrg = array[0].amr_flag==""?"":"X";
		
		$("input:radio[name=status]:input[value='"+base.status+"']").attr("checked", true);
		
		$("#amrFlag").prop("checked", base.amrFlag=="X"?true:false);
		
		$("input:radio[name=printType]:input[value='"+base.printType+"']").attr("checked", true);
		
		base.set();
		
		base.onClickStatus();
		
		base.search();
	},
	set:function(){		
		createForm.list.create({
			name:"공정정보"
			,list:true
			,id:"so"
			,bodyHeight:150
			,target:"form1"
			,columns:[
				{header:'SO',name:'so_no',resizable: false, align:"left",type:"input",onChange:function(){base.onChangeSo(event)},focus:true}	
				,{header:'삭제',name:'manage',resizable: false,width:70,type:"customize",html:"<button name='btnRemove' class='btn middle color red' onclick='createForm.list.remove(this)'>삭제</button>"}			
			]
		});
		
		$("#btnAddSo").click(function(){
			createForm.list.addRow(null,"form1");
		});
		
		$("input:radio[name=status]").click(function(){
			base.onClickStatus();		
		}); 
		
		$("#amrFlag").click(function(){
			base.onClickAmrFlag();		
		});
		
		$("input:radio[name=printType]").click(function(){
			base.onClickPrintType();		
		});  
	},
	onClickStatus:function(){			   		
		   
		base.status = $("input[name=status]:checked").val();
			
		if(base.status!="O"){
			$("#gridArea input").prop("disabled", true);
			$("#btnAddSo").css("display","none");
			$("button[name=btnRemove]").css("display","none");			
		}else{
			$("#gridArea input").prop("disabled", false);
			$("#btnAddSo").css("display","block");
			$("button[name=btnRemove]").css("display","block");
		}   
		
		base.search();  
	},
	onClickAmrFlag:function(){			   		
		   
		base.amrFlag = $("#amrFlag:checked").val()?"X":"";
	},
	onClickPrintType:function(){			   		
		   
		base.printType = $("input[name=printType]:checked").val();
	},
	print:function(){		
		
		parent.popup.create({title:"tag 출력",width:600,height:500,type:"content",href:"/mes/front/master/composite/compositeMaterialEffective/barcode.html?printType="+base.printType+"&effctv_sn="+$("#effctv_sn").val()});
	},
	onChangeSo:function(e){
		createForm.list.addRow(null,"form1");
	},
	search:function(){
		var param = {
			mtrl_cd: $("#mtrl_cd").val()
			,plant_cd: $("#plant_cd").val()
			,cmpnt_cd: $("#cmpntCd").val()
			,effctv_sn: $("#effctv_sn").val()
		};
		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/compositeMaterialEffective/read/sono",
			data:param,
			success:function(json, status, res){
				try{
					$(".tui-grid-body-area tbody").html("");
					
					for(var i=0;i<$("tr.tui-grid-row").length;i++){
						$("tr.tui-grid-row").eq(i).remove();
					}
					
					for(var i=0;i<json.data.length;i++){
						json.data[i].manage = ""
						createForm.list.addRow(json.data[i],"form1");
						
						var tr = $("#form1").find(".tui-grid-rside-area tr.tui-grid-row").eq(i);   
						var td = tr.find("td[data-column-name=manage]");
						td.find("div").html("");
						
						td = tr.find("td[data-column-name=so_no]");
						td.find("div").html("<div class='textLayer'' style='text-align: left;'>"+json.data[i].so_no+"</div>");											
					}
					
					if(base.status=="O"){
						createForm.list.addRow(null,"form1");
					}
					//110Z2100-501/KAI_1223/8040S2000230/RF00066-111951					
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	save:function(){
		var array = [];		
		
		for(var i=0;i<$(".tui-grid-rside-area tr.tui-grid-row").length;i++){

			var index = $(".tui-grid-rside-area tr.tui-grid-row").eq(i).index();

			var so_no	= $("tr input[name=so_no]").eq(index).val();

			var data = {
				so_no:so_no				
			}
			
			if(so_no!="" && so_no!=undefined){
				array.push(data);
			}
		}
		
		if(base.status==base.statusOrg && base.amrFlag==base.amrFlagOrg && array.length==0){
			parent.$.alert("변경 내용이 업습니다.");
			return;
		}
		
		if($(workerId).val()==""){
			parent.$.alert("작업자 ID를 입력해 주세요.");
			return;
		}
		
		var param = {
			seq: base.seq
			,mtrl_cd: $("#mtrl_cd").val()
			,plant_cd: $("#plant_cd").val()
			,cmpnt_cd: $("#cmpnt_cd").val()
			,effctv_sn: $("#effctv_sn").val()
			,status: base.status
			,amr_flag: base.amrFlag
			,worker_id: $("#workerId").val()
			,array:JSON.stringify(array)
		};
		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/compositeMaterialEffective/change",
			data:param,
			success:function(json, status, res){
				try{
					if(json.error) {
					 	parent.$.alert(json.error);
					}else {
				 		parent.$.info("처리 되었습니다.");
				 		parent.base.load();
						parent.popup.close();
					}
				}catch(e){
					console.log(e);
				}finally{
				 	
				}
			},
			error:function(e){
				console.log(e);
			} 
		});
	}
}
$(document).ready(base.init);