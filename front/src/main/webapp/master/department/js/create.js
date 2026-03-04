var base = {
	init: function () {
		base.load();
	},
	load: function () {
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/department/makeDepartCd",
			success: function (json, status, res) {
				try {
					base.set(json);
				} catch (e) {
					console.log(e);
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	set: function (data) {
		var formData = data.data;
		console.log(formData);
		createForm.set({
			width: 1000
			, title: "부서 생성"
			, divisionType: null
			, service: "/mes/master/department/create"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/department/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "부서코드"
							, id: "depart_cd"
							, type: "input"
							, width: 100
							, dataType: "all"
							, disable: true
							, must: true
							, maxLength: 20
							, upper: true
						}, {
							title: "부서명"
							, id: "department"
							, type: "input"
							, width: 700
							, maxLength: 200
							, dataType: "all"
							, must: true
						}, {
							title: "Category"
							, id: "departmentCategory"
							, type: "customize"
							, width: 150
							, html: "<select class='customize' id='category' title='category' style='width:140px;'><option value='C'>기계가공</option><option value='N'>일반</option><option value='A'>조립</option></select>"
						}
					], [
						{
							title: "Sort"
							, id: "sort"
							, type: "input"
							, width: 150
							, dataType: "int"
						}
					]]
			}
			]
		});

		//일부(치공구+@) 회사일 경우 카테고리 고정(일반) 및 비활성화.
		var compCd = sessionStorage.getItem("company");
		if (compCd == "L01495" || compCd == "L17230" || compCd == "L33130" || compCd == "L50520" || compCd == "L33090") {
			base.makeJigtoolCtgr();
		}
	},
	makeJigtoolCtgr() {
		$("#category").val("N").prop("selected", true);
		$("#category").prop('disabled', true);

		//카테고리 비활성화로 서버에 넘어갈 값 추가.
		const ctgr = $("<input type='hidden' value='N' id='category'>");
		$("#form0").append(ctgr);
	}
}
$(document).ready(base.init);