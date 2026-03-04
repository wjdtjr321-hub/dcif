var base = {
	gop:null,
	workcenter:null,
	init:function(){

		$.loading.make({ment:"데이터를 불러오는 중입니다."});

		$("#material").val(parent.$("#material").val());

		base.gop = parent.$("tr input[name=gop]").eq(parent.base.targetTr.index()).val();

		$("#gop").val(base.gop);

		base.workcenter = parent.$("tr input[id=workcenter]").eq(parent.base.targetTr.index()).val();

		$("#workcenter").val(base.workcenter);

		if(parent.base.leadTimeData[base.gop+"|"+base.workcenter]) {
			var data = parent.base.leadTimeData[base.gop+"|"+base.workcenter];
			$("#setup").val(data["setup"]);
			$("#run").val(data["run"]);
			$("#remove").val(data["remove"]);
			//min, max가 필수값이 될 경우 blur로 변경
			$("#setup_min").val(data["setup_min"]).change(base.blurById);
            $("#run_min").val(data["run_min"]).change(base.blurById);
            $("#remove_min").val(data["remove_min"]).change(base.blurById);
            $("#setup_max").val(data["setup_max"]).change(base.blurById);
            $("#run_max").val(data["run_max"]).change(base.blurById);
            $("#remove_max").val(data["remove_max"]).change(base.blurById);
		}else {
			$("#setup").val("0");
			$("#run").val("0");
			$("#remove").val("0");
		}

		base.onlyNum();
		base.set();

	},
	onlyNum:function() {
		$("input[num=true]").each(function(){
			$(this).on("input",function(){
				$(this).val($(this).val().replace(/[^0-9]/g,''));
			});
		});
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
				{header:'장비',name:'equipment_seq',resizable: false,type:"select",data:base.getEquipment,dataParam:{"workcenter":base.workcenter,"wc_spindle":true},focus:true,onChange:function(){$(this).closest("tr").find("input[name=spindle]").val($(this).find("option:selected").attr('wc_spindle'));base.disable(this);}}
				,{header:'Setup(분)',name:'setup',resizable: false,width:90,maxLength:6,type:"input",dataType:"decimal",point:3}
				,{header:'Run(분)',name:'run',resizable: false,width:90,maxLength:6,type:"input",dataType:"decimal",point:3}
				,{header:'Remove(분)',name:'remove',resizable: false,width:90,maxLength:6,type:"input",dataType:"decimal",point:3}
				,{header:'Spindle 수',name:'spindle',resizable: false,width:90,maxLength:4,type:"input",dataType:"int"}
				,{header:'최소 시간',name:'setup_min',resizable: false,width:90,maxLength:4,type:"input",dataType:"int",onChange:function(){base.blurByName(this);}}
                ,{header:'최대 시간',name:'setup_max',resizable: false,width:90,maxLength:4,type:"input",dataType:"int",onChange:function(){base.blurByName(this);}}
                ,{header:'최소 시간',name:'run_min',resizable: false,width:90,maxLength:4,type:"input",dataType:"int",onChange:function(){base.blurByName(this);}}
                ,{header:'최대 시간',name:'run_max',resizable: false,width:90,maxLength:4,type:"input",dataType:"int",onChange:function(){base.blurByName(this);}}
                ,{header:'최소 시간',name:'remove_min',resizable: false,width:90,maxLength:4,type:"input",dataType:"int",onChange:function(){base.blurByName(this);}}
                ,{header:'최대 시간',name:'remove_max',resizable: false,width:90,maxLength:4,type:"input",dataType:"int",onChange:function(){base.blurByName(this);}}
				,{header:'삭제',name:'manage',resizable: false,width:70,type:"customize",html:"<button class='btn middle color red' onclick='createForm.list.remove(this)'>삭제</button>"}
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
		base.make();
		$.loading.del();
	},
	getEquipment:function(obj,dataParam,handler){
		var param = common.makeParam(dataParam);
		$.ajax({
			type:"POST",
			dataType:"json",
			url:"/mes/master/equipment/read",
			data:param,
			success:function(json, status, res){
				try{
					$(obj).html("<option value=''></option>");
					for(var i=0;i<json.data.length;i++){
						var data = json.data[i];
						var selected = "";
						$(obj).append("<option value='"+data.seq+"' "+selected+" spindle='"+data.spindle+"' wc_spindle='"+data.wc_equipment_spindle+"' ccr_flag='"+data.ccr_flag+"'>"+(data.equipment_name?data.equipment_name:"")+"</option>");
					}
					if(param.value){
                        $(obj).val(param.value);
					}
					if(handler){
						handler.call(this);
					}
				}catch(e){
					console.log(e);
				}finally{
                    base.disable(obj);
				}
			},
			error:function(e){
				console.log(e);
			}
		});
	},

	make:function(){
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("장비추가");
		add.click(function(){
			createForm.list.addRow(null,"form1");
		});
	},
	blurByName:function(obj){
        var minmax = $(obj).attr("name").slice(-3);
        var status = $(obj).attr("name").slice(0,-4);
        if(minmax == 'max') {
            if(parseInt($(obj).closest("tr").find("input[name="+status+"_min]").val())>parseInt($(obj).val())){
                $(obj).val('');
                $(obj).focus();
                $.alert("max 값이 너무 작습니다. 값을 다시 입력해주세요.");
            }
        }else if(parseInt($(obj).closest("tr").find("input[name="+status+"_max]").val())>0){
            console.log()
            if(parseInt($(obj).closest("tr").find("input[name="+status+"_max]").val())<parseInt($(obj).val())){
                $(obj).val('');
                $(obj).focus();
                $.alert("min 값이 너무 큽니다. 값을 다시 입력해주세요.");
            }
        }
    },
    blurById:function(obj){
        var minmax = $(obj.target).attr("id").slice(-3);
        var status = $(obj.target).attr("id").slice(0,-4);
        if(minmax == 'max') {
            console.log($(obj.target).val());
            console.log($("#"+status+"_min").val());
            if(parseInt($("#"+status+"_min").val())>parseInt($(obj.target).val())){
                $(obj.target).val('');
                $(obj.target).focus();
                $.alert("max 값이 너무 작습니다. 값을 다시 입력해주세요.");
            }
        }else if(parseInt($("#"+status+"_max").val())>0){
            console.log("min입니다.")
            console.log($(obj.target).val());
            console.log($("#"+status+"_max").val());
            if(parseInt($("#"+status+"_max").val())<parseInt($(obj.target).val())){
                $(obj.target).val('');
                $(obj.target).focus();
                $.alert("min 값이 너무 큽니다. 값을 다시 입력해주세요.");
            }
        }
    },
	disable:function(obj){
        let element = $(obj).find("option:selected");
        let flag = $(obj).find("option:selected").attr('ccr_flag');
        if(flag != 'X'){
            $(element).closest("tr").find("input[name=setup_min]").attr("disabled","true");
            $(element).closest("tr").find("input[name=setup_max]").attr("disabled","true");
            $(element).closest("tr").find("input[name=run_min]").attr("disabled","true");
            $(element).closest("tr").find("input[name=run_max]").attr("disabled","true");
            $(element).closest("tr").find("input[name=remove_min]").attr("disabled","true");
            $(element).closest("tr").find("input[name=remove_max]").attr("disabled","true");
        }else {
            $(element).closest("tr").find("input[name=setup_min]").removeAttr("disabled");
            $(element).closest("tr").find("input[name=setup_max]").removeAttr("disabled");
            $(element).closest("tr").find("input[name=run_min]").removeAttr("disabled");
            $(element).closest("tr").find("input[name=run_max]").removeAttr("disabled");
            $(element).closest("tr").find("input[name=remove_min]").removeAttr("disabled");
            $(element).closest("tr").find("input[name=remove_max]").removeAttr("disabled");
        }
    },
	save:function(){
		var spaceCheck = false;
		$("tr select[name=equipment_seq]").each(function() {
			if($(this).val()=="") {
				spaceCheck = true;
				return false;
			}
		});

		if(spaceCheck == true) {
			$.alert("장비를 선택해 주세요.");
			return false;
		}

		var valueCheck = false;
		var valueCheck2 = false;
		$("tr input").each(function() {
            if($(this).attr("name") == "setup" || $(this).attr("name") == "run" || $(this).attr("name") == "remove" || $(this).attr("name") == "spindle"){
                if($(this).val()==""){
                    valueCheck = true;
                    return false;
                }

				if($(this).attr("name") == "spindle" && $(this).val() == "0") {
					valueCheck2 = true;
					return false;
				}
            }
		});

		if(valueCheck == true) {
			$.alert("추가한 장비의 Setup/Run/Remove/Spindle 수 <br>항목을 입력해 주세요.");
			return false;
		}

		if(valueCheck2 == true) {
			$.alert("0보다 큰 Spindle 수 <br>항목을 입력해 주세요.");
			return false;
		}

		if(base.equipmentCheck() == false) {
			$.alert("동일한 장비가 등록되어 있습니다. 수정해 주세요.");
			return false;
		}

		delete parent.base.leadTimeData[base.gop+"|"+base.workcenter];

		parent.base.leadTimeData[base.gop+"|"+base.workcenter] = {
			material:$("#material").val()
			,gop:$("#gop").val()
			,workcenter:$("#workcenter").val()
			,setup:$("#setup").val()
			,run:$("#run").val()
			,remove:$("#remove").val()
			,setup_min:$("#setup_min").val()
			,setup_max:$("#setup_max").val()
			,run_min:$("#run_min").val()
			,run_max:$("#run_max").val()
			,remove_min:$("#remove_min").val()
			,remove_max:$("#remove_max").val()
		}

		delete parent.base.leadTimeEquipmentData[base.gop+"|"+base.workcenter];

		parent.base.leadTimeEquipmentData[base.gop+"|"+base.workcenter] = [];

		for(var i=0;i<$(".tui-grid-rside-area tr.tui-grid-row").length;i++){

			var index = $(".tui-grid-rside-area tr.tui-grid-row").eq(i).index();

			var equipment_seq	= $("tr select[name=equipment_seq]").eq(index).val();
			var setup			= $("tr input[name=setup]").eq(index).val();
			var run				= $("tr input[name=run]").eq(index).val();
			var remove			= $("tr input[name=remove]").eq(index).val();
			var spindle			= $("tr input[name=spindle]").eq(index).val();
			var setup_min       = $("tr input[name=setup_min]").eq(index).val();
			var setup_max       = $("tr input[name=setup_max]").eq(index).val();
			var run_min         = $("tr input[name=run_min]").eq(index).val();
			var run_max         = $("tr input[name=run_max]").eq(index).val();
			var remove_min      = $("tr input[name=remove_min]").eq(index).val();
			var remove_max      = $("tr input[name=remove_max]").eq(index).val();
			var data = {
				equipment_seq:equipment_seq
				,setup:setup
				,run:run
				,remove:remove
				,spindle:spindle
				,setup_max:setup_max
				,setup_min:setup_min
				,run_max:run_max
				,run_min:run_min
				,remove_max:remove_max
				,remove_min:remove_min
			}
			parent.base.leadTimeEquipmentData[base.gop+"|"+base.workcenter].push(data);
		}

		parent.popup.close();
	},
	equipmentCheck:function(){
		var check = true;
		var array = new Array();
		for(var i=0;i<$("select[name=equipment_seq]").length;i++ ) {
			array.push($("select[name=equipment_seq]").eq(i).val());
		}
		const set = new Set(array);
		if(set.size != array.length) {
			check = false;
		}
		return check;
	}
}
$(document).ready(base.init);