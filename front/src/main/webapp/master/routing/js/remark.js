var base = {
	gop:null,
	workcenter:null,
	init:function(){		
		$.loading.make({ment:"데이터를 불러오는 중입니다."});
		base.set();
		base.load();
	},
	set:function(){
		$("#material").val(parent.$("#material").val());
		$("#plant").val(parent.$("#plant").val());
	},
	load:function(){
		var param = {
			seq:parent.hash.get("seq")
			,material:$("#material").val()
			,plant:$("#plant").val()
			,remark:true
			,sort:"create_date"
			,sortType:"ASC"
		};
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/routing/read",
			data:param,
			success:function(json, status, res){
				try{
					createForm.list.create({
						name:"Remark"
						,list:true
						,effect:false
						,autoScroll:false
						,id:"remark"
						,bodyHeight:460
						,listData:json.remark
						,target:"form1"
						,columns:[
							{header:'Remark',name:'remark',resizable:false,type:"text"}
							,{header:'생성자',name:'creator_name',resizable: false,width:120,type:"text"}
							,{header:'생성일',name:'create_date',resizable: false,width:150,type:"text"}
						]
					});
					setTimeout(function(){
						base.make();
						$.loading.del();
					},100);
				}catch(e){
					console.log(e);
				}
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	make:function(){
	},
	view:function(obj){
		parent.hash.add({"seq":$(obj).closest(".tui-grid-cell").attr("seq")});
		parent.popup.close();
	},
}
$(document).ready(base.init);