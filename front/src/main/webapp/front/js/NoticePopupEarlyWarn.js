var base = {
	init:function(){
		base.load();
	},
	load:function(){
		var popupHeight = 400;
	    const grid = new tui.Grid({
	      el: document.getElementById('grid'),
	      data: parent.main.ewData,
	      rowHeaders: ['rowNum'],
	      scrollX: false,
	      bodyHeight:popupHeight,
	      scrollY: true,
	      columns: [
	        {
	          header: '지표',
	          name: 'idctr_nm',
	          width:160
	        },
	        {
	          header: '상세지표',
	          name: 'dtl_idctr_nm',
	          width:160
	        },
	        {
	          header: 'EWR명',
	          name: 'rule_nm',
	          width:160
	        },
	        {
	          header: '시간',
	          name: 'reg_dtm',
	          width:160
	        },
	        {
	          header: '결과수',
	          name: 'cnt',
	          width:50
	        }
	      ]
	    });
	},
	ignoreNoticeForToday:function(){
		const now = new Date().getTime();
		window.localStorage.setItem("earlyWarnDate",now);
		parent.popup.close();
	}
}
$(document).ready(base.init);