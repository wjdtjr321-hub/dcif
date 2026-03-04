var base = {
	init: function () {
		base.load();
	},
	load: function () {
		if (parent.popup.cnt > 1) {
			base.parent = parent.$('#pop_iframe' + (parent.popup.cnt - 2)).get(0).contentWindow;
		} else {
			base.parent = parent;
		}
		var param = {
			attachTargetSeq: base.parent.base.attachTargetSeq
			, attachTargetName: base.parent.base.attachTargetName
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/file/imageRead",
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
		let attachTargetName = base.parent.base.attachTargetName;
		let attachData = data.files;
		createForm.set({
			width: 730
			, removeTitleArea: true
			, target: ".imageForm"
			, makeType: "view"
			, attachData: attachData
			, data: [{
				id: "image_info"
				, data:
					[[
						{
							title: ""
							, id: "attach_photo"
							, type: "attach"
							, width: 700
							, height: 120
							, preview: true
							, multiple: true
							, immediate: false
							, row: 6
							, path: attachTargetName.substring(0, attachTargetName.lastIndexOf("/") + 1)
							, targetName: attachTargetName
							, maxSize: 100
							, accept: ".jpg,.png,.gif"
						}
					]]
			}
			]
		});
		var btnArea = $("<div/>").appendTo("body").addClass("btn-group");
		// var save = $("<button/>").appendTo(btnArea).addClass("btn xlarge color blue save").html("저장하기").attr({ id: "createButton" });
		var close = $("<button/>").appendTo(btnArea).addClass("btn xlarge close").html("닫기");
		// save.click(function () {
		// 	$(".createForm").find("input,textarea,select").each(function (i) {
		// 		if ($(this).attr("must") == "true") {
		// 			var value = ($(this).val()) ? $(this).val() : "";
		// 			if (value.replace(/ /g, "") == "") {
		// 				$.alert("<strong>[" + $(this).attr("title") + "]</strong> 필수 입력값입니다.");
		// 				$(this).focus();
		// 				isValid = false;
		// 				return false;
		// 			}
		// 		}
		// 	});
		// 	let fileCount = 0;
		// 	let form = new FormData();
		// 	var param = $(".createForm").serialize();
		// 	for (var i = 0; i < param.length; i++) {
		// 		form.append(Object.keys(param[i]), Object.values(param[i]));
		// 	}
		// 	for (var i = 0; i < file.fileArray.length; i++) {
		// 		for (var j = 0; j < file.fileArray[i].length; j++) {
		// 			form.append("file" + fileCount, file.fileArray[i][j].file);
		// 			form.append("path" + fileCount, file.fileArray[i][j].option.path);
		// 			form.append("targetName" + fileCount, file.fileArray[i][j].option.targetName);
		// 			fileCount++;
		// 		}
		// 	}
		// 	if (file.delFileArray.length > 0) {
		// 		form.append("delFiles", JSON.stringify(file.delFileArray));
		// 	}
		// 	form.append('fileCount', fileCount);
		// 	createForm.submit();
		// });
		close.click(function () {
			parent.popup.close()
		});
		setTimeout(base.make, 100);
	},
	make: function () {
		let fuWrap = $("<div/>").appendTo(".formArea.scrollbar-inner.scroll-content").attr('id', 'fuWrap0').addClass("fuWrap preview").html('<div id="previewForm" class="photoArea"></div>');
		$(".filename")[0].click();
	}
}
$(document).ready(base.init);