/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />
function view_storeuserworkscheduledays() {

    $('#visitDate').blur(function() {
        var date = $(this).val();
        if (date) {
            var ok = getServerValue('checkstoreuserworkscheduledaterange', 'StoreUserWorkSchedule', '&StoreUserWorkScheduleID=' + $('#StoreUserWorkScheduleID').val() + '&VisitDate=' + date);
            if (ok == 0) {
                alert(Lang.VisitDateMsg);
                $(this).val('');
            } else if (ok == 2) {
                alert(Lang.RepeatVisitDateMsg);
                $(this).val('');
            }
        }
    });
    //----------------
    // startup code
    //------------------
    var storeUserWorkScheduleName = ' - ' + getServerValue('getstoreuserworkscheduletitle', 'StoreUserWorkSchedule', '&ID=' + $('#StoreUserWorkScheduleID').val());
    $('#Title').text(Lang.SetupWorkScheduleDays + storeUserWorkScheduleName);
    setValue('#Weekdays');
    mID = toInt($('#MasterID').val(), -1);
    insertValidation('#subDetailForm');
    var url = 'get.aspx?op=Auto&table=StoreUserWorkScheduleDays&qd=storeuserworkscheduledaysauto&StoreUserWorkScheduleID=' + $('#StoreUserWorkScheduleID').val() + appendTime();
    autoComplete('StoreUserWorkScheduleDays', 'storeuserworkscheduledaysauto', '#RepeatPaternDate', '#RepeatPaternDateID', null, null, null, null, url);

    dateSelect('.dateSelect');
    setChecked("#ShowOnWebSite");

    //$('#ScheduleTable').DataTable();
}