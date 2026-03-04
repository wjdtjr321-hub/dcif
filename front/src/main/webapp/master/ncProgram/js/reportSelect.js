var base = {
	init:function(){		
		base.set();			
	},
	set:function(){	
		createForm.list.create({
			name:"의뢰내용 및 형상정보"
			,list:true
			,id:"x"
			,target:"form1"
			,columns:[
				{header:"의뢰내용",name:"request_note",resizable: false, type:"input",align:"center"}
				,{header:"형상정보",name:"configuration_info",resizable: false, type:"input",align:"center"}
			]
		});
		
		createForm.list.create({
			name:"공정 정보"
			,list:true
			,id:"y"
			,bodyHeight:200
			,target:"form2"
			,columns:[
				{header:"공정번호",name:"gop",resizable: false, type:"input",align:"center"}
				,{header:"프로그램 NO. (프로그램 명)",name:"nc_program_name",resizable: false, type:"input",align:"center"}
				,{header:"개정상태(Rev .)",name:"revision",resizable: false, type:"input",align:"center"}
			]
		});	

		setTimeout(base.load, 200);
//		base.load();
	},
	load:function(){
		base.makeData();
	},
	makeData:function(){
		const form1_data = {request_note: "", configuration_info: ""};
		const form2_data = {gop: "", nc_program_name: "", revision: ""};
		createForm.list.addRow(form1_data,"form1");
		for (let i = 0; i < 4; i++) {
			createForm.list.addRow(form2_data,"form2");
		}
	},
	report:function(obj) {			
		var target = $("#form1 .tui-grid-rside-area tr.tui-grid-row");
		var target2 = $("#form2 .tui-grid-rside-area tr.tui-grid-row");
		var data = {};
		
		var tr = target.eq(0);
		console.log(tr);
		var request_note = tr.find("td[data-column-name=request_note] input").val();
		var configuration_info = tr.find("td[data-column-name=configuration_info] input").val();
		data["request_note"] = request_note;
		data["configuration_info"] = configuration_info;
		
		var gop_list = [];
		for(var i=0;i<target2.length;i++){
			var tr = target2.eq(i);
			var gop = tr.find("td[data-column-name=gop] input").val();
			var nc_program_name = tr.find("td[data-column-name=nc_program_name] input").val();
			var revision = tr.find("td[data-column-name=revision] input").val();
			gop_list.push({gop: gop, nc_program_name: nc_program_name, revision: revision});
		}
		data["gop_list"] = gop_list;
		
		parent.base.report(data);
		parent.popup.close();
	}
}
$(document).ready(base.init);