var base = {
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "복합재 생성"
			, divisionType: "tab"
			, service: "/mes/master/compositeMaterial/create"
			, beforeHandler: function (form) {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/composite/compositeMaterial/list" });
				}, 500);
			},
			data: [{
				name: "복합재 기본정보"
				, data:
					[[
						{
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 200
							, data: common.getPlant
							, dataType: "all"
							, must: true
						}, {
							title: "Project"
							, id: "project_code"
							, type: "select"
							, data: common.getProject
							, width: 230
							, dataType: "all"
						}, {
							title: "Material"
							, id: "material"
							, type: "input"
							, width: 520
							, dataType: "all"
							, must: true
						}
					], [
						{
							title: "자재구분"
							, id: "material_type"
							, type: "select"
							, width: 200
							, data: common.getCommonCode
							, dataParam: { "type": "material_type" }
							, dataType: "all"
							, must: true
						}, {
							title: "기본 단위(UOM)"
							, id: "uom"
							, type: "select"
							, width: 100
							, data: common.getUomCode
							, dataType: "all"
						}
					], [
						{
							title: "Description"
							, id: "description"
							, type: "input"
							, width: 480
							, dataType: "all"
						}, {
							title: "Spec"
							, id: "spec"
							, type: "input"
							, width: 480
							, dataType: "all"
						}
					], [
						{
							title: "사이즈(Thickness)"
							, id: "thickness"
							, type: "input"
							, width: 160
							, dataType: "decimal"
							, point: 3
						}, {
							title: "사이즈(Width)"
							, id: "width"
							, type: "input"
							, width: 160
							, dataType: "decimal"
							, point: 3
						}, {
							title: "사이즈(Length)"
							, id: "length"
							, type: "input"
							, width: 160
							, dataType: "decimal"
							, point: 3
						}, {
							title: "사이즈 단위(UOM)"
							, id: "size_uom"
							, type: "select"
							, width: 140
							, data: common.getUomCode
							, dataParam: { "category": "L" }
							, dataType: "all"
						}, {
							title: "무게(Weight)"
							, id: "weight"
							, type: "input"
							, width: 160
							, dataType: "decimal"
							, point: 3
						}, {
							title: "무게 단위(UOM)"
							, id: "weight_uom"
							, type: "select"
							, width: 140
							, data: common.getUomCode
							, dataParam: { "category": "W" }
							, dataType: "all"
						}
					], [
						{
							title: "Remark"
							, id: "remark"
							, type: "textarea"
							, width: 970
							, height: 100
						}
					], [
						{
							title: "첨부파일"
							, id: "attach"
							, type: "attach"
							, width: 480
							, height: 240
							, multiple: true
							, immediate: false
							, row: 6
							, path: "/master/compositeMaterial/"
							, targetName: "/master/compositeMaterial/attach"
							, accept: "*.*"
						}, {
							title: "형상정보"
							, id: "attach_photo"
							, type: "attach"
							, width: 480
							, height: 240
							, preview: true
							, multiple: true
							, immediate: false
							, row: 6
							, path: "/master/compositeMaterial/"
							, targetName: "/master/compositeMaterial/photo"
							, maxSize: 100
							, accept: ".jpg,.png,.gif"
						}
					]]
			}, {
				name: "PLANT 정보"
				, data:
					[[
						{
							title: "호기관리"
							, id: "tv_eff_flag"
							, type: "input"
							, titleAlign: "center"
							, switch: true
							, value: "X"
						}
					], [
						{
							title: "Remark"
							, id: "plant_remark"
							, type: "textarea"
							, width: 970
							, height: 100
						}
					]]
			}, {
				name: "연계 정보"
				, data:
					[[
						{
							title: "Cycle Spec"
							, id: "cycle_spec"
							, type: "select"
							, width: 280
							, maxLength: 50
							, data: common.getCyclespec
							, dataType: "all"
							, must: true
						},
						{
							title: "Tool 재질"
							, id: "tool_mtrl_cd"
							, type: "input"
							, width: 180
							, maxLength: 50
							, dataType: "all"
						},
						{
							title: "SAFETY CLASS"
							, id: "safe_class"
							, type: "select"
							, width: 180
							, maxLength: 50
							, data: common.getSafetyClass
							, dataType: "all"
						},
						{
							title: "TOOL 개수"
							, id: "tool_cnt"
							, type: "input"
							, width: 145
							, maxLength: 50
							, dataType: "int"
							, must: true
						},
						{
							title: "PMAX"
							, id: "pmax_val"
							, type: "input"
							, width: 145
							, maxLength: 50
							, dataType: "int"
							, must: true
						}
					], [
						{
							title: "CALL SIGN"
							, id: "cllsgn_cd"
							, type: "select"
							, width: 180
							, maxLength: 50
							, data: common.getCallsign
							, dataType: "all"
						},
						{
							title: "단독 구분"
							, id: "only_flag"
							, type: "input"
							, titleAlign: "center"
							, switch: true
							, value: "X"
							, margin: "0 20px"
						}
						/*],
						[
							{
								title:"S/N"
								,id:"effctv_erlyst_sn"
								,type:"input"
								,width:180
								,maxLength:50
								,dataType:"all"
								,must:true
							},
							{
								title:"시효일"
								,id:"effctv_erlyst_dt"
								,type:"date"
								,width:180
								,maxLength:50
								,dataType:"date"
								,must:true
							},
							{
								title:"HANDLING LIFE"
								,id:"hndlng_erlyst_life_val"
								,type:"input"
								,width:180
								,maxLength:50
								,dataType:"int"
								,must:true
							},
							{
								title:"MECHANICAL LIFE"
								,id:"mchncl_erlyst_life_val"
								,type:"input"
								,width:180
								,maxLength:50
								,dataType:"int"
								,must:true
							}
						],
						[
							{
								title:"S/N"
								,id:"effctv_last_sn"
								,type:"input"
								,width:180
								,maxLength:50
								,dataType:"all"
								,must:true
							},
							{
								title:"시효일"
								,id:"effctv_last_dt"
								,type:"date"
								,width:180
								,maxLength:50
								,dataType:"date"
								,must:true
							},
							{
								title:"HANDLING LIFE"
								,id:"hndlng_last_life_val"
								,type:"input"
								,width:180
								,maxLength:50
								,dataType:"int"
								,must:true
							},
							{
								title:"MECHANICAL LIFE"
								,id:"mchncl_last_life_val"
								,type:"input"
								,width:180
								,maxLength:50
								,dataType:"int"
								,must:true
							}*/
					]]
			}
			]
		});
	}
}
$(document).ready(base.init);