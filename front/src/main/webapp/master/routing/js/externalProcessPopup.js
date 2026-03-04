var base = {
	init:function(){
		base.set();
	},
	set:function(){
		$.loading.make({ment:"데이터를 불러오는 중입니다."});

		var listData = {};
		var data = {
			name:"외주 GOP"
			,list:true
			,id:"external_comp_gop"
			,listData:listData
			,bodyHeight:280
			,target:"form1"
			,columns:[
				{header:'GOP',name:'gop',resizable: false,width:90,maxLength:10,type:"input",point:3,disable:true}
				,{header:'외주업체',id:'external_comp_cd',name:'external_comp_cd',resizable: false,type:"datalist",data:common.getWorkCenterExternal/*,disable:true*/}
				,{header:'단가',name:'price',resizable: false,width:90,maxLength:10,type:"input",dataType:"decimal",point:3/*,disable:true*/}
				,{header:'삭제',name:'manage',resizable: false,width:70,type:"customize",html:"<button class='btn middle color red' onclick='base.remove_confirm(this)'>삭제</button>"}
			]
		};

		createForm.list.create(data);		
		base.make();

		$.loading.del();
	},	
	make:function(){
		const data = {};
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("외주 GOP 추가");
		add.click(function(){
			const x = createForm.list.addRow(null,"form1");
			x[1].find("input[name='gop']").attr("disabled", false)
			// x[1].find("input[id='external_comp_cd']").attr("disabled", false)
			// x[1].find("input[name='price']").attr("disabled", false)
		});

		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/externalCompGop/read",
			data:data,
			success:function(json, status, res){
				try{
					if(json.error) {
						$.error(json.error);
					}else {
						if(json.data) {
							for (const row of json.data) {
								createForm.list.addRow(row,"form1");
							}
						}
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
	save:function(){
		const rowCount = $("input[name='gop']").length;
		const param = {
			array: []
		};
		for (let i = 0; i < rowCount; i++) {
			const data = {
				gop: $("input[name='gop']").eq(i).val()
				,external_comp_cd: $("input#external_comp_cd").eq(i).val()
				,price: $("input[name='price']").eq(i).val()
			}

			if (data.gop === undefined || data.gop === null || data.gop === "") {
				$.alert("gop를 입력하세요");
				return false;
			}
			if (data.external_comp_cd === undefined || data.external_comp_cd === null || data.external_comp_cd === "") {
				$.alert("외주업체를 선택하세요");
				return false;
			}
			if (data.price != undefined && common.validateNumeric(data.price) == false) {
				$.alert("단가는 전체 자릿수 13 이하, 소수점 이하 자릿수 3 이하여야 합니다.");
				return false;
			}

			ck = true
			const option_list = $("datalist#external_comp_cd_list").eq(0).find("option");
			for (let i = 0; i < option_list.length; i++) {
				if (data.external_comp_cd == option_list.eq(i).val()) {
					ck = false;
				}
			}
			if (ck) {
				$.alert("유효하지 않은 업체 코드입니다.");
				return false;
			}

			param.array.push(data);
		}

		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/externalCompGop/create",
			data:{
				array: JSON.stringify(param.array)
			},
			success:function(json, status, res){
				try{
					if(json.error) {
						parent.$.error(json.error);
					}else {
						if(json.data) {
							parent.$.info(json.data);
						}
						parent.$("tr input[name=gop]").each(function() {
							parent.base.checkExternalGop(this);
						});
					}
				}catch(e){
					console.log(e);
				}
				parent.popup.close();
			},
			error:function(e){
				console.log(e);
				parent.popup.close();
			}   
		});
	},
	remove_confirm:function(obj){
		parent.popup.create({
			title:"외주 GOP 삭제"
			,width:350
			,height:170
			,type:"confirm"
			,message:"외주 GOP(" + $(obj).closest("tr").find("input[name='gop']").val() + ")를 삭제하시겠습니까?"
			,button:[{
				title:"<strong>네</strong> (삭제)"
					,keyCode:13
					,handler:function(){
						base.remove(obj);
						parent.popup.close();
					}
					,cssClass:"btn color red middle"
				},{
					title:"<strong>아니오</strong> (취소)"
					,keyCode:27
					,handler:function(){
						parent.popup.close();
					}
					,cssClass:"btn middle"
				}						
			]
		});
	},
	remove:function(obj) {
		const param = {
			gop: $(obj).closest("tr").find("input[name='gop']").val()
			,external_comp_cd: $(obj).closest("tr").find("input#external_comp_cd").val()
			,price: $(obj).closest("tr").find("input[name='price']").val()
		};

		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/externalCompGop/delete",
			data:param,
			success:function(json, status, res){
				try{
					console.log(json);
					if(json.error) {
						parent.$.error(json.error);
					}else {
						createForm.list.remove(obj);
						parent.$.info(json.data);
					}
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	}
}
$(document).ready(base.init);