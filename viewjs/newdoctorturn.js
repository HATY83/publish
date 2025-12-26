/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-04: file created
*/
function view_newdoctorturn() {

    //startup code
    $('#Code').focus();
    setTimeout(function() {
        $('#StoreUserWorkScheduleDayName').focus();
    }, 20);
    dateSelect('.dateSelect');
    //$('#TurnTime').val('00:00');
    $('#TurnTime').timeEntry({ spinnerImage: 'img/timeentry/spinnerDefault.png', spinnerSize: [20, 20, 0] }); //برای نمایش آیکون مربوط به ساعت
    $('#TurnTime').blur(function () {
        if ($(this).val() !== "") {
            var time = fa2EnNumber($(this).val());
            if (timeValidation(time)) {
                $(this).val(timeCorrectFormat(time));
            } else {
                $(this).val("");
                Growl.Error(Lang.TimeErrorMsg, 4000);
            }
        }
    });
    var url = 'get.aspx?op=Auto&table=StoreUserWorkScheduleDays&qd=storeuserworkscheduledaysauto2' + appendTime();
    autoComplete('StoreUserWorkScheduleDays', 'storeuserworkscheduledaysauto2', '#StoreUserWorkScheduleDayName', '#StoreUserWorkScheduleDayID'
        , function (event, data, formatted) {
            var shiftId = getServerValue('checkstoreuserworkscheduledayexist',
                'StoreUserWorkScheduleDayHours',
                '&StoreUSerWorkScheduleDayID=' + data[0]);
            if (toInt(shiftId, -1) > 0) {
                $('#StoreUserWorkScheduleDayHourName').addClass('validate[required]');
                $('#StoreUserWorkScheduleDayHourName').val('');
                $('#StoreUserWorkScheduleDayHourID').val('');
                var url2 =
                    'get.aspx?op=Auto&table=StoreUserWorkScheduleDayHours&qd=storeuserworkscheduledayhoursauto&StoreUserWorkScheduleDayID=' + data[0] + appendTime();
                autoComplete('StoreUserWorkScheduleDayHours',
                    'storeuserworkscheduledayhoursauto',
                    '#StoreUserWorkScheduleDayHourName',
                    '#StoreUserWorkScheduleDayHourID',
                    null,
                    null,
                    null,
                    null,
                    url2);
            } else {
                $('#StoreUserWorkScheduleDayHourName').val('');
                $('#StoreUserWorkScheduleDayHourID').val('');
                $('#StoreUserWorkScheduleDayHourName').unautocomplete();
                $('#StoreUserWorkScheduleDayHourName').removeClass('validate[required]');
            }

        }, null, null, null, url);

   // setChecked('.referral');


    //setValue('#Gender');
    //setValue('#InsuranceType');
    //setValue('#Status');
    //var id = toInt($('#Status').val(), -1);

    //if (id === 1) {
    //    var mainPrice = getUserSettings('TurnPrice', _Context.userID);
    //    var prePrice = getUserSettings('TurnPrePrice', _Context.userID);
    //    $('#Price').val(toFloat(mainPrice, 0.0).toFixed(_Context.decimalPoints));
    //    $('#PrePrice').val(toFloat(prePrice, 0.0).toFixed(_Context.decimalPoints));
    //}
    insertValidation('#subDetailForm');
    commaInputs('#subDetailForm');
}