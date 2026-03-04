var base = {
	change_no:null,
	rowkey:0,
	init:function(){
		base.set();
	},
	set:function(){
		createForm.set({
			width:1100
			,title:"BOM 신규생성"
			,divisionType:null
			,service:"/mes/master/bom/create"
			,excelUpload:true
			,defaultValue:{
				status:"C"
				,active_flag:"X"
			}
			,beforeHandler:function(form){
				if(base.change_no){
					form.append("change_no",base.change_no);
				}
				return true;
			}
			,afterMessageDisplay:false
			,afterHandler:function(json){
				if(json.tvEff && json.tvEff == "X"){
					popup.create({title:"호기 선택",width:700,height:650,type:"content",href:"/mes/front/master/changeNumber/select.html?material="+$("#material").val()+"&plant="+$("#plant").val()});
					return;
				}
				setTimeout(function(){					
					$.info("정상적으로 저장되었습니다.");
					hash.set({"service":"master/bom/list"});
				},500);
			},
			data:[{
				name:"BOM 기본정보"
				,excelDefaultValue:{
					status:"C"
					,materialTvEffCheck:true
					,active_flag:"X"
				}
				,excelSheetMapping:[{
					title:"bom_header_seq"
					,header:"bom_header_seq"
					,id:"bom"
					,dataType:"int"
					,width:200
					,must:true
				}]
				,excelSheetHidden:[{
					title:"Type version"
					,header:"Type version"
					,excelHeaderAppend:"(호기관리 대상인 자재인 경우 필수입력)"
					,id:"tv"
					,width:450
					,excelValidaton:"/mes/master/typeVersion/read"
				},{
					title:"Effectivity"
					,header:"Effectivity"
					,excelHeaderAppend:"(호기관리 대상인 자재인 경우 필수입력)"
					,dataType:"int"
					,id:"eff"
					,width:440
				},{
					title:"생성자ID"
					,header:"생성자ID"
					,id:"id"
					,width:200
					,must:true
					,excelValidaton:"/mes/master/user/read"
				}]
				,data:
				[[
					{
						title:"Material"
						,id:"material"
						,type:"input"
						,width:450
						,dataType:"all"
						,must:true
						,excelValidaton:"/mes/master/material/read"
						,search:function(){base.findMaterial(base.selectMaterial)}
					},{
						title:"Plant"
						,id:"plant"
						,type:"select"
						,width:170
						,data:common.getPlant
						,dataType:"all"
						,must:true
						,disable:true
						,excelValidaton:"/mes/master/plant/read"
					},{
						title:"Project"
						,id:"project_code"
						,type:"select"
						,width:320
						,data:common.getProject
						,dataType:"all"
						,must:true
						,excelValidaton:"/mes/master/project/read"
					},{
						title:"Revision"
						,id:"revision"
						,type:"input"
						,width:100
						,value:"-"
						,dataType:"all"
						,must:true
						,disable:true
					}
				],[
					{
						title:"Head Text"
						,id:"description"
						,type:"textarea"
						,width:1070
						,height:100
						,dataType:"all"
					}
				]]
			},{
				name:"하위자재 정보"
				,list:true
				,id:"bom"
				,bodyHeight:document.documentElement.offsetHeight-560
				,target:"form1"
				,columns:[
					{header:'Item',name:'item', width:40,resizable: false,type:"input",must:true,maxLength:4,dataType:"int",autoIncrement:10,zeroFill:0,textAlign:"center"}
					,{header:'Category',name:'category', width:130,resizable: false, type:"select",must:true,data:common.getCommonCode,dataParam:{"type":"bom_category","viewType":"name"},focus:true,excelValidaton:"/mes/master/common/getCommonCode"}
					,{header:'Component',name:'component',resizable: false,type:"input",must:true,excelValidaton:"/mes/master/material/read",search:function(){base.findComponent(base.selectComponent); $(this.closest('.tui-grid-row')).attr('rowkey', base.rowkey); base.rowkey++;}}
					,{header:'Desc',name:'mtrial_desc',resizable: false,type:"input"}
                    ,{header:'Spec',name:'mtrial_spec',resizable: false,type:"input"}
                    ,{header:'T',name:'thickness',resizable: false,width:60,type:"input",maxLength:15,dataType:"decimal",point:3}
                    ,{header:'W',name:'width',resizable: false,width:60,type:"input",maxLength:15,dataType:"decimal",point:3}
                    ,{header:'L',name:'length',resizable: false,width:60,type:"input",maxLength:15,dataType:"decimal",point:3}
					,{header:'Qty',name:'qpa',resizable: false,width:60,type:"input",must:true,maxLength:15,dataType:"decimal",point:3}
					,{header:'MQ',name:'multi_quantity',resizable: false,width:60,type:"input",maxLength:15,dataType:"decimal",point:3}
					,{header:'UOM',name:'uom',resizable: false,width:60,must:true,type:"select",data:common.getUomCode,excelValidaton:"/mes/master/common/getUomCode"}
//					,{header:'Unit',name:'uom',resizable: false,width:70,must:true,type:"select",data:common.getUomCode}
					,{header:'삭제',name:'manage',resizable: false,width:70,type:"customize",html:"<button class='btn middle color red' onclick='createForm.list.remove(this)'>삭제</button>"}
				]
			}
		]});
		base.make();
	},
	changeNoSelect:function(change_no){
		base.change_no = change_no;
		createForm.submit();
	},
	make:function(){
		var add = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").html("하위자재추가");
		add.click(function(){
			createForm.list.addRow(null,"form1");
			$($("input[name=component]")[$("input[name=component]").length-1]).css({'cursor':'pointer','box-shadow':'inset 0 1px 2px hsl(0deg 0% 4% / 6%) !important','border-bottom': '1px solid #D0D0D0 !important','border-right': '1px solid #D0D0D0 !important','border-left': '1px solid #A0A0A0 !important','border-top': '1px solid #A0A0A0 !important','background-position': 'calc(100% - 5px) center','background-repeat':'no-repeat','background-image':'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAASCAMAAABhEH5lAAAASFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACrhKybAAAAGHRSTlMAf0AEbRxhc1sYFA8IeE06KGhVUD0wDB9AMjuyAAAAa0lEQVQY07WNXQ6AIAyDV+cGAgL+3/+mEsGEA+j3sHVNm9EfHGrs1LSPMV6UsCVF85yqZsZepNquNsGVmUy9WETOgFzktrwB4KDVZLdjaCnvPVNYgXmZhXqCBLbVc2PlaVjDZZ1Dpf2iT7kBNCkDKn95YuEAAAAASUVORK5CYII=)'});
		});
		
		var bomAdd = $("<button/>").appendTo($(".divisionTitle[target=form1]")).addClass("btn middle addBtn").css("right", "100px").html("BOM 불러오기");
		bomAdd.click(function () {
			popup.create({ title: "BOM 목록", width: 700, height: 650, type: "content", href: "/mes/front/master/bom/bomList.html" });
		});
	},
	findMaterial:function(handler){
		popup.create({title:"자재마스터 검색",width:800,height:700,type:"content",href:"/mes/front/master/common/findMaterial.html",handler:handler});
	},
	selectMaterial:function(data) {
		$("#material").val(data.material);
		$("#plant").val(data.plant);
	},
	findComponent:function(handler){
		popup.create({title:"자재마스터 검색",width:800,height:700,type:"content",href:"/mes/front/master/common/findMaterial.html",handler:handler});
	},
	selectComponent:function(data) {
		var rownum = base.rowkey-1;
		var $find_component = $("input[name=component]");
		var $find_desc = $("input[name=mtrial_desc]");
		var $find_spec = $("input[name=mtrial_spec]");
		$(".tui-grid-row[rowkey="+rownum+"]").find($find_component).val(data.component);
		$(".tui-grid-row[rowkey="+rownum+"]").find($find_desc).val(data.description);
		$(".tui-grid-row[rowkey="+rownum+"]").find($find_spec).val(data.spec);
	},
	getBom:function(seq){
		var param = {
			seq: seq,
			bom: true,
			allEff: "X"
		};
		$("#form1 .tui-grid-body-area .tui-grid-table").find("tr").remove();
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/bom/read",
			data: param,
			success: function (json, status, res) {
				try {

					if (json.error) {
						base.seq = null;
						base.revision = null;
						base.grid["bom"].dispatch('setLoadingState', 'EMPTY');
					} else {
						if (json.data) {
							var header = json.data;
							base.seq = header[0].seq;
							for (var i = 0; i < json.bom.length; i++) {
								var data = json.bom[i];

								createForm.list.addRow(data, "form1");
							}
						}
					}
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	}
	
}
$(document).ready(base.init);