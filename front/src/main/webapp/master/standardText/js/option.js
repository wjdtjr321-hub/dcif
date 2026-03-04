var base = {
	/* 라우팅 및 작업지시 적용 여부 저장 */
	save:function(){		
		if($("#rounting_yn").is(':checked')) {
			parent.$("#rountingYn").val("Y");			
		}
		if($("#order_yn").is(':checked')) {
			parent.$("#orderYn").val("Y");			
		}
		parent.base.upChk = true;
		parent.createForm.submit();
		parent.popup.close();
	}
}