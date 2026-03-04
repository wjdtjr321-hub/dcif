var base = {
	init:function(){
		base.load();
	},
	load:function() {
		var file = parent.base.imageBlob;
		let fr = new FileReader();
		$("div.imageForm").addClass("loadingPhoto");
		fr.onload = function () {
			$("div.imageForm").removeClass("loadingPhoto").css({"background-image":"url("+fr.result+")"});
		}
		fr.readAsDataURL(file);
	}
}

$(document).ready(base.init);
