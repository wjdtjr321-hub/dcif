var base = {
	filePath:urlParam.get("filePath"),
	fileName:urlParam.get("fileName"),
	fr:urlParam.get("fr"),
	init:function(){
		base.load();
	},
	load:function() {
		var fr = base.fr=="undefined"?null:base.fr;
		var param = {
			filePath:base.filePath
			,fileName:base.fileName
			,openType:"open"
		};
		if(!fr){
			$.loading.make({ment:"파일을 여는중입니다."});
		}
		$.ajax({
			url:"/mes/front/file/download",
			data:param,
			type:'POST',
			cache:false,
			xhrFields:{
				responseType: "blob",
			}
		}).done(function(blob, status, xhr) {
			// check for a filename
			var fileName = "";
			var disposition = xhr.getResponseHeader("Content-Disposition");
			if(disposition && disposition.indexOf("attachment") !== -1) {
				var filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				var matches = filenameRegex.exec(disposition);
				if (matches != null && matches[1]) {
					fileName = decodeURI(matches[1].replace(/['"]/g, ""));
				}
			}
			if(fr){
				fr.readAsDataURL(file.blobToFile(blob, fileName));
			}else{
				// for IE
				if(window.navigator && window.navigator.msSaveOrOpenBlob) {
					window.navigator.msSaveOrOpenBlob(blob, fileName);
				}else {
					var URL = window.URL || window.webkitURL;
					var downloadUrl = URL.createObjectURL(blob);
					if (fileName) {
						var a = document.createElement("a");
						// for safari
						if (a.download === undefined) {
							window.location.href = downloadUrl;
						} else {
							a.href = downloadUrl;
							a.download = fileName;
							document.body.appendChild(a);
							a.click();
						}
					} else {
						if(blob.type.split("/")[1] == "pdf"){
							PDFObject.embed(downloadUrl, $('div.pdfForm'));
							setTimeout(function(){
								URL.revokeObjectURL(downloadUrl);
							},10000);
						}else{
							window.location.href = downloadUrl;
						}
						
					}
				}
				$.loading.del();
			}
		});
	}
}

$(document).ready(base.init);
