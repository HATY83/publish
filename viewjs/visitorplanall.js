/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-04: file created
*/
function view_visitorplanall() {

    //startup code

    function getCalendar(parameters) {
        var holiDays = [], visitorPlanDays = [], SDate, EDate;

        var holiDaysXml = fillTable("get.aspx?op=GetXml&qd=holidays", null, null);
        $(holiDaysXml).find("R").each(function () {
            var node = $(this);
            holiDays.push(getNodeVal(node, 'Date'));
        });

        var visitorPlanDaysXml = fillTable("get.aspx?op=GetXml&qd=visitorplandays1&VisitorPlanID=" + $('#ID').val(), null, null);
        $(visitorPlanDaysXml).find("R").each(function () {
            var node = $(this);
            visitorPlanDays.push(getNodeVal(node, 'VisitDate'));
        });

        SDate = $('#StartDate').val();
        EDate = $('#EndDate').val();
        SDate = SDate.split('/');
        EDate = EDate.split('/');


        // reverse date
        for (h = 0; h < holiDays.length; h++) {
            var holiDay = holiDays[h];
            if (holiDay && holiDay != "") {
                holiDay = holiDay.split('/');
                if (_options.dateType != "fa") {
                    var hx = holiDay[0];
                    holiDay[0] = holiDay[2];
                    holiDay[2] = hx;
                }

                holiDay[1] = removeZeroInDateString(holiDay[1]);
                holiDay[2] = removeZeroInDateString(holiDay[2]);
                holiDays[h] = holiDay[0] + "/" + holiDay[1] + "/" + holiDay[2];;
            }
        }

        for (v = 0; v < visitorPlanDays.length; v++) {
            var visitorPlanDay = visitorPlanDays[v];
            if (visitorPlanDay && visitorPlanDay != "") {
                visitorPlanDay = visitorPlanDay.split('/');
                if (_options.dateType != "fa") {
                    var vx = visitorPlanDay[0];
                    visitorPlanDay[0] = visitorPlanDay[2];
                    visitorPlanDay[2] = vx;
                }

                visitorPlanDay[1] = removeZeroInDateString(visitorPlanDay[1]);
                visitorPlanDay[2] = removeZeroInDateString(visitorPlanDay[2]);
                visitorPlanDays[v] = visitorPlanDay[0] + "/" + visitorPlanDay[1] + "/" + visitorPlanDay[2];
            }
        }
        if (_options.dateType != "fa") {

            var sx = SDate[0];
            SDate[0] = SDate[2];
            SDate[2] = sx;

            var ex = EDate[0];
            EDate[0] = EDate[2];
            EDate[2] = ex;
        }



        SDate[1] = removeZeroInDateString(SDate[1]);
        SDate[2] = removeZeroInDateString(SDate[2]);
        EDate[1] = removeZeroInDateString(EDate[1]);
        EDate[2] = removeZeroInDateString(EDate[2]);

        if (_options.dateType != "fa") {
            visitorRefreshDatePickerGregorian(holiDays, visitorPlanDays, 0, 0, 0, SDate, EDate);
        } else {
            visitorRefreshDatePicker(holiDays, visitorPlanDays, 0, 0, 0, SDate, EDate);
        }
        //if (SDate[0] !== EDate[0]) {
        //    visitorRefreshDatePicker(holiDays, visitorPlanDays, EDate[0], 0, 0, SDate, EDate);
        //}
        $('.cancel').hide();

    }

    if ($('#StartDate').val() && $('#EndDate').val()) {
        getCalendar();
    }
        
    if (_options.dateType == "fa") {
        m = moment(_Context.today, 'jYYYY/jM/jD');
        m.add(1, 'day');
        m.locale('fa');
        $("#StartDate").val(m.format('YYYY/MM/DD'));
    } else {
        m = moment(_Context.today, 'DD/MM/YYYY');
        m.add(1, 'day');
        m.locale('en');
        $("#StartDate").val(m.format('DD/MM/YYYY'));
    }
    
    var vpdQuery = "visitorplandyasauto";
    if (_options.dateType != "fa") {
         vpdQuery = "visitorplandyasautogregorian";
    }

    dateSelect('.dateSelect');

    insertValidation('#subDetailForm');

    $('.dateSelect').focus();
    $('#VisitorName').focus();

    var cnt = 0;

    jQuery("#RepeatPaternDate").blur(function () {
        if ($("#RepeatPaternDate").val().length < 1)
            $("#tabGroups").hide();
    });

    var url = 'get.aspx?op=Auto&table=VisitorPlanDays&qd=' + vpdQuery + '&VisitorPlanID=' + $('#ID').val() + appendTime();
    autoComplete('VisitorPlanDays', vpdQuery, '#RepeatPaternDate', '#RepeatPaternDateID',
        function (event, data, formatted) {
            cnt = 0;
            $("#tableGroup tr").remove();
            $("#tabGroups").show();
            fillTable("get.aspx?op=GetXml&qd=dailycustomers&VisitorPlanDaysID=" + data[0], '#tableGroup', addGroup);
            
        }, null, null, null, url);

    function addGroup(node) {

        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt + 1)
            + '</td>';

        row += '<td data-th="' + Lang.FirstGroup + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" readonly="readonly" id="fg_' + cnt + '" name="FGroupingName" value="'
            + getNodeVal(node, "FGroupingName") + '" class="fgroupingname form-control input-sm" />'
            + '<input type="hidden" id="fgid_' + cnt + '" name="FGroupingID" value="' + getNodeVal(node, "FGroupingID") + '" class="fgroupingid" />'
            + '</td>';

        row += '<td data-th="' + Lang.SecondGroup + '">'
            + '<input type="text" readonly="readonly" id="sg_' + cnt + '" name="SGroupingName" placeholder="' + Lang.SGroupingNamePlaceHolder + '" value="'
            + getNodeVal(node, "SGroupingName") + '" class="sgroupingname form-control input-sm" />'
            + '<input type="hidden" id="sgid_' + cnt + '" name="SGroupingID" value="' + getNodeVal(node, "SGroupingID") + '" class="sgroupingid" />'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    $('#WorkingDays').change(function () {
        if (this.checked) {
            $('#Saturday').attr('checked', true)
            $('#Sunday').attr('checked', true)
            $('#Monday').attr('checked', true)
            $('#Tuesday').attr('checked', true)
            $('#Wednesday').attr('checked', true)
            $('#Thursday').attr('checked', true)
            $('#Friday').attr('checked', false)
        } else {
            $('#Saturday').attr('checked', false)
            $('#Sunday').attr('checked', false)
            $('#Monday').attr('checked', false)
            $('#Tuesday').attr('checked', false)
            $('#Wednesday').attr('checked', false)
            $('#Thursday').attr('checked', false)
        }
    });

    $('#Saturday').change(function () {
        if (allWorkingDayChecked()) {
            $('#WorkingDays').attr('checked', true)
        } else {
            $('#WorkingDays').attr('checked', false)
        }
    });
    $('#Sunday').change(function () {
        if (allWorkingDayChecked()) {
            $('#WorkingDays').attr('checked', true)
        } else {
            $('#WorkingDays').attr('checked', false)
        }
    });
    $('#Monday').change(function () {
        if (allWorkingDayChecked()) {
            $('#WorkingDays').attr('checked', true)
        } else {
            $('#WorkingDays').attr('checked', false)
        }
    });
    $('#Tuesday').change(function () {
        if (allWorkingDayChecked()) {
            $('#WorkingDays').attr('checked', true)
        } else {
            $('#WorkingDays').attr('checked', false)
        }
    });
    $('#Wednesday').change(function () {
        if (allWorkingDayChecked()) {
            $('#WorkingDays').attr('checked', true)
        } else {
            $('#WorkingDays').attr('checked', false)
        }
    });
    $('#Thursday').change(function () {
        if (allWorkingDayChecked()) {
            $('#WorkingDays').attr('checked', true)
        } else {
            $('#WorkingDays').attr('checked', false)
        }
    });
    $('#Friday').change(function () {
        if (this.checked) {
            $('#WorkingDays').attr('checked', false)
        } else {
            if (allWorkingDayChecked()) {
                $('#WorkingDays').attr('checked', true)
            }
        }
    });

    function allWorkingDayChecked() {
        if ($("#Saturday").is(':checked') &&
            $("#Sunday").is(':checked') &&
            $("#Monday").is(':checked') &&
            $("#Tuesday").is(':checked') &&
            $("#Wednesday").is(':checked') &&
            $("#Thursday").is(':checked'))
            return true;
        else
            return false;
    }

    $('#SaveTest').click(function (event, parameter) {

        if (!$("#Saturday").is(':checked') &&
            !$("#Sunday").is(':checked') &&
            !$("#Monday").is(':checked') &&
            !$("#Tuesday").is(':checked') &&
            !$("#Wednesday").is(':checked') &&
            !$("#Thursday").is(':checked') &&
            !$("#Friday").is(':checked')) {
            Growl.Warn(Lang.SelectAtleastOneDay, 2500);
            return;
        }

        var dateList = new Array();
        var start, end;

        debugger;
        if (_options.dateType == "fa") {
            userDate = moment($('#StartDate').val(), 'jYYYY/jM/jD');
            today = moment(_Context.today, 'jYYYY/jM/jD');
            today.add(1, 'day');
            if (userDate.isBefore(today)) {
                today.locale('fa');
                $("#StartDate").val(today.format('YYYY/MM/DD'));
            }
        } else {
            userDate = moment($('#StartDate').val(), 'DD/MM/YYYY');
            today = moment(_Context.today, 'DD/MM/YYYY');
            today.add(1, 'day');
            if (userDate.isBefore(today)) {
                today.locale('en');
                $("#StartDate").val(today.format('DD/MM/YYYY'));
            }
        }

        if (_options.dateType == "fa") {
            start = moment.from($('#StartDate').val(), 'fa', 'YYYY/MM/DD')
                .format('YYYY-MM-DD');
            end = moment.from($('#EndDate').val(), 'fa', 'YYYY/MM/DD')
                .format('YYYY-MM-DD');
        } else {
            var temp = $('#StartDate').val().split("/");
            start = temp[2] + "/" + temp[1] + "/" + temp[0];
            temp = $('#EndDate').val().split("/");
            end = temp[2] + "/" + temp[1] + "/" + temp[0];

        }
        if ($('#Saturday').attr('checked')) {
            sat = getdayBetweenDates(start, end, 6);
            dateList.push.apply(dateList, sat);
        }
        if ($('#Sunday').attr('checked')) {
            sun = getdayBetweenDates(start, end, 0);
            dateList.push.apply(dateList, sun);
        }
        if ($('#Monday').attr('checked')) {
            mon = getdayBetweenDates(start, end, 1);
            dateList.push.apply(dateList, mon);
        }
        if ($('#Tuesday').attr('checked')) {
            tue = getdayBetweenDates(start, end, 2);
            dateList.push.apply(dateList, tue);
        }
        if ($('#Wednesday').attr('checked')) {
            wed = getdayBetweenDates(start, end, 3);
            dateList.push.apply(dateList, wed);
        }
        if ($('#Thursday').attr('checked')) {
            thu = getdayBetweenDates(start, end, 4);
            dateList.push.apply(dateList, thu);
        }
        if ($('#Friday').attr('checked')) {
            fri = getdayBetweenDates(start, end, 5);
            dateList.push.apply(dateList, fri);
        }

        dateLength = dateList.length;
        if (dateLength == 0) {
            Growl.Error(Lang.StartDateGreaterThanToday + '<br/>' + Lang.EndDateGreaterThanStartDate, 5000);
            return;
        }

        $('#myProgress').show();
        $("#btns").children().attr("disabled", "disabled");
        $("#calendar").hide();
        $("#tabGroups").hide()

        var elem = document.getElementById("myBar");

        var blob = new Blob([
            document.querySelector('#worker1').textContent
        ], { type: "text/javascript" })

        var worker = new Worker(window.URL.createObjectURL(blob));
        worker.onmessage = function (e) {
            elem.style.width = (e.data + 1) * 100 / dateLength + "%";
            elem.innerHTML = Math.round((e.data + 1) * 100 / dateLength) + "%";
            if (e.data + 1 == dateLength) {
                var id = $('#ID').val();
                $('.cancel').click();
                editAllme(id);
            }
        }
        temp = new URL(window.location.href);
        _url = temp.origin + '/' + temp.pathname.split('/')[1] + '/';
        var del = parameter === 'delete' ? true : false;
        worker.postMessage({ list: dateList, ID: $('#ID').val(), RPD: $('#RepeatPaternDateID').val(), url: _url, delete: del });
    });

    $('#DeleteTest').click(function () {
        $('#SaveTest').trigger('click', 'delete');
    });

    $('#Close').click(function () {
        $('.cancel').click();
    });


    function getdayBetweenDates(startDate, endDate, dayOfWeek) {
        const listDates = [];
        const start = new Date(startDate);
        const end = new Date(endDate);
        while (start <= end) {
            if (start.getDay() === dayOfWeek) {
                if (_options.dateType == "fa") {
                    listDates.push(moment(start, 'YYYY-MM-DD')
                        .locale('fa')
                        .format('YYYY/MM/DD'))
                } else {
                    listDates.push(moment(start).format("DD-MM-YYYY"));
                }
            }
            start.setDate(start.getDate() + 1);
        }

        return listDates.map(function (e) {
            return { 'date': e, 'weekday': dayOfWeek }
        });
    }
}