var base = {
	todate: new Date(),
	init: function () {
		base.set();
	},
	set: function () {
		createForm.set({
			width: 1000
			, title: "품목 단가 생성"
			, divisionType: null
			, service: "/mes/master/kstPartprice/create"
			, beforeHandler: function () {
				return true;
			}
			, afterHandler: function (json) {
				setTimeout(function () {
					hash.set({ "service": "master/special/partprice/list" });
				}, 500);
			},
			data: [{
				name: "기본정보"
				, data:
					[[
						{
							title: "Part No"
							, id: "part_no"
							, type: "input"
							, width: 200
							, dataType: "all"
							, must: true
							, search: function () { base.getMaterial() }
						},
						{
							title: "Part Name"
							, id: "part_nm"
							, type: "input"
							, width: 570
							, dataType: "all"
							, disable: true
						},
						{
							title: "Plant"
							, id: "plant"
							, type: "select"
							, width: 180
							, data: common.getPlant
							, dataType: "all"
							, must: true
							, disable: true
						}
					], [
						{
							title: "Plant No"
							, id: "plant_number"
							, type: "input"
							, width: 200
							, dataType: "decimal"
							, must: true
							, maxLength: 4
						},
						{
							title: "적용 시작일"
							, id: "apl_std_dt"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
							, value: $.datepicker.formatDate("yy-mm-dd", base.todate)
							, must: true
						},
						{
							title: "적용 완료일"
							, id: "apl_end_dt"
							, type: "date"
							, dataType: "date"
							, format: "yy/mm/dd"
							, value: $.datepicker.formatDate("yy-mm-dd", base.todate)
							, must: true
						},
						{
							title: "단가"
							, id: "price"
							, type: "input"
							, width: 400
							, point: 3
							, dataType: "decimal"
							, must: true
						}
					], [
						{
							title: "비고"
							, id: "remark"
							, type: "textarea"
							, width: 970
							, height: 100
							, maxLength: 200
							, must: false
						}
					]]
			}
			]
		});
		var title = $(".formArea h1.divisionTitle");
		let formDownload = $("<button/>").appendTo(title).addClass("btn color green middle strong addBtn").css("right", "115px").html("<img src='/mes/front/common/img/icon/table-excel.png'>양식다운로드");
		formDownload.click(function () {
			$.loading.make({ ment: "양식을 다운로드 중입니다." });
			var request = new XMLHttpRequest();
			request.open('POST', "/mes/util/excel/formDown", true);
			request.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
			var data = [{
				name: " "
				, data:
					[[
						{
							title: "Part No", id: "part_no", type: "input", width: 200, must: true
						},
						{
							title: "Plant", id: "plant", type: "input", width: 170, must: true
						},
						{
							title: "Plant No", id: "plant_number", type: "input", width: 170, must: true
						},
						{
							title: "적용 시작일", id: "apl_std_dt", type: "date", width: 150, must: true
						},
						{
							title: "적용 완료일", id: "apl_end_dt", type: "date", width: 150, must: true
						},
						{
							title: "단가", id: "price", type: "input", width: 200, must: true
						},
						{
							title: "비고", id: "remark", type: "input", width: 300
						}
					]]
			}
			];
			var param = {
				formData: data
			};
			request.send(JSON.stringify(param));
			request.responseType = 'blob';
			request.onload = function (e) {
				if (this.status === 200) {
					var blob = this.response;
					if (blob.size == 0) {
						$.alert("다운로드 받을 데이터가 없습니다.");
					} else {
						$.info("정상적으로 양식 파일을 생성하였습니다.", { time: 2000 });
						saveAs(new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "품목단가.xlsx");
					}
					$.loading.del();
				}
			};
		});
		let formUpload = $("<button/>").appendTo(title).addClass("btn color green middle strong addBtn").html("<label for='excel_file' style='cursor:pointer;'><img src='/mes/front/common/img/icon/table-excel.png'>엑셀업로드</label>");
		formUpload.click(function () {
			popup.create({ title: "자료 업로드", width: 950, height: 790, type: "content", href: "/mes/front/master/special/partprice/popDataUpload.html" });
		});
	},
	getMaterial: function () {
		popup.create({ title: "Part 찾기", width: 800, height: 700, type: "content", href: "/mes/front/master/production/popMaterialList.html" });
	},
	setMaterial: function (plant, material, part_nm, project_code) {
		$("#part_no").val(material);
		$("#part_nm").val(part_nm);
		$("#plant").val(plant);
		if (plant == "KAI") {
			$("#plant_number").val("");
			$("#plant_number").attr("disabled", false);
		} else {
			$("#plant_number").val("0000");
			$("#plant_number").attr("disabled", true);
		}
		createForm.list.reset("form2");
	}
}
$(document).ready(base.init);