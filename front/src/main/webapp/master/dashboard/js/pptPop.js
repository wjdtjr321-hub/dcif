var base = {
	idx: 1,
	init: function () {
		base.load();
	},
	load: function () {

	},
	test: function (obj, e) {
		switch (base.idx) {
			case 1: base.idx = 2;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_2.PNG)'
				break;
			case 2: base.idx = 3;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_3.PNG)'
				break;
			case 3: base.idx = 4;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_4.PNG)'
				break;
			case 4: base.idx = 5;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_5.PNG)'
				break;
			case 5: base.idx = 6;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_6.PNG)'
				break;
			case 6: base.idx = 7;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_7.PNG)'
				break;
			case 7: base.idx = 1;
				obj.style.backgroundImage = 'url(/mes/front/common/img/ppt_1.png)'
				break;
		}
	}
}
$(document).ready(base.init);