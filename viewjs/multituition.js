/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-19: file created
*/
function view_multituition() {
    var mID = -1, cnt = 0;
    //--------------
    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]);
    }

    function addInstallment(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '" >' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.FromDate + '">'
            + '<input type="hidden" id="i_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" name="FromDate' + cnt + '" id="fd_' + cnt + '" value="' + getNodeVal(node, "FromDate")
            + '" class="dateSelect fromdate form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.ToDate + '">'
            + '<input type="text" name="ToDate' + cnt + '" id="td_' + cnt + '" value="' + getNodeVal(node, "ToDate")
            + '" class="dateSelect todate form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center action-remove hidden">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removeinstallment" id="ri_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    function removeInstallment(id) {
        var $who = $("#" + id)
        id = id.substring(3); // ri_1  -->  1
        $('#fd_' + id).val("");
        $('#td_' + id).val("");
        $who.parent().parent().remove();
        Growl.Notice(Lang.DeletedSuccessfully);
    }

    function installmentStart() {
        var table = $('#tableInstallment');
        var firstdate = $('#DateOfFirstInstallment').val();
        var num = $('#InstallmentNum').val();
        var counter = cnt;

        if (cnt > 0) {
            if (num <= (cnt - 1)) {
                for (var i = 1; i <= counter - num; i++) {
                    removeInstallment("ri_" + (cnt - 1))
                    cnt = cnt - 1;
                }
                return;
            }
        }
        if (!firstdate) {
            alert(Lang.LoanJsEM2);
            return;
        }

        var fromDate = firstdate;
        var toDate = firstdate;
        var DayCounter = 0;
        DayCounter = cnt * 30

        deadlineInstallment = toInt($('#DeadlineInstallment').val(), 0);

        if (_options.dateType == 'fa') {

            for (var i = 1; i <= (num - counter); i++) {
                $('tr:last', table).after(addInstallment(null));
                var lastRow = $('tr:last', table);
                dateSelect('#tableInstallment tr:last .dateSelect');
                if (i == 1 && cnt == 1) {
                    toDate = getServerValue('adddaytoshamsidate', '', '&Day=' + deadlineInstallment +'&ShamsiDate=' + firstdate)
                    $('tr:last .fromdate', table).val(fromDate);
                    $('tr:last .todate', table).val(toDate);
                } else {

                    fromDate = getServerValue('adddaytoshamsidate', '', '&Day=' + DayCounter + '&ShamsiDate=' + firstdate)
                    toDate = getServerValue('adddaytoshamsidate', '', '&Day=' + (DayCounter + deadlineInstallment) + '&ShamsiDate=' + firstdate)
                    $('tr:last .fromdate', table).val(fromDate);
                    $('tr:last .todate', table).val(toDate)

                }
                DayCounter += 30;
            }
        }
        else {
            var fromDateArray, toDateArray;
            var firstdateArray = firstdate.split('/');
            firstdate = firstdateArray[2] + '-' + firstdateArray[1] + '-' + firstdateArray[0];
            for (var i = 1; i <= (num - counter); i++) {
                $('tr:last', table).after(addInstallment(null));
                var lastRow = $('tr:last', table);
                dateSelect('#tableInstallment tr:last .dateSelect');
                if (i == 1 && cnt == 1) {
                    toDateArray = (getServerValue('adddaytomiladidate', '', '&Day=' + deadlineInstallment +'&MiladiDate=' + firstdate)).split('-');
                    toDate = toDateArray[2] + '/' + toDateArray[1] + '/' + toDateArray[0]
                    $('tr:last .fromdate', table).val(fromDate);
                    $('tr:last .todate', table).val(toDate);
                } else {

                    fromDateArray = (getServerValue('adddaytomiladidate', '', '&Day=' + DayCounter + '&MiladiDate=' + firstdate)).split('-');
                    fromDate = fromDateArray[2] + '/' + fromDateArray[1] + '/' + fromDateArray[0];
                    toDateArray = (getServerValue('adddaytomiladidate', '', '&Day=' + (DayCounter + deadlineInstallment) + '&MiladiDate=' + firstdate)).split('-');
                    toDate = toDateArray[2] + '/' + toDateArray[1] + '/' + toDateArray[0];
                    $('tr:last .fromdate', table).val(fromDate);
                    $('tr:last .todate', table).val(toDate);

                }
                DayCounter += 30;
            }
        }
    };

    // -----------------------------
    // startup code
    // ------------------------------

    var mID = toInt($('#ID').val(), -1);
    autoComplete('PersonnelGroup', 'personnelgroupauto', "#PersonnelGroupName", "#PersonnelGroupID", autoPostPack);

    dateSelect('.dateSelect');
    if ($("#LoanDate").val() == '')
        $("#LoanDate").val(_Context.today);

    $('#InstallmentNum').blur(function () {
        installmentStart();
    })


    commaInputs();
    monetaryInputsSet();
    insertValidation();
}