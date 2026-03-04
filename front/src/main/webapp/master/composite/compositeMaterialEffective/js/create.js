var base = {
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1000
			,title:"복합재 시효 생성"
			,divisionType:null
			,service:"/mes/master/compositeMaterialEffective/create"
			,beforeHandler:function(form){
				if($(".tui-grid-rside-area tr.tui-grid-row").length==0){
					$.alert("시효정보가 등록되지 않았습니다.");
					return false;
				}
				form.set("listData",JSON.stringify(base.getAllData()));
				return true;
			}
			,afterHandler:function(json){
				setTimeout(function(){
					hash.set({"service":"master/composite/compositeMaterialEffective/list"});
				},500);
			},
			data:[{
				name:"기본정보"
				,data:
				[[
					{
						title:"Material"
						,id:"mtrl_cd"
						,type:"input"
						,width:300
						,maxLength:50
						,dataType:"all"
						,must:true
						,search:function(){base.findMaterial(base.selectMaterial)}
					},
					{
						title:"Plant"
						,id:"plant_cd"
						,type:"select"
						,width:180
						,data:common.getPlant
						,dataType:"all"
						,must:true
						,disable:true
					},
					{
						title:"Component"
						,id:"cmpnt_cd"
						,type:"input"
						,width:180
						,maxLength:50
						,dataType:"all"
						,must:true
						,search:function(){base.findComponent(base.selectComponent)}
					},
					{
						title:"규격"
						,id:"mtrl_spec"
						,type:"input"
						,width:180
						,maxLength:100
						,dataType:"all"
					}
					/*,
					{
						title:"S/N"
						,id:"effctv_sn"
						,type:"input"
						,width:180
						,maxLength:50
						,dataType:"all"
						,must:true
					},
					{
						title:"시효일"
						,id:"effctv_dt"
						,type:"date"
						,width:180
						,maxLength:50
						,dataType:"date"
						,must:true
					},
					{
						title:"HANDLING LIFE"
						,id:"hndlng_life_val"
						,type:"input"
						,width:120
						,maxLength:50
						,dataType:"int"
						,must:true
					},
					{
						title:"MECHANICAL LIFE"
						,id:"mchncl_life_val"
						,type:"input"
						,width:120
						,maxLength:50
						,dataType:"int"
						,must:true
					}*/
				]]
			},{
				name:"시효정보"
				,list:true
				,id:"effective"
				,bodyHeight:document.documentElement.offsetHeight-560
				,target:"form1"
				,columns:[
					{header:'<input type=\'checkbox\' onclick=\'createForm.checkAll()\'>',name:'_checked', width:30,resizable: false}
					,{header:'S/N',name:'effctv_sn',resizable: false,type:"input",must:true}
					// ,{header:'시효일',id:'effctv_dt',name:'effctv_dt',resizable: false, width:130,type:"customize",must:true,html:"<input type='text' name='effctv_dt' autocomplete='off' style='text-align:center;' placeholder='YYYY-MM-DD' onKeyup='base.inputDate(this);'>"}
					,{header:'시효일',name:'effctv_dt',resizable: false, width:150,type:"date",dataType:"date",format:"yy-mm-dd",must:true}
					,{header:'HANDLING LIFE',name:'hndlng_life_val',resizable: false, width:130,type:"input",must:true,dataType:"int"}
					,{header:'MECHANICAL LIFE',name:'mchncl_life_val',resizable: false,width:130,type:"input",must:true,dataType:"int"}
					,{header:'Batch No',name:'bat_no',resizable: false,width:130,type:"input"}
					,{header:'AMR',name:'amr_flag',resizable: false,width:80,switchWidth:60,type:"input",switch:true,value:'X'}
					,{header:'삭제',name:'manage',resizable: false,width:70,type:"customize",html:"<button class='btn middle color red' onclick='createForm.list.remove(this)'>삭제</button>"}
				]
			}
		]});
		base.make();
	},
	make:function(){
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("시효정보 추가");
		add.click(function(){
			createForm.list.addRow(null,"form1");
		});
	},
	inputDate:function(obj) {
        if(event.keyCode != 8) {
            if(obj.value.replace(/[0-9 \-]/g, "").length == 0) {
                let number = obj.value.replace(/[^0-9]/g,"");

                let ymd = "";
                if(number.length < 4) {
                    return number;
                } else if(number.length < 6){
                    ymd += number.substr(0, 4);
                    ymd += "-";
                    ymd += number.substr(4);
                } else {
                    ymd += number.substr(0, 4);
                    ymd += "-";
                    ymd += number.substr(4, 2);
                    ymd += "-";
                    ymd += number.substr(6);
                }
                if(ymd.length > 10) {
					// $.alert("숫자 이외의 값은 입력하실 수 없습니다.");
					obj.value = ymd.substring(0,10);
					return false;
                }
                obj.value = ymd;
            } else {
                $.alert("숫자 이외의 값은 입력하실 수 없습니다.");
                obj.value = obj.value.replace(/[^0-9 ^\-]/g,"");
                return false;
            }
        } else {
            return false;
        }
    },
    activeAmr:function(obj){
		if($(obj).prop("checked")){
			$(obj).val("X");
		}else{
			$(obj).val("");
		}
	},
	findMaterial:function(handler){
		popup.create({title:"자재마스터 검색",width:800,height:700,type:"content",href:"/mes/front/master/common/findMaterial.html",handler:handler});
	},
	selectMaterial:function(data) {
		$("#mtrl_cd").val(data.material);
		$("#plant_cd").val(data.plant);
	},
	findComponent:function(handler){
		popup.create({title:"자재마스터 검색",width:800,height:700,type:"content",href:"/mes/front/master/common/findMaterial.html",handler:handler});
	},
	selectComponent:function(data) {
		$("#cmpnt_cd").val(data.material);
	},
	getAllData:function(){
		let listData = {};
		for(let i=0;i<$(".listForm").length;i++){
			let listId = $(".listForm").eq(i).attr("listId");
			let tableObj = $(".listForm").eq(i);
			listData[listId] = [];
			for(let j=0;j<tableObj.find(".tui-grid-rside-area tr.tui-grid-row").length;j++){
				let target = tableObj.find(".tui-grid-rside-area tr.tui-grid-row").eq(j);
				for(let k=0;k<target.length;k++){
					let tr = target.eq(k);
					let list = tr.find("td[data-column-name!=_checked][data-column-name!=manage]");
					let param = {};
					for(let n=0;n<list.length;n++){
						let td = $(list.eq(n)[0]);
						//console.log(td.attr("data-column-name"));
						if(td.find("input").attr("type")=="checkbox"){
							if(td.find("input").prop("checked")){
								td.find("input").val("X");
							}else{
								td.find("input").val("");
							}
						}
						param[td.attr("data-column-name")] = td.find("input").val();
					}
					listData[listId].push(param);
				}
			}
		}
		return listData;
	}
}
$(document).ready(base.init);