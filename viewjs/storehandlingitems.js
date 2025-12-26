/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_storehandlingitems() {
    // ------------------------------
    // startup code
    // ------------------------------
    $('#Count1').focus();
    setTimeout(function () {
        $("#ServiceName").focus();
    }, 20);
    if (!hasAccess("general", "generalsettings", "seeavailability"))
        $('.availabilitydiv').addClass('hidden');

    var urlNew = "get.aspx?op=Auto&table=StoreServices&qd=storeservicesautostorehandling&BuyerID=-1&StoreID=" + $('#StoreID').val() + "&StoreHandlingID=" + $('#StoreHandlingID').val() + appendTime();
    autoCompleteFree('StoreServices', 'storeservicesautostorehandling', "#ServiceName", "#Justforfun"
        , function (e, data) { setServiceData($('#ServiceName'), data) }
        , function (data, i, n, value) {
            return formatServiceStoreHandling(data);
        }, null, null, urlNew);

    function setServiceData(serviceNameInput, data) {
        $('#StoreServiceID').val(data[0]); //  StoreServiceID
        $('#ServiceTypeName').val(data[27]); //  StoreServiceID
        $('#ExpireDate').val(data[26]); //  ExpireDate //+ ' _ ' + data[3]
        $('#availability').val((data[4] - data[5]).toFixed(4).replace('.0000', ''));

        var _autourl = 'get.aspx?op=Auto&table=StoreHandlingItems&qd=storehandlingitemauto' + appendTime();
        var row = getServerValues(_autourl + "&StoreServiceID=" + data[0] + "&StoreHandlingID=" + $('#StoreHandlingID').val());

        if (!row) {
            return false;
        }
        if (row != null)
            $('#availability').val(row[4]);

        if (row && row.length && toInt(row[3], -1) > 0) {
            if (toInt(row[0], 0) > 0) {
                $('#ExpireDate').attr('readonly', 'readonly');
            } else {
                $('#ExpireDate').attr('readonly', false);
            }
            $('#Count1').val(numberWithCommas(row[0]));
            $('#Count2').val(numberWithCommas(row[1]));
            $('#Count3').val(numberWithCommas(row[2]));
            $('#ID').val(row[3]);
            _Context.id = -1;
        } else {
            $('#Count1').val(0);
            $('#Count2').val(0);
            $('#Count3').val(0);
            $('#ID').val(-1);
            _Context.id = -1;
        }
    }
    $("#ServiceName").blur(function () {
        // se_id, sid_id
        var me = $('#ServiceName');
        var barcode = $(this).val();
        var sID = $('#StoreServiceID').val(); // StoreServiceID
        if (barcode.length > 0 && sID == '') {
            // it is a barcode
            barcode = fa2En(barcode);
            if (!checkServiceBarCode(me, barcode)) {
                if (!checkServiceVariateBarCode(me, barcode)) {
                    $(me).val('');
                    setTimeout(function () { $(me).focus(); }, 10);
                } else {
                    setTimeout(function () {
                        if ($('#ExpireDate').val() == '') {
                            me.focus();
                            me.select();
                        } else
                        {
                            $('#Count11').focus();
                        }
                    }, 10);
                }
            } else {
                setTimeout(function () {
                    if ($('#ExpireDate').val() == '') {
                        me.focus();
                        me.select();
                    } else {
                        $('#Count11').focus();
                    }
                }, 10);
            }
        }
    });
    function checkServiceBarCode(me, barcode) { // 01 06260154699213 21 12960030242921255153 17 220406 10 20003 // 01062601546992132112960030242921255153172204061020003
        var eDate = -1
        if (barcode.length > 40) {
            eDate = '20' + barcode.substring(40, 44)
            barcode = barcode.substring(3, 16);
        }
        var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=storeservicesbarcodeautodrugstore&BuyerID=-1&StoreID=' + $('#StoreID').val() + '&EDate=' + eDate + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (row == null) {
            _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=storeservicesbarcodeautodrugstore&BuyerID=-1&StoreID=' + $('#StoreID').val() + '&EDate=-1' + appendTime();
            row = getServerValues(_autourl + "&q=" + barcode);
            if (!row) {
                return false;
            }
            if (row && row.length && row.length > 10) {
                // setServiceData(me, row);
                me.val(row[1]);
            }
        }
        else
        {

            if (row && row.length && row.length > 10) {
                me.val(row[1]);
                setServiceData(me, row);
                return true;
            }
        }
        return true;
    }
    function checkServiceVariateBarCode(me, barcode) {
        var eDate = -1
        if (barcode.length > 40) {
            eDate = '20' + barcode.substring(40, 44)
            barcode = barcode.substring(3, 16);
        }
        var table = $("#tableItems");
        var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=storeservicesvariatebarcodeautodrugstore&BuyerID=-1&StoreID=' + $('#StoreID').val() + '&EDate=' + eDate + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (row == null)
        {
            _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=storeservicesvariatebarcodeautodrugstore&BuyerID=-1&StoreID=' + $('#StoreID').val() + '&EDate=-1' + appendTime();
            row = getServerValues(_autourl + "&q=" + barcode);
            if (!row) {
                return false;
            }
            if (row && row.length && row.length > 10) {
                me.val(row[1]);
            }
        }
        else {

            if (row && row.length && row.length > 10) {
                me.val(row[1]);
                setServiceData(me, row);
                return true;
            }
        }
        return true;
    }
    //}
    dateSelect('.dateSelect');
    insertValidation();
    commaInputsSet();
    makeChosen();
}