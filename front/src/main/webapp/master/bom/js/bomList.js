var base = {
	pageSize:(hash.get("page_size"))?hash.get("page_size"):25,
	sort:(hash.get("sort"))?hash.get("sort"):"material",
	sortType:(hash.get("sortType"))?hash.get("sortType"):"ASC",
	page:(hash.get("page"))?hash.get("page"):1,
	init:function(){
		common.getPlant($("#plant"));
		
		base.set();
	},
	set:function(){
		createForm.list.create({
			name:"BOM 목록"
			,list:true
			,id:"bom"
			,bodyHeight:360
			,autoScroll:false
			,target:"form1"
			,columns:[
				{header:'Material',name:'material',resizable: false, align:"center",type:"text"}
				,{header:'Plant',name:'plant',resizable: false,align:"center",type:"text",width:120}
				,{header:'하위자재 수',name:'component_count',resizable: false,align:"center",type:"text",width:120}
				,{header:'선택',name:'select',resizable: false,width:70}

			]
		});
	},
	load:function(){
		var param = {
			sort:base.sort
			,sortType:base.sortType
			,active_flag:"X"
			,standard_flag:"N"
			,material:$("#material").val()
			,plant:$("#plant").val()
		};
		param = Object.assign(param,hash.array());
	    base.grid["bom"].dispatch('setLoadingState', 'LOADING');
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/bom/read",
			data:param,
			success:function(json, status, res){
				try{
					base.grid["bom"].resetData(base.makeData(json.data));
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	makeData:function(json){
		var result = [];
		var data = null;
		
		for(var i=0;i<json.length;i++){
			data = json[i];
			result[i] = data;
			
			result[i].select = "<button class='btn middle color green' onclick=\"parent.base.getBom('" + data.seq + "'); parent.popup.close();\">선택</button>";
		}
		return result;
	},
}
$(document).ready(base.init);