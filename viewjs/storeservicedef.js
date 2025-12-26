/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-08: bindStoreServices added
    92-11-05: file created
*/
function view_storeservicedef() {
    var mID = -1;
   
    function bindStoreServices() {
        var _url = 'service.asmx/GetQueryList?table=StoreServices&qd=storeservices&StoreServiceDefID=' + mID + "&StoreID=" + $('#StoreID').val() + appendTime();
        $("#flexiItems").flexigrid(getFlexiOptions(_url, [
            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
            { display: Lang.ExpirationDate, name: 'ExpireDate', sortable: true, css_class: 'date-cell' },
            { display: Lang.ExpirationDateGregorian, name: 'ExpireDateGregorian', css_class: 'date-cell', sortable: true },
            { display: Lang.Input, name: 'Income', sortable: true, css_class: 'width-250' },
            { display: Lang.Output, name: 'Outcome', sortable: true },
            { display: Lang.Cardex, name: 'Cardex', sortable: false, process: function (celDiv, id) { cardexLink(celDiv, id); }, css_class: 'action-cell' }
        ]));
    }
    function cardexLink(celDiv, id) {
        $(celDiv).html(Lang.Cardex).click(function () {
            var store = $('#StoresTitle').val();
            var storeservice = $('#ServiceName').val();
            var _url = 'get.aspx?op=GetHtml&table=Cardex&view=cardex&SSDefID=' + $('#ID').val() + '&StoreTitle=' + store + '&StoreServiceName=' + storeservice + '&SSID=' + id + '&PerStoreService=1' + appendTime();
            showPopup(_url, function (v, m, f) {
                if (v == "Print")
                    return generalPrint(v, m, f, '#detailForm');
                return true;
            }, getCloseAndPrintButtons());
        });
    }
    // ------------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#ID').val(), -1);
    if (mID == -1)
        autoCompleteFree('ServicePrice', 'servicepriceauto', '#ServiceName', '#ServicePriceID');
    else
        $('#ServiceName').attr('readonly', 'readonly');
    var more = 'StoreID=' + $("#StoreID").val();
    autoComplete('StoreLayout', 'storlayoutauto', '#StoreLayoutName', '#StoreLayoutID', null, null, null, more, null);

    bindStoreServices();
    insertValidation();

    $('#StoreLayoutName').focus();
    if (mID == -1)
    $('#ServiceName').focus();

    if (mID == -1)
    {
        $('#Income,#Outcome').attr('readonly', null);
    }
    //check in insert query
    //$('#ServiceName').blur(function () { 
    //    if (mID <= 0) {
    //        var ok = getServerValue('checkservicepriceinstore', 'StoreServiceDef', '&ServicePriceID=' + $('#ServicePriceID').val() + '&StoreID=' + $('#StoreID').val());
    //        if (ok == 1) {
    //            Growl.Error(Lang.StoreServiceDefMsg, 3000);
    //            $('#ServiceName').val('');
    //            $('#ServicePriceID').val('');
    //        }
    //    }
    //});
    if (_options.dateType == 'fa') 
        $('#ManualExpireDate').val('1490/01/01')
    else
        $('#ManualExpireDate').val('21/03/2111')

    $('#ManualExpireDate').blur(function () {
        if (_options.dateType == 'fa') {
            var expireDate = $(this).val();
            if (expireDate.length >= 8 || expireDate.length == 6) {
                var year = expireDate.substring(0, 4);
                if (toInt(year, 0) > 1490) {
                    if (expireDate.indexOf('/') > 0) {
                        if (expireDate.length != 10) {
                            Growl.Error(Lang.DateFormatErrorMsg, 5000)
                            $(this).val('');
                            $(this).focus();
                            return;
                        }

                    } else {
                        if (expireDate.length != 8) {
                            if (expireDate.length == 6) //202212
                            {
                                expireDate = expireDate + '28' // add day
                            } else {
                                Growl.Error(Lang.DateFormatErrorMsg, 5000)
                                $(this).val('');
                                $(this).focus();
                                return;
                            }
                        }
                        else {
                            var expireDate = "20" + expireDate.substring(2).match(/.{1,2}/g).join('/');
                        }
                    }
                    var val = getServerValue('getshamsidate',
                        'Purchase',
                        '&GregorianDate=' + expireDate);
                    $(this).val(val);
                }
            } else if (expireDate.length >= 1) {
                Growl.Error(Lang.DateFormatErrorMsg, 5000)
                $(this).val('');
                $(this).focus();
                return;
            }
        }
    });

    dateSelect('.dateSelect');
}