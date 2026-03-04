var base = {
	init: function () {
		base.load();
	},
	load: function () {
		var param = {
			seq: hash.get("seq")
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/department/read",
			data: param,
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
		createForm.set({
			width: 1000
			, title: "부서 수정"
			, createBtnName: "수정하기"
			, divisionType: null
			, service: "/mes/master/department/update"
			, formData: formData
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					location.reload();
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
							, must: true
							, disable: true
						},
						{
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
		base.make(data);

		//일부(치공구+@) 회사일 경우 카테고리 고정(일반) 및 비활성화.
		var compCd = sessionStorage.getItem("company");
		if (compCd == "L33130" || compCd == "L33131" || compCd == "L33131" || compCd == "L33131" || compCd == "L33090") {
			base.makeJigtoolCtgr();
		}
	},
	make: function (data) {
		$("#category").val(data.data[0].category);
	},
	makeJigtoolCtgr() {
		$("#category").prop('disabled', true);

		//카테고리 비활성화로 서버에 넘어갈 값 추가.
		const ctgr = $("<input type='hidden' value='N' id='category'>");
		$("#form0").append(ctgr);
	}
}
$(document).ready(base.init);