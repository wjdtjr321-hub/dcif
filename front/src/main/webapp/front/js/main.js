var main = {
	menuData: null,
	nowMenu: null,
	socket: null,
	nfront: false,
	rowHeight: 35,
	noticeMent:'',
	ajaxRequests: [],
	intervals: [],
	ewData:{},
	init: function () {
		$.ajaxSetup({
			beforeSend: function (jqXHR) {
				main.ajaxRequests.push(jqXHR);
			}
		});
		main.NoticePopupCreate();
		main.earlyWarningPopupCreate();
		//메뉴 선조회(AJAX 동기화 호출)
		main.getMenu();
		
		$('.scrollbar-inner').scrollbar();
		main.set();
		if (hash.get("service")) {
			if(sessionStorage.company == "L33130"){
				//main.makeMenu();
			}else{
				main.makeMenu();
			}
		} else {
			//시작페이지 찾기 : 사용자 추가권한의 시작페이지 우선 선정
			var startPageMenu = main.menuData.find(function(menuItem){
				return menuItem.start_page_trot_user=="Y";
			});
			if(!startPageMenu){
				startPageMenu = main.menuData.find(function(menuItem){
					return menuItem.start_page_trot_grp=="Y";
				});	
			}
			
			if (startPageMenu) {//시작페이지 존재
				hash.set({ "service": startPageMenu.service + startPageMenu.path });
			} else if (sessionStorage.getItem("auth_type") == "user") {
				// 권한이 user인 경우 pop 화면으로 이동
				if (sessionStorage.getItem("company") == "LBD716" || sessionStorage.getItem("company") == "L12730" || sessionStorage.getItem("company") == "LZ0006") {
					hash.set({ "service": "pop/report/create_forex" });
				} else if (sessionStorage.getItem("company") == "L16740-AV") {
					hash.set({ "service": "pop/composite/report/create" });
				} else if (sessionStorage.getItem("company") == "L00445") {
					hash.set({ "service": "pop/report/kstcreate2" });
				} else if (sessionStorage.getItem("company") == "L53830") {
					// [표면] Dashboard
					hash.set({ "service": "master/dashboard/list" });
				} else {
					hash.set({ "service": "pop/report/create" });
				}
			} else if (sessionStorage.getItem("company") == "L07880" || sessionStorage.getItem("company") == "L35650") {
				hash.set({ "service": "apsAssembly/assemblyMaterial/list" });
			} else if (sessionStorage.getItem("company") == "LBD252") {
				hash.set({ "service": "pop/report/create" });
			} else if (sessionStorage.getItem("company") == "L53830") {
				// [표면] Dashboard
				hash.set({ "service": "master/dashboard/list" });
			} else if (sessionStorage.getItem("company") == "L16740-AV") {
				// [복합] 복합재 목록
				//hash.set({"service":"pop/report/create"});
				hash.set({ "service": "pop/composite/report/create" });
			} else if (sessionStorage.getItem("company") == "LBD716" && sessionStorage.getItem("user_id") == "FRX0000") {
				// 2023-04-03 : 포렉스의 user_id가 FRX0000인 경우 pop 화면으로 이동(임시)
				hash.set({ "service": "pop/report/create_forex" });
			} else if (sessionStorage.getItem("company") == "L01495" || sessionStorage.getItem("company") == "L17230" || sessionStorage.getItem("company") == "L50520") {
				//치공구 회사일 경우 수주 정보.
				hash.set({ "service": "jigtool/order/list" });
			} else if (sessionStorage.getItem("company") == "L33130") {
				if (sessionStorage.getItem("department") == "생산 관리 팀") {//동화 생관 팀은 생산관리 페이지로 이동
					hash.set({ "service": "jigtool/manufacture_dhacm/manufactureList" });
				} else {
					hash.set({ "service": "jigtool/work/list_dhacm_v2" });
				}
			} else {
				hash.set({ "service": "master/material/list" });
			}
		}
		main.socketInit();
		//		main.checkLoginSession();
	},
	set: function () {
		$("#datepicker").datepicker({
			inline: true,
			showWeek: true,
			showOtherMonths: true,
			selectOtherMonths: true
		});
		$("#mainHistoryArea .tab.on").prev().children().css("border-right", "none");
		$(".menu-trigger").click(function (e) {
			e.preventDefault();
			$(this).toggleClass('active');
			$("#wrap").toggleClass('hideMainMenu');
			try {
				if (base.grid) {
					setTimeout(function () {
						base.grid.refreshLayout();
					}, 150);
				}
			} catch (e) {
			}
		});
	},
	checkLoginSession: function () {
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/checkLoginSession",
			data: {},
			success: function (json, status, res) {
				try {
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				//				console.log(e);
			}
		});
		setTimeout(main.checkLoginSession, 60000);
	},
	NoticePopupCreate: function () {
		try {
			if(window.location.hash ==""){
				var param = {
					user_id :sessionStorage.getItem("user_id"),
				};
					$.ajax({ 
						type:"POST",
						dataType:"json",
						url:"/mes/front/noticeRead",
						data:param,
						async:false,
						success:function(json, status, res){
							try{
								if(json.error){
									console.log(json.error);
								}else{
									console.log(json.data);
									if(json.data){
										popup.create({ title: json.data.title, width: json.data.width, height: json.data.height, type: "content", href: "/mes/front/front/NoticePopup.html" });
										main.noticeMent = json.data.notice;
									}
								}
							}catch(e){
								console.log(e);
							}
						},
						error:function(e){
							console.log(e);
						}   
					});
				}
			} catch (e) {
				console.log(e);
			} finally {
			}
	},
	earlyWarningPopupCreate: function () {
		try {
			let profile = common.chkEmpty(sessionStorage.getItem("profile")) ? "default" : sessionStorage.getItem("profile");
			var ss_company = sessionStorage.getItem("comp_type_cd") == "X" ? "SYSNOVA" : sessionStorage.getItem("company");
			var ss_user_id = ss_company+sessionStorage.getItem("user_id");
			var auth1 = "Y";
			var params = "ss_company="+ss_company+"&ss_user_id="+ss_user_id+"&auth1="+auth1;
			//계발계만 보이도록
			if (profile != "local") {
				var url = 'dev';
				if(profile == 'dev'){
					url = 'https://dev-dccs.skyverse.kr/api/warn/getEwList?'
				}else{
					url = 'https://skyverse.kr/api/warn/getEwList?'
				}
				if(window.location.hash ==""){
					const storedTime = window.localStorage.getItem("earlyWarnDate");
					const currentTime = new Date().getTime();
				    const oneDay = 24 * 60 * 60 * 1000; // One day in milliseconds
				    var popupHeight = 550;
					if(storedTime){
					    if (currentTime - storedTime > oneDay) {
							var xhr = new XMLHttpRequest();
							xhr.open('GET', url + params, true);
							
							xhr.onreadystatechange = function () {
							  if (xhr.readyState === XMLHttpRequest.DONE) {
							    if (xhr.status === 200) {
							      var data = JSON.parse(xhr.responseText);
							      main.ewData = data;
							      if(data.length > 0 ){
									  popup.create({ title: "Early Warning", width: "800", height: popupHeight, type: "content", href: "/mes/front/front/NoticePopupEarlyWarn.html" });
							      }
							      
							    }
							  }
							};
							xhr.send();
					    } 
					}else{
						var xhr = new XMLHttpRequest();
						xhr.open('GET',  url + params, true);
						
						xhr.onreadystatechange = function () {
						  if (xhr.readyState === XMLHttpRequest.DONE) {
						    if (xhr.status === 200) {
						      var data = JSON.parse(xhr.responseText);
						      main.ewData = data;
							      console.log(params);
						      	if(data.length > 0 ){
									  popup.create({ title: "Early Warning", width: "800", height: popupHeight, type: "content", href: "/mes/front/front/NoticePopupEarlyWarn.html" });
							     }
						    } 
						  }
						};
						xhr.send();
					}
					
				}
			}
		} catch (e) {
			console.log(e);
		} finally {
			
		}
	},
	socketInit: function () {
		return;
		if (window.location.protocol == 'http:') {
			main.socketConnect('ws://localhost:9090/front/ws');
		} else {
			main.socketConnect('wss://localhost:9090/front/ws');
		}
	},
	socketConnect: function (host) {
		main.socket = new WebSocket(host);
		main.socket.onopen = function () {
		};

		main.socket.onclose = function () {
		};

		main.socket.onmessage = function (message) {
			var data = JSON.parse(message.data);
			if (data.handler == "logout") {
				main.logout("popup");
			} else if (data.handler == "sessionDestroyed") {
				main.loginPop();
			}
		};

		main.socket.onerror = function (evt) {
		};
	},
	test: function () {
		var param = {
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/kill",
			data: param,
			success: function (json, status, res) {
				try {
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	hashChange: function () {
		main.makeMenu();
	},
	getMenu: function () {
		return $.ajax({
			type: "POST",
			dataType: "json",
			async:false,
			url: "/mes/front/menu",
			data: {
				compTypeCd : sessionStorage.comp_type_cd,
			},
			success: function (json, status, res) {
				try {
					main.menuData = json.data;
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});		
	},
	makeMenu: function () {
		try {
			// 2023-04-03 : 포렉스의 user_id가 FRX0000인 경우 pop 생산실적 관리 메뉴만 표시(임시)
			if (sessionStorage.getItem("company") == "LBD716" && sessionStorage.getItem("user_id") == "FRX0000") {
				const frxMenuCodeList = ["C", "CA", "CAA", "CAD"];
				main.menuData = main.menuData.filter(menu => frxMenuCodeList.includes(menu.code));
			}
			// 2024-07-03 : 수성 창원, 함안에 따라 POP의 지표 메뉴 출력, 특정 메뉴 제거
			if (sessionStorage.getItem("domain_code") == "soosungair") {
				const soosungList = ["CCE"];
				main.menuData = main.menuData.filter(menu => !soosungList.includes(menu.code));
			}else if(sessionStorage.getItem("domain_code") == "soosungair-hm"){
				const soosunghmList = ["CCF"];
				main.menuData = main.menuData.filter(menu => !soosunghmList.includes(menu.code));
			}
			let allowed_menu = [];
			// 메뉴 접근 권한
			if (sessionStorage.getItem("auth_type") == "admin" || sessionStorage.getItem("auth_type") == "" || sessionStorage.getItem("auth_type") == null) {
				allowed_menu.push("ALL");
			} else if (sessionStorage.getItem("auth_type") == "user") {
				allowed_menu.push("PoP");
				allowed_menu.push("가공APS");
				allowed_menu.push("조립APS");
				allowed_menu.push("표면처리APS");
				allowed_menu.push("복합소재APS");
				allowed_menu.push("치공구APS");
				if (sessionStorage.getItem("company") == "L33090"){
					allowed_menu.push("설비관리");
				}
			}

			$(".subMenuInner").html("");
			//					$("#mainMenuArea").removeClass("active");
			$(".menuDropDown").html("").hide();

			main.nfront = false;
			if (hash.get("service")) {
				var service = hash.get("service").split("/")[0];
				if (service == "nfront") {
					service = hash.get("service").split("/")[0] + "/" + hash.get("service").split("/")[1];
					main.nfront = true;
				}
			} else {
				var service = main.menuData[0].service;
			}
			for (var i = 0; i < main.menuData.length; i++) {
				var data = main.menuData[i];
				if (data.depth == 0) {
					var menu = $("<ul/>").appendTo($(".menuDropDown")).html("<img src='/mes/front/common/img/icon/" + data.icon + "'></span>" + data.name).attr({ "service": data.service });

					// 메뉴 권한
					if (allowed_menu[0] == "ALL" || allowed_menu.indexOf(data.name) != -1) {
						menu.click(function () {
							hash.set({ "service": $(this).attr("service") })
							//								location.href = "?service="+$(this).attr("service");
						});

						menu.removeClass("disabledMenu");
					} else {
						menu.on('click', function (e) {
							e.stopPropagation();
						});
						menu.addClass("disabledMenu");
					}

					if (data.service == service) {
						$("#mainMenuArea .menuName").html("<img src='/mes/front/common/img/icon/" + data.icon + "'>" + data.name + "");
					}
				} else {
					if (data.service == service) {
						var child = (data.child_count > 0) ? "child" : "";
						var target = $(".childArea." + data.parent).length > 0 ? $(".childArea." + data.parent) : $(".subMenuArea .subMenuInner");
						if (data.main_menu_flag == "X") {
							// 2023-08-09 강지호 사원 추가 ( [표면]코텍 1, 2공장 메뉴 분리 로직 임시 추가 )
							if (sessionStorage.getItem("company") == "L00445") {
								if (sessionStorage.getItem("domainCode") == "cotec" && data.service == "pop"
									&& (data.name == "납기준수율" || data.name == "납기준수율(그래프)")) {
									continue;
								}
								if (sessionStorage.getItem("domainCode") == "aerocotec" && data.service == "pop"
									&& (data.name == "생산 Cycle Time" || data.name == "생산 Cycle Time(그래프)")) {
									continue;
								}
							}
							var subMenu = $("<div/>").appendTo(target).addClass("subMenu").addClass(child).html(data.name).attr({ "service": data.service, "code": data.code, "parent": data.parent, "path": data.path, "name": data.name, "size": data.size });
							if (data.icon == null || data.icon == '' || data.icon == undefined) {
								var icon = $("<span/>").prependTo(subMenu).addClass("subMenuIcon").css({ "margin-left": ((data.depth - 1) * 15) + "px" });
							} else {
								var icon = $(data.icon).prependTo(subMenu).css({ "margin-right": ((data.depth) * 5) + "px" });
							}
							if (data.child_count > 0) {
								subMenu.addClass("arrowWrap");
								$("<span/>").appendTo(subMenu).addClass("arrow").addClass("small");
								subMenu.click(function () {
									if ($(this).attr("class").indexOf("active") > -1) {
										$(this).find(".subMenuIcon").removeClass("open");
										$(this).removeClass("active");
										$(".childArea." + $(this).attr("code")).slideUp(100);
									} else {
										$(this).find(".subMenuIcon").addClass("open");
										$(this).addClass("active");
										$(".childArea." + $(this).attr("code")).css({ "margin-top": "-15px" }).animate({ marginTop: "0px", opacity: "show" }, { duration: 300, easing: 'easeOutBounce' })
									}
								});
							}
						}
						if (hash.get("service") == service + "" + data.path) {
							$(".subMenu.child[code=" + data.parent + "]").addClass("active");
							$(".subMenu.child[code=" + data.parent + "] .subMenuIcon").addClass("open");
							$(".childArea." + data.parent).show();
							main.nowMenu = data;
						}
						if (data.path) {
							if (data.menu_type == "popup") {
								if (data.main_menu_flag == "X") {
									subMenu.click(function () {
										if ($(this).attr("service").indexOf("nfront/") > -1) {
											if ($(this).attr("size") != 'fullSize') {
												popup.create({ title: $(this).attr("name"), width: ($(this).attr("size")).split("x")[0], height: ($(this).attr("size")).split("x")[1], type: "content", href: "/mes/" + $(this).attr("service") + $(this).attr("path") + ".html" });
											} else {
												popup.create({ title: $(this).attr("name"), fullSize: true, type: "content", href: "/mes/" + $(this).attr("service") + $(this).attr("path") + ".html" });
											}
										} else {
											if ($(this).attr("size") != 'fullSize') {
												popup.create({ title: $(this).attr("name"), width: ($(this).attr("size")).split("x")[0], height: ($(this).attr("size")).split("x")[1], type: "content", href: "/mes/front/" + $(this).attr("service") + $(this).attr("path") + ".html" });
											} else {
												popup.create({ title: $(this).attr("name"), fullSize: true, type: "content", href: "/mes/front/" + $(this).attr("service") + $(this).attr("path") + ".html" });
											}
										}
									});
								}
							} else {
								subMenu.click(function () {
									// 동화 pageSize 유지
									if (sessionStorage.getItem("company") == "L33130") {
										hash.set({ "service": $(this).attr("service") + ($(this).attr("path") ? $(this).attr("path") : ""), "page_size": localStorage.getItem("page_size") ? localStorage.getItem("page_size") : 25 });
									} else {
										hash.set({ "service": $(this).attr("service") + ($(this).attr("path") ? $(this).attr("path") : "") });
									}
								});
							}
						}
						if (data.child_count > 0) {
							var childArea = $("<div/>").appendTo($(".subMenuArea .subMenuInner")).addClass("childArea " + data.code);
						}
					}
				}
			}
			$("#mainMenuArea").off().on("click", function (e) {
				if ($(this).attr("class").indexOf("active") < 0) {
					$(this).addClass("active");
					$(".menuDropDown").stop().slideDown(200, 'swing');
					return false;
				} else {
					$(".menuDropDown").stop().slideUp(100);
					$(this).removeClass("active");
					return false;
				}
			}).mouseleave(function () {
				$(".menuDropDown").stop().slideUp(100);
				$(this).removeClass("active");
			});
			main.getPage();
		} catch (e) {
			console.log(e);
		} finally {
		}
	},
	getPage: function () {
		try {
			// 페이지 변경 시 모든 이전 ajax 호출 제거
			main.ajaxRequests.forEach(function (jqXHR) {
				jqXHR.abort();
			});
			main.ajaxRequests = [];
			// 페이지 변경 시 interval 제거
			main.intervals.forEach(x => {
				clearInterval(x);
			});
			main.intervals = [];

			// title tab 에 화면 이름 추가
			if (sessionStorage.getItem("company") == "L33130") {
				var originalString = document.title;
				var targetString = " - "; // 삭제하려는 문자열


				// targetString 다음부터 끝까지의 문자열을 추출하여 새로운 문자열로 만듭니다.
				var index = originalString.indexOf(targetString); // targetString의 시작 인덱스를 찾음
				if (index !== -1) {
					var modifiedString = originalString.substring(0, index);
				} else {
					modifiedString = originalString; // targetString이 문자열에 없는 경우, 원본 문자열 그대로 유지
				}

				document.title = modifiedString + " - " + main.nowMenu.name;
			}

			if (main.nowMenu) {
				var split = main.splitService();
				if (!split.service) return;
				$("#mainTitleArea").html("<h1></h1>");
				$("#mainTitleArea h1").html(main.nowMenu.name);
				main.findNavigation(main.nowMenu.parent);
				main.createHistory();
				$("#mainContent").html("");
				$("#searchArea").hide("slide", { direction: "right" }, 100);
				if (main.nfront == false) {
					/**
					 * 2023-04-17 강지호 사원 추가 ( 매뉴얼 버튼 추가 )
					 */
					main.setManualBtn(split.service);
					loadCss("/mes/front/" + split.service + "css/" + split.page + ".css", "mainPageCss");
					loadJs("/mes/front/" + split.service + "js/" + split.page + ".js", null, "mainPageJs");
				}
				try {
					$(document).scannerDetection(false);
					if (base) {
						base = null;
					}
				} catch (e) {
				}
				if (main.nowMenu.menu_type == "list" && main.nfront == false) {
					var grid = $("<div/>").appendTo($("#mainContent")).attr({ "id": "grid" });
					var page = $("<div style='float: left; width: 80%; padding-left:20%'></div>").appendTo($("#mainContent")).attr({ "id": "pageArea" });
					var pageSize = null;
					if (sessionStorage.getItem("company") == "L33130") {
						pageSize = $("<div style='float: right; width: auto; height: 40px; display: flex; align-items: center; justify-content: center; margin-right:40px'><span>목록개수</span><select class='customize' id='page_size' title='page_size' style='width:60px; border-radius:5px;'><option value='100'>100</option><option value='150'>150</option><option value='200'>200</option><option value='300'>300</option><option value='500'>500</option></select><button class='btn xsmall' onclick='main.setPageSize()' style='margin-bottom:2px;'>확인</button></div>").appendTo($("#mainContent")).attr({ "id": "pageSize" });
					} else {
						pageSize = $("<div style='float: right; width: auto; height: 40px; display: flex; align-items: center; justify-content: center; margin-right:40px'><span>목록개수</span><select class='customize' id='page_size' title='page_size' style='width:60px; border-radius:5px;'><option value='10'>10</option><option value='25' selected>25</option><option value='50'>50</option><option value='100'>100</option></select><button class='btn xsmall' onclick='main.setPageSize()' style='margin-bottom:2px;'>확인</button></div>").appendTo($("#mainContent")).attr({ "id": "pageSize" });
					}
					$("#page_size").val((hash.get("page_size")) ? hash.get("page_size") : 25);
				} else if (main.nowMenu.menu_type == "create" && main.nfront == false) {
					$("#searchArea").remove();
					var wrap = $("<div/>").appendTo($("#mainContent")).attr({ "id": "createWrap" });
				} else if ((main.nowMenu.menu_type == "update" || main.nowMenu.menu_type == "view") && main.nfront == false) {
					$("#searchArea").remove();
					if (!hash.get("seq")) {
						$.alert("잘못된 접근입니다.");
						return false;
					}
					var wrap = $("<div/>").appendTo($("#mainContent")).attr({ "id": "createWrap" });
				} else {
					var param = {};
					var url = (main.nfront == false) ? "/mes/front/" + hash.get("service") + ".html" : "/mes/nfront/?service=" + hash.get("service").replace("nfront/", "") + "&menuType=" + main.nowMenu.menu_type;
					$.ajax({
						url: url,
						dataType: "html",
						data: param,
						success: function (data) {
							try {
								$("#mainContent").html(data);
							} catch (e) {
							} finally {
							}
						},
						error: function (request, status, error) {
						}
					});
				}
			}
		} catch (e) {
			log(e);
			setTimeout(main.getPage, 100);
		}
	},
	splitService: function () {
		var services = hash.get("service").split("/");
		var service = "";
		var page = "";
		for (var i = 0; i < services.length; i++) {
			if (i < services.length - 1) {
				service += services[i] + "/";
			} else {
				page = services[i];
			}
		}
		service = (main.nfront == true && service == "nfront/") ? "" : service;
		return { service, page };
	},
	findNavigation: function (parent) {
		for (var i = 0; i < main.menuData.length; i++) {
			var data = main.menuData[i];
			if (data.code == parent) {
				$("#mainTitleArea h1").html("<span class='naviParent'>" + data.name + "</span>" + $("#mainTitleArea h1").html());
				if (data.parent) {
					main.findNavigation(data.parent);
				} else {
					$("#mainTitleArea h1").html("<img src='/mes/front/common/img/icon/" + data.icon + "'>" + $("#mainTitleArea h1").html())
				}
			}
		}
	},
	createHistory: function () {
		$("#mainHistoryArea .tab").mousedown(function (e) {
			if (e.which == 2) {
				if ($(this).attr("class").indexOf(" on") > -1) {
					$(this).next().addClass("on");
				}
				$(this).fadeOut(200);
			}
		});
	},
	makeContent: function () {
	},
	loginPop: function () {
		popup.create({ title: "로그인", width: 500, height: 440, type: "content", href: "/mes/front/front/loginPopup.html" });
	},
	logout: function (type) {
		var param = {
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/logout",
			data: param,
			success: function (json, status, res) {
				try {
					if (type == "popup") {
						popup.create({ title: "로그인", width: 500, height: 440, type: "content", href: "/mes/front/front/loginPopup.html" });
					} else {
						$("#leftMenuArea").animate({ width: "100%" }, 200);
						$(".leftMenuWrap").animate({ marginLeft: "30px" }, { duration: 200 }).animate({ marginLeft: "-270px", opacity: "hide" }, 300, function () {
							location.href = "/mes/";
						});
						//if(main.apiCheck() == 0 && sessionStorage.getItem("logApiKey") != null){
						if (sessionStorage.getItem("logApiKey") != null) {
							//api data 저장
							getApiData("종료", JSON.stringify(param));
							//main.logOutApi(sessionStorage.getItem("company"),sessionStorage.getItem("logApiKey"));
						}
					}
				} catch (e) {
					console.log(e);
				} finally {
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	apiCheck: function () {
		var result;
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/apiCallCheck",
			async: false,
			success: function (json) {
				result = json.data.count;
			},
			error: function (e) {
				console.log(e);
			}
		});
		return result
	},
	logOutApi: function (company_code, key) {
		var param = {
			'crtfcKey': key,
			'logDt': ((new Date(+new Date() + 3240 * 10000).toISOString()).replace("T", " ")).slice(0, -1),
			'useSe': "종료",
			'sysUser': sessionStorage.getItem("user_id"),
			'conectIp': "180.210.89.30",
			'dataUsgqty': 0
		};
		$.ajax({
			type: "POST",
			url: "https://log.smart-factory.kr/apisvc/sendLogData.json",
			cache: false,
			timeout: 360000,
			data: param,
			dataType: "json",
			//contentType:"application/x-www-form-urlencoded; charset=utf-8",
			success: function (data, textStatus, jqXHR) {
				var result = data.result;
				main.apiHistory(company_code, param, result, param.logDt);
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	apiHistory: function (company_code, request, response, create_date) {
		var param = {
			company: company_code,
			request: JSON.stringify(request),
			response: JSON.stringify(response),
			create_date: create_date
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/apiHistoryCreate",
			data: param,
			async: false,
			success: function (json, status, res) {
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	setPageSize: function () {
		hash.add({ "page_size": $("#page_size").val(), "page": 1 });
		//동화 pagesize 유지
		if (sessionStorage.getItem("company") == "L33130") {
			localStorage.setItem('page_size', $("#page_size").val());
		}
	},
	fnSRPopOld: function () {
		let strHref = window.location.href;
		let strOrigin = window.location.origin;
		let strPathname = window.location.pathname;
		let strPath = unescape(strHref.replace(strOrigin + strPathname, ""));
		let sysCd = strPath.substring(strPath.indexOf("=") + 1, strPath.indexOf("/"));
		let menuPath = strPath.substr(strPath.indexOf("/"));
		sessionStorage.setItem("sysCd", sysCd);
		sessionStorage.setItem("menuPath", menuPath);
		/*
		console.log("========> sessionStorage");
		for(let i =0; i<sessionStorage.length; i++)
		{
			console.log(i + " || " + sessionStorage.key(i) + " || " + sessionStorage.getItem(sessionStorage.key(i)));
		}
		console.log("<======== sessionStorage");
		*/
		var capObj = document.querySelector("#mainContentArea");
		let capOpt = {};
		html2canvas(capObj, capOpt).then(canvas => {
			imgData = canvas.toDataURL('image/png'); //Image 코드로 뽑아내기
			let strImage = imgData.replace("/^data:image\/[a-z]+;base64,/", "");
			sessionStorage.setItem("capImg", strImage);
		});
		let popupParam = { title: "SR등록", width: 950, height: 1050, type: "content", href: "/mes/front/itsm/srpop.html" };
		//html2canvas 캡처시간 때문에 setTimeout으로 0.3초 지연 후 팝업 호출
		setTimeout(main.fnSRPopAfOld, 300, popupParam);
	},
	fnSRPopAfOld: function (popupParam) {
		popup.create(popupParam);
	},
	csrCapImg: function () {
		return new Promise(function (resolve, reject) {
			let capObj = document.querySelector("#mainContentArea");
			let capOpt = {};
			html2canvas(capObj, capOpt).then(canvas => {
				let imgData = canvas.toDataURL('image/web'); //Image 코드로 뽑아내기
				resolve(imgData);
			});
		});
	},
	fnSRPop: function () {
		this.csrCapImg().then(function (data) {
			main.fnSRPopOpen(data);
		}).catch(function (err) {
			//			console.log("cap img err >>> ", err);
		});
	},
	fnSRPopOpen: function (capImg) {
		let profile = common.chkEmpty(sessionStorage.getItem("profile")) ? "default" : sessionStorage.getItem("profile");
		let csrUri = "https://www.skyverse.kr";
		let csrPath = "/popup/itsm/sr/errorReportPopup";
		if (profile == "dev") {
			csrUri = "https://dev-dccs.skyverse.kr";
		} else if (profile == "default") {
			csrUri = "http://localhost:8090";
		}
		let url = csrUri + csrPath;
		let specs = "toolbar=no, menubar=no, scrollbars=yes, resizable=no, location=no, width=1200, height=1100, left=0, top=0";

		let sysFlag = main.nowMenu.service.split('/');
		sysFlag = sysFlag[sysFlag.length - 1].toUpperCase();
		if (sysFlag == "FRONT") {
			sysFlag = "CORE_FRONT";
		} else if (sysFlag == "NFRONT") {
			sysFlag = "NCORE_FRONT"
		}

		//TODO : 반드시 파리미터 확인 후 수정
		let param = {
			capImg: capImg,
			//method : "POST",
			method: "GET",
			siteCd: "CORE",
			sysFlag: sysFlag,
			menuCd: common.chkEmpty(main.nowMenu) ? "" : main.nowMenu.code,
			compCd: sessionStorage.getItem("company"),
			userId: (sessionStorage.getItem("comp_type_cd") == "X" ? "SYSNOVA" : sessionStorage.getItem("company")) + sessionStorage.getItem("user_id"),
			userNm: sessionStorage.getItem("name"),
			aprvUserId: sessionStorage.getItem("aprv_user_id"),
			aprvUserNm: sessionStorage.getItem("aprv_user_nm")
		}
		// [ 디버깅용
		// http://localhost:8090/api/itsm/if/saveTempCapImg
		//csrUri = "http://localhost:8090";
		// 디버깅용 ]

		//캡처 화면 이미지 데이터 임시저장
		console.log(`오류신고 URL`);
		console.log(param);
		console.log(`${csrUri}/api/itsm/if/saveTempCapImg`);
		$.ajax({
			type: "POST",
			dataType: "json",
			contentType: "application/json; charset=utf-8",
			cache: false,
			url: csrUri + "/api/itsm/if/saveTempCapImg",
			data: JSON.stringify(param),
			success: function (data, status, res) {
				delete param.capImg;
				param.capImgNo = data.capImgNo;
				common.openPopup(url, param, specs);
			},
			error: function (e) {
				$.alert("캡처화면 데이터 전송에 실패하였습니다.");
				console.log(e);
			}
		});
	},
	setManualBtn: function (str) {
		let service = str.split('/')[0];
		$("span.userInfo0").css("visibility", "hidden");
		if (service === 'master') {
			// $("span.userInfo0").css("visibility", "visible");
		} else if (service === 'product') {
			// $("span.userInfo0").css("visibility", "visible");
		} else if (service === 'pop') {
			// $("span.userInfo0").css("visibility", "visible");
			// if (sessionStorage.getItem("company") == "L16740-AV") {
			// 	$("span.userInfo0").css("visibility", "visible");
			// }
		} else if (service === 'aps') {
			// $("span.userInfo0").css("visibility", "visible");
			// if (sessionStorage.getItem("company") == "L16740-AV") {
			// 	$("span.userInfo0").css("visibility", "visible");
			// }
		} else if (service === 'report') {
			// $("span.userInfo0").css("visibility", "visible");
		}

		// 2023-11-23 강지호 사원 추가 ( [코텍]매뉴얼 버튼 추가 )
		if (sessionStorage.getItem("company") == "L00445" || sessionStorage.getItem("company") == "LZ0006" ) {
			$("span.userInfo0").css("visibility", "visible");
		}
	},
	//earlyWarning 자세히 보기
	ewDetail:function(){
		let profile = common.chkEmpty(sessionStorage.getItem("profile")) ? "default" : sessionStorage.getItem("profile");
		let csrUri = "https://www.skyverse.kr";
		let csrPath = "/warn/sysnova/#service=rule/ruleResult";
		if (profile == "dev") {
			csrUri = "https://dev-dccs.skyverse.kr";
		} else if (profile == "default") {
			csrUri = "http://localhost:8090";
		}
		let url = csrUri + csrPath;
		window.location.href = url;
	},
	manualPop: function () {
		// 2023-11-23 강지호 사원 추가 ( [코텍]매뉴얼 버튼 추가 )
		let service = hash.get("service").split('/')[0];
		if (sessionStorage.getItem("company") == "L00445" || sessionStorage.getItem("company") == "LZ0006") {
			base.attachTargetSeq = 1;
			base.attachTargetName = "/front/file/pdf";
			popup.create({ title: "매뉴얼", width: 530, height: 410, type: "content", href: "/mes/front/common/fileMulti.html" });
			return;
		}

		/**
		 * 2023-04-17 강지호 사원 추가 ( 매뉴얼 버튼 추가 )
		 */
		if (service === 'master') {
			base.fileName = '/mes/front/common/pdf/manual_master.pdf';
			$.alert('매뉴얼이 존재하지 않습니다.<br>(추후 등록 예정)');
			return;
		} else if (service === 'product') {
			base.fileName = '/mes/front/common/pdf/manual_product.pdf';
			$.alert('매뉴얼이 존재하지 않습니다.<br>(추후 등록 예정)');
			return;
		} else if (service === 'pop') {
			base.fileName = '/mes/front/common/pdf/manual_pop.pdf';
			if (sessionStorage.getItem("company") != "L16740-AV") {
				$.alert('매뉴얼이 존재하지 않습니다.<br>(추후 등록 예정)');
				return;
			} else {
				base.fileName = '/mes/front/common/pdf/manual_pop_kci.pdf';
				popup.create({ title: "매뉴얼", width: 1200, height: 800, type: "content", href: "/mes/front/common/pdf.html" });
			}
		} else if (service === 'aps') {
			base.fileName = '/mes/front/common/pdf/manual_aps.pdf';
			if (sessionStorage.getItem("company") != "L16740-AV") {
				$.alert('매뉴얼이 존재하지 않습니다.<br>(추후 등록 예정)');
				return;
			} else {
				base.fileName = '/mes/front/common/pdf/manual_aps_kci.pdf';
				popup.create({ title: "매뉴얼", width: 1200, height: 800, type: "content", href: "/mes/front/common/pdf.html" });
			}
		} else if (service === 'report') {
			base.fileName = '/mes/front/common/pdf/manual_report.pdf';
			$.alert('매뉴얼이 존재하지 않습니다.<br>(추후 등록 예정)');
			return;
		} else {
			$.alert('매뉴얼이 존재하지 않습니다.<br>(추후 등록 예정)');
			return;
		}
	}
}

$(document).ready(main.init);
$(window).on('hashchange', function () { hash.change(main.hashChange); });
$(window).resize(function () {
	try {
		if (base.grid) {
			for (var param_key in base.grid) {
				base.grid[param_key].refreshLayout();
			}
		}
	} catch (e) {
		if (base.grid) {
			base.grid.refreshLayout();
		}
	}
});