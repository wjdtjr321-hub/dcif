var base = {
	init:function(){
		base.load();
	},
	load:function() {
		PDFObject.embed(parent.base.fileName, $('div.pdfForm'));
	}
}

$(document).ready(base.init);
