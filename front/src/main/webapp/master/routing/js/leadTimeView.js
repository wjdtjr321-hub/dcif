var base = {
	gop:null,
	workcenter:null,
	init:function(){

		$.loading.make({ment:"데이터를 불러오는 중입니다."});

		createForm.option = {makeType:"view"};

		$("#material").val(parent.$("#material").val());

		base.gop = parent.$("tr input[name=gop]").eq(parent.base.targetTr.index()).val();

		$("#gop").val(base.gop);

		base.workcenter = (parent.$("tr input[id=workcenter]").eq(parent.base.targetTr.index()).length > 0)?parent.$("tr input[id=workcenter]").eq(parent.base.targetTr.index()).val():parent.$("tr input[name=workcenter]").eq(parent.base.targetTr.index()).val();

		$("#workcenter").val(base.workcenter);

		if(parent.base.leadTimeData[base.gop+"|"+base.workcenter]) {
			var data = parent.base.leadTimeData[base.gop+"|"+base.workcenter];
			$("#setup").val(data["setup"]);
			$("#run").val(data["run"]);
			$("#remove").val(data["remove"]);
			$("#setup_min").val(data["setup_min"]);
            $("#run_min").val(data["run_min"]);
            $("#remove_min").val(data["remove_min"]);
            $("#setup_max").val(data["setup_max"]);
            $("#run_max").val(data["run_max"]);
            $("#remove_max").val(data["remove_max"]);
		}else {
			$("#setup").val("0");
			$("#run").val("0");
			$("#remove").val("0");
		}
		base.set();
	},
	set:function(){
		var listData = parent.base.leadTimeEquipmentData[base.gop+"|"+base.workcenter];
		createForm.list.create({
			name:"공정정보"
			,list:true
			,id:"routing"
			,listData:listData
			,bodyHeight:280
			,target:"form1"
			,columns:[
				{header:'장비',name:'equipment_name',resizable: false,type:"input",focus:true}
				,{header:'Setup(분)',name:'setup',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
				,{header:'Run(분)',name:'run',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
				,{header:'Remove(분)',name:'remove',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
				,{header:'Spindle 수',name:'spindle',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
				,{header:'최소 시간',name:'setup_min',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
                ,{header:'최대 시간',name:'setup_max',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
                ,{header:'최소 시간',name:'run_min',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
                ,{header:'최대 시간',name:'run_max',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
                ,{header:'최소 시간',name:'remove_min',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
                ,{header:'최대 시간',name:'remove_max',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
			]
			,header:{
                complexColumns:[
                    {
                        header:'Setup'
                        ,name:'setup_minmax'
                        ,childNames:['setup_min','setup_max']
                    },{
                        header:'Run'
                        ,name:'run_minmax'
                        ,childNames:['run_min','run_max']
                    },{
                        header:'Remove'
                        ,name:'remove_minmax'
                        ,childNames:['remove_min','remove_max']
                    }
                ]
            }
		});
		$.loading.del();
	}
}
$(document).ready(base.init);