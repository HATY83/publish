/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_servicecommissiontargeting() {
    // ------------------------------
    // startup code
    // ------------------------------
    $('#TargetAmount').focus();
    setTimeout(function () {
        $("#ServiceName").focus();
    }, 20);
    autoCompleteFree('StoreServices', 'servicepriceauto', "#ServiceName", "#ServicePriceID"
        , function (e, data) { setServiceData($('#ServiceName'), data) }
        , function (data, i, n, value) {
            return formatServicePrice(data);
        }, null, null);

    function setServiceData(serviceNameInput, data) {
        $('#StoreServiceID').val(data[0]); //  StoreServiceID

        var _autourl = 'get.aspx?op=Auto&table=ServiceCommissionTargeting&qd=servicecommissiontargetingauto' + appendTime();
        var row = getServerValues(_autourl + "&ServicePriceID=" + data[0] + "&TargetingID=" + $('#TargetingID').val());

        if (!row) {
            return false;
        }

        
        if (row && row.length && toInt(row[2], -1) > 0) {
            $('#TargetAmount').val(numberWithCommas(row[0]));
            $('#VolumetricTargetAmount').val(numberWithCommas(row[1]));
            $('#ID').val(row[2]);
            _Context.id = -1;
        } else {
            $('#TargetAmount').val(0);
            $('#VolumetricTargetAmount').val(0);
            $('#ID').val(-1);
            _Context.id = -1;
        }
    }
    //$("#ServiceName").blur(function () {
    //    // se_id, sid_id
    //    var me = $('#ServiceName');
    //    var barcode = $(this).val();
    //    var sID = $('#StoreServiceID').val(); // StoreServiceID
    //    if (barcode.length > 0 && sID == '') {
    //        // it is a barcode
    //        barcode = fa2En(barcode);
    //        if (!checkServiceBarCode(me, barcode)) {
    //            if (!checkServiceVariateBarCode(me, barcode)) {
    //                $(me).val('');
    //                setTimeout(function () { $(me).focus(); }, 10);
    //            } else {
    //                setTimeout(function () {
    //                    me.focus();
    //                    me.select();
    //                }, 10);
    //            }
    //        } else {
    //            setTimeout(function () {
    //                me.focus();
    //                me.select();
    //            }, 10);
    //        }
    //    }
    //});
    //function checkServiceBarCode(me, barcode) {
    //    var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=storeservicesbarcodeautodrugstore&BuyerID=-1&StoreID=' + $('#StoreID').val() + appendTime();
    //    var row = getServerValues(_autourl + "&q=" + barcode);
    //    if (!row) {
    //        return false;
    //    }
    //    if (row && row.length && row.length > 10) {
    //           // setServiceData(me, row);
    //            //setTimeout(function () {
    //        me.val(row[1]);
    //    }
    //    return true;
    //}
    //function checkServiceVariateBarCode(me, barcode) {
    //    var table = $("#tableItems");
    //    var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=storeservicesvariatebarcodeautodrugstore&BuyerID=-1&StoreID=' + $('#StoreID').val()  + appendTime();
    //    var row = getServerValues(_autourl + "&q=" + barcode);
    //    if (!row) {
    //        return false;
    //    }
    //    if (row && row.length && row.length > 10) {
    //           // setServiceData(me, row);
    //        me.val(row[1]);
    //    }
    //    return true;
    //}
    //}
    insertValidation();
    commaInputsSet();
    commaInputs();
    makeChosen();
}