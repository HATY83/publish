function view_fishvalues() {
    document.title = Lang.EditFishValues;
    autoComplete('FishDefs', 'enumauto1', '#FishDefName', '#FishDefID', function (event, data, formatted) {
        autoCompleteFree('FishDefFields', 'fishdeffieldauto', "#FieldName", "#FieldID",
            function (e, d, f) {

                $("#FieldID").val(d[0]);
                $("#FieldName").val(d[1]);
                if (d[2] > 0) {
                    $("#FieldID").attr('data-deduct', d[2]);
                }
            }, null, null, "FishDefID=" + data[0]);
    });


    $("#btnEdit").click(function () {
        var year = $("#Year").val();
        var month = $("#Month").val();
        var ffid = $("#FieldID").val();
        var fieldName = $("#FieldName").val();
        var fishDefId = $("#FishDefID").val();
        if (year == "" || month == "" || ffid == "" || fishDefId == "") {
            alert(Lang.AllFieldsNeccessury);
            return false;
        }
        show(year, month, ffid, fieldName, fishDefId);
    });

    function showcallback(v, m, f) {
        if (v == 'Calc') {
            var fishdefId = $("#FishDefID").val();
            $('#tableItems tr').each(function () {
                if ($(this).find('td:nth-child(4)').find('input').hasClass('changed')) {
                    var fishId = $(this).find('td:nth-child(2)').find('input:first').val();
                    var personnelId = $(this).find('td:nth-child(2)').find('.PersonnelID').val();
                    var fishYear = $("#FishYear").val();
                    var fishMonth = $("#FishMonth").val();
                    var val = toFloat($(this).find('td:nth-child(4)').find('input').val(), -1);
                    if (fishId > 0 && val >= 0) {
                        var orderId = getServerValue("getorderid", "Fish", "&ID=" + fishId);
                        if (orderId == null) {
                            orderId = -1;
                        }
                        calcAllFishs(v, m, f, fishId, orderId, fishdefId, personnelId, fishYear, fishMonth);
                    }
                }
            });
            Growl.Notice("محاسبه با موفقیت انجام شد");
            return false;
        }
        if (v == 'CalcAll') {
            var fishdefId = $("#FishDefID").val();
            $('#tableItems tr').each(function () {
                var fishId = $(this).find('td:nth-child(2)').find('input:first').val();
                var personnelId = $(this).find('td:nth-child(2)').find('.PersonnelID').val();
                var fishYear = $("#FishYear").val();
                var fishMonth = $("#FishMonth").val();
                var val = toFloat($(this).find('td:nth-child(4)').find('input').val(), -1);
                if (fishId > 0 && val >= 0) {
                    var orderId = getServerValue("getorderid", "Fish", "&ID=" + fishId);
                    if (orderId == null) {
                        orderId = -1;
                    }
                    calcAllFishs(v, m, f, fishId, orderId, fishdefId, personnelId, fishYear, fishMonth);
                }
            });
            Growl.Notice("محاسبه با موفقیت انجام شد");
            return false;
        }
        if (v == 'OK') {
            generalDetailscallback(v, m, f, 'FishValues', 'fishvaluesupdate', 'fishvaluesinsert', 'fishvaluesdelete', 'FishDefFieldID', null, null, show);
            return false;
        }
        return true;
    }

    function show(fishYear, fishMonth, fishdeffieldid, fieldname, fishDefId) {
        var btns = getDefaultButtons();
        btns[Lang.Calculate] = "Calc";
        btns[Lang.CalculateAll] = "CalcAll";
        var url = "get.aspx?op=GetHtml&table=FishValues&view=fishvalue&FishYear=" + fishYear + "&FishMonth=" + fishMonth + "&FishDefFieldID=" + fishdeffieldid + "&FieldName=" + fieldname + "&FishDefID=" + fishDefId + "&DeductID=" + $("#FieldID").attr('data-deduct') + appendTime();
        showPopup(url, showcallback, btns);
    }
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.EditFishValues, parentTitle: Lang.MSalary, parentUrl: 'menu/salary.aspx' } }));
}