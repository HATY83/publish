/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    1402-09-20: file created
*/
function view_storeservicedefsimple() {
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

    insertValidation();

    $('#StoreLayoutName').focus();
    if (mID == -1)
        $('#ServiceName').focus();

    if (mID == -1) {
        $('#Income,#Outcome').attr('readonly', null);
    }
    if (_options.dateType == 'fa')
        $('#ExpireDate').val('1490/01/01')
    else
        $('#ExpireDate').val('21/03/2111')

    $('#ExpireDate').blur(function () {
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