var base = {
	init: function () {
		$(".inputArea").keypress(function (e) {
			if (e.which == "13") {
				base.load();
			}
		});
	},
	load: function () {
		let regPass = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,20}$/;
		let postId = parent.$("#user_id").val();
		let newPassword = $("#new_password").val();
		if (!regPass.test(newPassword)) {
			$.alert("영문, 숫자, 특수기호 조합으로 8-20자리 이상 입력해 주세요.");
			return false;
		}
		if (newPassword != $("#new_password_check").val()) {
			$.alert("입력한 비밀번호가 다릅니다.");
			return false;
		}
		let param = {
			company: parent.base.company
			, id: postId
			, password: newPassword
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/master/user/passwordUpdate",
			data: param,
			async: false,
			success: function (json, status, res) {
				try {
					parent.$.info("비밀번호가 재설정 되었습니다.<br>다시 로그인 해주십시오.");
					parent.popup.close();
				} catch (e) {
					console.log(e);
				} finally {
					base.logout();
				}
			},
			error: function (e) {
				console.log(e);
			}
		});
	},
	logout: function (type) {
		var param = {
		};
		$.ajax({
			type: "POST",
			dataType: "json",
			url: "/mes/front/logout",
			data: param,
			async: false,
			success: function (json, status, res) {
				try {
					if (type == "popup") {
						popup.create({ title: "로그인", width: 500, height: 440, type: "content", href: "/mes/front/front/loginPopup.html" });
					} else {
						$("#leftMenuArea").animate({ width: "100%" }, 200);
						$(".leftMenuWrap").animate({ marginLeft: "30px" }, { duration: 200 }).animate({ marginLeft: "-270px", opacity: "hide" }, 300, function () {
							location.href = "/mes/";
						});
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
	}
}
$(document).ready(base.init);