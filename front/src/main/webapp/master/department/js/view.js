var base = {
    init: function () {
        base.load();
    },
    load: function () {
        var param = {
            seq: hash.get("seq")
        };
        $.ajax({
            type: "POST",
            dataType: "json",
            url: "/mes/master/department/read",
            data: param,
            success: function (json, status, res) {
                try {
                    base.set(json);
                } catch (e) {
                    console.log(e);
                }
            },
            error: function (e) {
                console.log(e);
            }
        });
    },
    set: function (data) {
        var formData = data.data;
        createForm.set({
            width: 1000
            , title: "부서 조회"
            , makeType: "view"
            , divisionType: null
            , formData: formData
            , beforeHandler: function () {
                return true;
            }
            , afterHandler: function (json) {
                return true;
            },
            data: [{
                name: "기본정보"
                , data:
                    [[
                        {
                            title: "부서코드"
                            , id: "depart_cd"
                            , type: "input"
                            , width: 100
                            , dataType: "all"
                            , must: true
                        },
                        {
                            title: "부서명"
                            , id: "department"
                            , type: "input"
                            , width: 700
                            , dataType: "all"
                            , must: true
                        },
                        {
                            title: "Category"
                            , id: "departmentCategory"
                            , type: "customize"
                            , width: 150
                            , html: "<select class='customize' id='category' title='category' style='width:150px;'><option value='C'>기계가공</option><option value='N'>일반</option><option value='A'>조립</option></select>"
                        }
                    ], [
                        {
                            title: "Sort"
                            , id: "sort"
                            , type: "input"
                            , width: 150
                            , dataType: "int"
                        }
                    ]]
            }
            ]
        });
        base.make(data);
    },
    make: function (data) {
        $("#category").attr("disabled", true);
        $("#category").val(data.data[0].category);
    }
}
$(document).ready(base.init);