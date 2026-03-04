var base = {
	init:function(){
		base.load();
	},
	load:function() {
		var file = parent.base.reportBlob;		
		var fileURL = URL.createObjectURL(file);
		if(file.isSimpleView == true){//PFD출력 팝업의 기능바 미사용
			fileURL = fileURL + '#toolbar=0&navpanes=0&scrollbar=0';	
		}
//		var fils = new File([file],"asdasd.text");
        PDFObject.embed(fileURL, $('div.pdfForm'));	
	}	
}

$(document).ready(base.init);
