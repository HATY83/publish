/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-04: file created
*/
function view_doctorturn() {

    //startup code
    dateSelect('.dateSelect');
    setValue('#Gender');
    setValue('#InsuranceType');
    setValue('#Status');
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
    var dayId = toInt($('#StoreUserWorkScheduleDayID').val(), -1);
    var hourId = toInt($('#StoreUserWorkScheduleDayHourID').val(), -1);
    var lastTime = '';
    if (hourId > 0) {
        lastTime = getServerValue('getthelastshifttime',
            'DoctorTurn',
            '&StoreUserWorkScheduleDayID=-1&StoreUserWorkScheduleDayHourID=' + hourId);
    } else if (dayId > 0) {
        lastTime = getServerValue('getthelastshifttime', 'DoctorTurn', '&StoreUserWorkScheduleDayHourID=-1&StoreUserWorkScheduleDayID=' + dayId);
    }
    if (lastTime != null && lastTime.length > 0)
        $('#TheLastTimeOfShift').val(lastTime);

    var status = toInt($('#Status').val(), -1);
    if (status === 1) {
        var mainPrice = getUserSettings('TurnPrice', _Context.userID);
        var prePrice = getUserSettings('TurnPrePrice', _Context.userID);
        $('#Price').val(toFloat(mainPrice, 0.0).toFixed(_Context.decimalPoints));
        $('#PrePrice').val(toFloat(prePrice, 0.0).toFixed(_Context.decimalPoints));
    }
    $("#DefSms")
        .click(function () {
            var visitNeededTime = getUserSettings('VisitNeededTime', _Context.userID);
            var theLastTime = $('#TheLastTimeOfShift').val();
            var storeUserWorkScheduleDayName = $('#StoreUserWorkScheduleDayName').val();
            var vendorName = $('#VendorName').val();
            var nextTime = "00:00";
            if (theLastTime === "" || typeof (theLastTime) === "undefined") {
                theLastTime = $('#MainHour').val();
            }
            var time = new Date("1990-12-21T" + theLastTime);
            var time2 = new Date(time.getTime() + visitNeededTime * 60000);
            nextTime = time2.toTimeString().substring(0, 5);
            var defSms = Lang.YourTurnHasBeenReserved +
                storeUserWorkScheduleDayName +
                Lang.Hourse +
                " " +
                nextTime +
                " " +
                Lang.InOffice +
                vendorName +
                Lang.ReferTo;
            $("#SmsBody").val(defSms);
        });
    insertValidation('#subDetailForm');
    commaInputs('#subDetailForm');
}