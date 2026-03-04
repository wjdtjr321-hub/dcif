var base = {
	init:function(){		
		if(urlParam.get("printType")=="B"){
			base.setBarcodeTag();
		}else if(urlParam.get("printType")=="H"){
			base.setHistoryTag();
		}else if(urlParam.get("printType")=="O"){
			base.setOrderTag();
		}		
	},	
	setBarcodeTag: function(){
		var array = parent.base.grid.getCheckedRows();
		
		for(var row of array){
			var seq= row.seq
		
			var effectiveTagStr  = "<table class='barcodeTagMain'>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td colspan='2' style='text-align: center;'>";
				effectiveTagStr	+= "			<img id='"+seq+"' style='height:100px'></img>";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			Batch No	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.bat_no;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			Plant	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.plant_cd;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			Component	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.cmpnt_cd;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			규격	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.mtrl_spec;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			시효일	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.effctv_dt;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			HANDLING LIFE	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.hndlng_life_orig;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr += "	<tr>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= "			MECHANICAL LIFE	";
				effectiveTagStr	+= "		</td>";
				effectiveTagStr += "		<td>";
				effectiveTagStr	+= 				row.mchncl_life_orig;
				effectiveTagStr	+= "		</td>";
				effectiveTagStr	+= "	</tr>";
				effectiveTagStr	+= "</table>";
			
			$(".mainForm").append($(effectiveTagStr));
			
			$("#"+seq).JsBarcode(
				"effctv"+seq
				,{
					"format": "CODE128",
					"background": "#FFFFFF",
					"lineColor": "#000000",
					"fontSize": 20,
					"height": 100,
					"width": 2,
					"margin": 10,
					"textMargin": 0,
					"displayValue": true,
					"font": "sans-serif",
					"textAlign": "center",
					"text":row.effctv_sn
				}
			);
		}
	},
	setHistoryTag: function(){
		
		var param = {
			effctv_sn: urlParam.get("effctv_sn"),
			tag: "X"	
		};
		
		$.ajax({ 
			type:"POST",
			dataType:"json",
			url:"/mes/master/compositeMaterialEffective/history",
			data:param,
			success:function(json, status, res){
				base.makeHistoryList(json.data);
			},
			error:function(e){
				console.log(e);
			}   
		});
	},
	makeHistoryList: function(dataList){
		var historyTagStr  = "<table class='historyTagMain'>";
			historyTagStr += "	<tr>";
			historyTagStr += "		<td colspan='4' style='text-align: center;'>";
			historyTagStr += 			dataList[0].effctv_sn
			historyTagStr += "		</td>";
			historyTagStr += "	</tr>";
			historyTagStr += "	<tr>";
			historyTagStr += "		<td colspan='2'>";
			historyTagStr += "			Out of Freezer";
			historyTagStr += "		</td>";
			historyTagStr += "		<td colspan='2'>";
			historyTagStr += "			Into Freezer";
			historyTagStr += "		</td>";
			historyTagStr += "	</tr>";
				
		var chkcnt=0;
		
		for(var i=dataList.length-2; i>=0; i--){
			chkcnt++;
			
			var data = dataList[i]; 
						
			if(chkcnt==0){
				historyTagStr += "	<tr>";
			}
			historyTagStr += "		<td>";
			historyTagStr += 			data.create_user_name;
			historyTagStr += "		</td>";		
			historyTagStr += "		<td>";
			historyTagStr += 			data.status_dtm;
			historyTagStr += "		</td>";			
			
			if(chkcnt==2){
				historyTagStr += "	</tr>";
				chkcnt=0
			}			
		}
		
		historyTagStr += "</table>";
		
		$(".mainForm").append($(historyTagStr));	
	},
	setOrderTag: function(){		
		var array = parent.base.grid.getCheckedRows();
		
		var row = array[0]; 
			
		var orderTagStr  = "<table class='orderTagMain'>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			Batch No	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.bat_no;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			Plant	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.plant_cd;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			Component	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.cmpnt_cd;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			규격	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.mtrl_spec;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			시효일	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.effctv_dt;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			HANDLING LIFE(MAX)	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.hndlng_life_orig;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			HANDLING LIFE	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.hndlng_life_val;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			MECHANICAL LIFE(MAX)	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.mchncl_life_orig;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr += "	<tr>";
			orderTagStr += "		<td>";
			orderTagStr	+= "			MECHANICAL LIFE	";
			orderTagStr	+= "		</td>";
			orderTagStr += "		<td>";
			orderTagStr	+= 				row.mchncl_life_val;
			orderTagStr	+= "		</td>";
			orderTagStr	+= "	</tr>";
			orderTagStr	+= "</table>";
		
		$(".mainForm").append($(orderTagStr));
	},
	div:null,
	initBody:null,	
	print:function(id)
	{
	   base.div = document.getElementById("mainForm");
	    
	   window.onbeforeprint = base.beforePrint;
	   window.onafterprint = base.afterPrint;
	   window.print();
	},	
	beforePrint:function()
	{
	   base.initBody = document.body.innerHTML;
	   document.body.innerHTML = base.div.innerHTML;
	},	
	afterPrint:function()
	{
	   document.body.innerHTML = base.initBody;
	}
}
$(document).ready(base.init);