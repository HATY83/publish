/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-23: file created
*/
function view_customs() {

    // ------------------------------
    // startup code
    // ------------------------------
    var mID = toInt($('#MasterID').val(), -1);
    $('#Comments').focus();
    if (mID <= 0) {
        $('.dynamicinput').addClass('validate[required]');
        $('#Date').val(_Context.today)
        var todayIndex = getServerValue('getpersiondayofweekindex');
        if (todayIndex)
            $('#DayOfWeek').attr('v', todayIndex);
        setTimeout(function () {
            $('#ConvoyName').focus();
        }, 200)
        $('#CreateNewCustomsItem').addClass('hidden');
        $('#TableDiv').addClass('hidden');
        $('.outcome').addClass('hidden');
    }
    else {
        var isOutput = toInt($('#Output').val(), 0);
        if (isOutput == 1) {
            $('.income').addClass('hidden');
            $('#AddCustomsItemDiv').addClass('hidden');
            $('#AddCustomsItemDiv2').addClass('hidden');
            $('.popupTitle').html(Lang.OutputRegistration);
            if ($('#DistinationName').val() == '')
                setTimeout(function () {
                    $('#ExitAgent').focus()
                }, 200)
        }
        else {
            $('#CreateNewCustomsItem').removeClass('hidden');
            $('#TableDiv').removeClass('hidden');
            setTimeout(function () {
                $('#GName').focus();
            }, 200)
            $('.outcome').addClass('hidden');
        }
    }

    function autoResaultformat(data) {
        return '<div class="autocomplete-item">'
            + '<div class="name customslable" >' + data[1] + '</div ></div >';
    }

    autoCompleteNoBlur('CustomsItem', 'customssampleauto', '#SName', null, null, autoResaultformat);
    //autoCompleteNoBlur('CustomsItem', 'customssamplegroupauto', '#GName', null, null, autoResaultformat);
    autoComplete('ServiceType', 'servicetypeauto', '#GName', '#GroupID', null, autoResaultformat);
    autoCompleteNoBlur('Customs', 'customsproducingcountryauto', '#ProducingCountry', null, null, autoResaultformat);
    autoCompleteNoBlur('Customs', 'customsdriverauto', '#DriverName', null, null, autoResaultformat);
    //autoCompleteNoBlur('Customs', 'customspilevarauto', '#PilevarName', null, null, autoResaultformat);
    var autourl = 'get.aspx?op=Auto&table=Personnel&qd=personnelcustomsauto&PersonnelGroupCode=1' + appendTime();
    autoComplete('Personnel', 'personnelcustomsauto', '#PilevarName', '#PilevarID', null, autoResaultformat, null, null, autourl);
    autoCompleteNoBlur('Customs', 'customscompanyauto', '#CompanyName', null, null, autoResaultformat);
    autoCompleteNoBlur('Customs', 'customsdistinationauto', '#DistinationName', null, null, autoResaultformat);
    autoCompleteNoBlur('Customs', 'customscarnoauto', '#CarNo', null, null, autoResaultformat);
    autoCompleteNoBlur('Customs', 'customsconvoyauto', '#ConvoyName', null, null, autoResaultformat);
    autoCompleteNoBlur('Customs', 'customssamplenoauto', '#SampleNo', null, null, autoResaultformat);
    //autoCompleteNoBlur('Customs', 'customsexitagentauto', '#ExitAgent', null, null, autoResaultformat);
    autourl = 'get.aspx?op=Auto&table=Personnel&qd=personnelcustomsauto&PersonnelGroupCode=2' + appendTime();
    autoComplete('Personnel', 'personnelcustomsauto', '#ExitAgent', '#ExitAgentID', null, autoResaultformat, null, null, autourl);

    setValue('#DayOfWeek');
    dateSelect('.dateSelect');
    setChecked('#MultiCar');

    function checkMultiCar() {
        if ($('#MultiCar').is(":checked")) {
            $('#MultiCarTableDiv').show();
            $('.noonmulticar').hide();
            $('.noonmulticar').find('input').val('');
            $('.addmulticar').click();
        }
        else {
            $('#MultiCarTableDiv').hide();
            $('.noonmulticar').show();
            $('.mcdrivername').val('');
        }
        $('#MultiCar').click(function () {
            if ($(this).is(":checked")) {
                $('#MultiCarTableDiv').show();
                $('.noonmulticar').hide();
                $('.noonmulticar').find('input').val('');
                $('.addmulticar').click();
            }
            else {
                $('#MultiCarTableDiv').hide();
                $('.noonmulticar').show();
                $('.mcdrivername').val('');
            }
        });
    }

    checkMultiCar();

    var cnt = 0, cnt1 = 0;
    function addRow(node) {
        var parentId = toInt(getNodeVal(node, "ParentID", -1), 0);
        var hasChild = toInt(getNodeVal(node, "HasChild", -1), 0);

        var row = '<tr class="datarow">';
        if (parentId <= 0)
        {
            row = '<tr class="datarow customsparentrow">';
        }
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt + 1)
            + '</td>';

        row += '<td data-th="' + Lang.SamplesNo + '" calss="center">'
            + '<input type="hidden" id="ciid_' + cnt + '" name="CItemID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="hidden" id="cipid_' + cnt + '" name="ParentID" value="' + parentId + '" />'
            + '<input type="hidden" id="sn_' + cnt + '" name="SamplesNo" value="' + getNodeVal(node, "SamplesNo") + '" class="samplesno form-control input-sm"/>'
            + getNodeVal(node, "SamplesNo")
            + '</td>';

        row += '<td data-th="' + Lang.GroupName + '">'
            + '<input type="hidden" id="gname_' + cnt + '" name="GroupName" value="' + getNodeVal(node, "GroupNewName") + '" class="groupname form-control input-sm"/>'
            + getNodeVal(node, "GroupNewName")
            + '</td>';

        row += '<td data-th="' + Lang.SampleName + '">'
            + '<input type="hidden" id="sname_' + cnt + '" name="SampleName" value="' + getNodeVal(node, "SampleName") + '" class="samplename form-control input-sm"/>'
            + getNodeVal(node, "SampleName")
            + '</td>';

        row += '<td data-th="' + Lang.ExpirationDate + '">'
            + '<input type="hidden" id="ed_' + cnt + '" name="ExpirationDate" value="' + getNodeVal(node, "ExpirationDate") + '" class="expirationdate form-control input-sm align-center" />'
            + getNodeVal(node, "ExpirationDate")
            + '</td>';

        row += '<td data-th="' + Lang.ProducingDate + '">'
            + '<input type="hidden" id="pd_' + cnt + '" name="ProducingDate" value="' + getNodeVal(node, "ProducingDate") + '" class="producingdate form-control input-sm align-center" />'
            + getNodeVal(node, "ProducingDate")
            + '</td>';

        if (parentId <= 0) {
            row += '<td class="align-center action-add">'
                + '<a class="btn btn-success btn-xs btn-block btn-add additem" id="ai_' + cnt + '">'
                + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColAdd + ' </span>'
                + '<span class="glyphicon glyphicon-plus" aria-hidden="true"></span>'
                + '</a>'
                + '</td>';
        } else
        {
            row += '<td class="align-center action-add"></td>';
        }

        row += '<td class="align-center action-edit">'
            + '<a class="btn btn-warning btn-xs btn-block btn-edit edititem" id="ei_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColEdit + ' </span>'
            + '<span class="glyphicon glyphicon-edit" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';
        if (hasChild == 0) {
            row += '<td class="align-center action-remove">'
                + '<a class="btn btn-danger btn-xs btn-block btn-remove removeitem" id="ri_' + cnt + '">'
                + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
                + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
                + '</a>'
                + '</td>';
        }
        else
        {
            row += '<td class="align-center action-add"></td>';
        }
        row += '</tr>';
        cnt++;
        return row;
    }
    function addMultiCarRow(node) {
        var carNo = "";
        if (node == null) {
            if (cnt1 > 0)
            carNo = $('#mccno_' + (cnt1 - 1)).val();
        }
        else
        {
            carNo = getNodeVal(node, "MCCarNo");
        }

        var row = '<tr class="datarow">';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt1 + 1)
            + '</td>';

        row += '<td data-th="' + Lang.DriverName + '">'
            + '<input type="hidden" id="cmciid_' + cnt1 + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="mcdname_' + cnt1 + '" name="MCDriverName" value="' + getNodeVal(node, "MCDriverName") + '" class="mcdrivername form-control input-sm"/>'
            + '</td>';

        row += '<td data-th="' + Lang.CarNo + '">'
            + '<input type="text" id="mccno_' + cnt1 + '" name="MCCarNo" value="' + carNo + '" class="mccarno form-control input-sm"/>'
            + '</td>';

        row += '<td data-th="' + Lang.Weight + '">'
            //+ '<div class="input-group input-group-sm">'
            + '<div class="col-xs-6 col-sm-6 col-md-6 form-col-without-padding">'
            + '<input type="text" id="mcwKg_' + cnt1 + '" name="MCWeightKg" value="' + getNodeVal(node, "MCWeightKg") + '" placeholder="' + Lang.Kilogram +'" class="mcweightKg form-control input-sm align-center" />'
            + '</div>'
            + '<div class="col-xs-6 col-sm-6 col-md-6 form-col-without-padding">'
            + '<input type="text" id="mcwton_' + cnt1 + '" name="MCWeightTon" value="' + getNodeVal(node, "MCWeightTon") + '" placeholder="' + Lang.Ton +'" class="mcweightton form-control input-sm align-center" />'
            + '</div>'
            //+ '</div>'
            + '</td>';

        row += '<td class="align-center action-remove">'
                + '<a class="btn btn-danger btn-xs btn-block btn-remove removemulticaritem" id="ri_' + cnt1 + '">'
                + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
                + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
                + '</a>'
            + '</td>';

        row += '</tr>';
        cnt1++;
        return row;
    }
    $('.addmulticar').click(function () {
        var table = $(this).closest('table');
        var tableID = table.attr("id");
        $('tr:last', table).after(addMultiCarRow(null));
        var lastRow = $('tr:last', table);
        lastRow.find(".removemulticaritem").click(function () {
            RemoveMultiCar($(this));
        });
        lastRow.find(".mccarno").on('keydown', function (event) {
            carNoKeyDown($(this));
        });
        disableKeydownOnLastInputByName('MCWeightTon');
        autoCompleteNoBlur('Customs', 'customsdriverauto', "#tableMultiCarItems tr:last .mcdrivername", null, null, autoResaultformat);
        autoCompleteNoBlur('Customs', 'customscarnoauto', "#tableMultiCarItems tr:last .mccarno", null, null, autoResaultformat);
        Growl.Notice(Lang.RowAddedSuccessfully);
        setTimeout(function () {
            $("#tableMultiCarItems tr:last .mcdrivername").focus();
        }, 10);
    });
    function RemoveMultiCar($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        //alert(id);
        $('#mcdname_' + id).val(""); // 
        $('#mccno_' + id).val(""); // 
        $('#mcwKg_' + id).val(""); //
        $('#mcwton_' + id).val(""); //
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    $('.removemulticaritem').click(function () {
        RemoveMultiCar($(this));
    });
    fillTable("get.aspx?op=GetXml&qd=customsitem&CustomsID=" + mID, '#tableItems', addRow);
    fillTable("get.aspx?op=GetXml&qd=customsmulticaritem&CustomsID=" + mID, '#tableMultiCarItems', addMultiCarRow);

    bindRowEdit();

    $('#CreateNewCustomsItem').click(function () {
        var sampleName = $('#SName').val();
        var groupName = $('#GName').val();
        if (sampleName != '' && $('#PDate').val() != '' && $('#EDate').val() != '' && groupName != '') {
            var res = runQuery('customsiteminsert', 'CustomsItem'
                , '&CustomsID=' + mID
                + '&SamplesNo=' + $('#SNo').val()
                + '&SampleName=' + sampleName
                + '&ProducingDate=' + $('#PDate').val()
                + '&ExpirationDate=' + $('#EDate').val()
                + '&ParentID=' + $('#PID').val()
                + '&GroupName=' + groupName
            )

            if (res) {
                Growl.Notice(Lang.Success, 3000);
                $('.datarow').remove();
                cnt = 0;
                fillTable("get.aspx?op=GetXml&qd=customsitem&CustomsID=" + mID, '#tableItems', addRow);
                bindRowEdit();
                $('#SNo').val(getServerValue('getnewcustomsitemsampleno', 'CustomsItem'))
                $('#SName').val('')
                $('#PDate').val('')
                $('#EDate').val('')
                $('#PID').val('');
                $('#GName').focus();
            }
            else
                Growl.Error(Lang.Error, 3000);
        } else {
            Growl.Error(Lang.Error, 4000);
            if (sampleName == '')             
                $('#SName').focus();
            else if ($('#PDate').val() == '')
                $('#PDate').focus();
            else if ($('#EDate').val() == '')
                $('#EDate').focus();
            else if (groupName == '')
                $('#GName').focus();
        }
    });

    $('#EditCustomsItem').click(function () {
        var sampleName = $('#SName').val();
        var groupName = $('#GName').val();
        var customsItemId = $('#CustomsItemID').val();
        if (sampleName != '' && toInt(customsItemId, 0) > 0 && $('#PDate').val() != '' && $('#EDate').val() != '' && groupName != '') {
            var res = runQuery('customsitemUpdate', 'CustomsItem'
                , '&CItemID=' + customsItemId
                + '&SampleName=' + sampleName
                + '&SamplesNo=' + $('#SNo').val()
                + '&ProducingDate=' + $('#PDate').val()
                + '&ExpirationDate=' + $('#EDate').val()
                + '&GroupName=' + groupName
            )
            if (res) {
                Growl.Notice(Lang.Success, 3000);
                $('.datarow').remove();
                cnt = 0;
                fillTable("get.aspx?op=GetXml&qd=customsitem&CustomsID=" + mID, '#tableItems', addRow);
                $('#CreateNewCustomsItem').removeClass('hidden');
                $('#EditCustomsItem').addClass('hidden');
                bindRowEdit();
                $('#SNo').val(getServerValue('getnewcustomsitemsampleno', 'CustomsItem'))
                $('#CustomsItemID').val('')
                $('#SName').val('')
                $('#PDate').val('')
                $('#EDate').val('')
                $('#PID').val('');
                $('#GName').focus();
            }
            else
                Growl.Error(Lang.Error, 3000);
        } else {
            Growl.Error(Lang.Error, 4000);
            if (sampleName == '' || toInt(customsItemId, 0) > 0)
                $('#SName').focus();
            else if ($('#PDate').val() == '')
                $('#PDate').focus();
            else if ($('#EDate').val() == '')
                $('#EDate').focus();
            else if (groupName == '')
                $('#GName').focus();
        }
    });

    function bindRowEdit() {
        $('.edititem').click(function () {
            $('#tableItems').find('tr').removeClass('orangbg');
            $('#tableItems').find('tr').removeClass('greenbg');

            $('#PID').val('');
            var element = $(this);
            if (toInt($('#CustomsItemID').val(), 0) > 0) {
                //element.parent().parent().find('td').removeClass('orangbg');
                $('#CustomsItemID').val('');
                $('#SNo').val('');
                $('#SName').val('');
                $('#PDate').val('');
                $('#EDate').val('');
                $('#SNo').val(getServerValue('getnewcustomsitemsampleno', 'CustomsItem'))
                $('#GName').focus();
                $('#CreateNewCustomsItem').removeClass('hidden');
                $('#EditCustomsItem').addClass('hidden');
            }
            else {
                element.parent().parent().addClass('orangbg');
                var id = element.attr('id'); // ei_1
                id = id.substring(3); // ei_1  -->  1
                $('#CustomsItemID').val($('#ciid_' + id).val());
                $('#SNo').val($('#sn_' + id).val());
                $('#SName').val($('#sname_' + id).val());
                $('#GName').val($('#gname_' + id).val());
                $('#PDate').val($('#pd_' + id).val());
                $('#EDate').val($('#ed_' + id).val());
                $('#EditCustomsItem').removeClass('hidden');
                $('#CreateNewCustomsItem').addClass('hidden');
            }
        });
        $('.removeitem').click(function () {
            $('#tableItems').find('tr').removeClass('orangbg');
            $('#tableItems').find('tr').removeClass('greenbg');
            var elm = $(this);
            elm.parent().parent().addClass('red1');
            var id = elm.attr('id'); // ri_1
            id = id.substring(3); // ri_1  -->  1
            doConfirm(function () {
                removeRow(id);
            }, Lang.ConfirmDelete, function () {
                elm.parent().parent().removeClass('red1');
            });
        });
        $('.additem').click(function () {
            $('#tableItems').find('tr').removeClass('orangbg');
            $('#tableItems').find('tr').removeClass('greenbg');
            var element = $(this);
            $('#CustomsItemID').val('');
            $('#CreateNewCustomsItem').removeClass('hidden');
            $('#EditCustomsItem').addClass('hidden');
            $('#SName').val('');
            $('#PDate').val('');
            $('#EDate').val('');
            if (toInt($('#PID').val(), 0) > 0) {
                //element.parent().parent().find('td').removeClass('greenbg');
                $('#CustomsItemID').val('');
                $('#SNo').val('');
                $('#PID').val('');
                $('#SNo').val(getServerValue('getnewcustomsitemsampleno', 'CustomsItem'))
                $('#GName').focus();
            }
            else {
                element.parent().parent().addClass('greenbg');
                var id = element.attr('id'); // ai_1
                id = id.substring(3); // ai_1  -->  1
                var customsItemId = $('#ciid_' + id).val();
                $('#PID').val(customsItemId);
                $('#SNo').val(getServerValue('getnewcustomsitemchildsampleno', 'CustomsItem', '&CustomsItemID=' + customsItemId))
                $('#GName').focus();
            }
        });
    }

    function removeRow(id) {
        var customsItemId = $('#ciid_' + id).val();
        if (toInt(customsItemId > 0)) {
            var res = runQuery('customsitemdelete', 'CustomsItem', '&CItemID=' + customsItemId);
            if (res) {
                Growl.Notice(Lang.Success, 3000);
                $('.datarow').remove();
                cnt = 0;
                fillTable("get.aspx?op=GetXml&qd=customsitem&CustomsID=" + mID, '#tableItems', addRow);
                $('#CreateNewCustomsItem').removeClass('hidden');
                $('#EditCustomsItem').addClass('hidden');
                bindRowEdit();
                $('#SNo').val(getServerValue('getnewcustomsitemsampleno', 'CustomsItem'))
                $('#CustomsItemID').val('')
                $('#SName').val('')
                $('#PDate').val('')
                $('#EDate').val('')
                $('#PID').val('');
                $('#GName').focus();
            }
            else
                Growl.Error(Lang.Error, 3000);
        }
    }

    var enDictionary = {
        '65': 'A',
        '66': 'B',
        '67': 'C',
        '68': 'D',
        '69': 'E',
        '70': 'F',
        '71': 'G',
        '72': 'H',
        '73': 'I',
        '74': 'J',
        '75': 'K',
        '76': 'L',
        '77': 'M',
        '78': 'N',
        '79': 'O',
        '80': 'P',
        '81': 'Q',
        '82': 'R',
        '83': 'S',
        '84': 'T',
        '85': 'U',
        '86': 'V',
        '87': 'W',
        '88': 'X',
        '89': 'Y',
        '48': '0',
        '49': '1',
        '50': '2',
        '51': '3',
        '52': '4',
        '53': '5',
        '54': '6',
        '55': '7',
        '56': '8',
        '57': '9',
        '96': '0',
        '97': '1',
        '98': '2',
        '99': '3',
        '100': '4',
        '101': '5',
        '102': '6',
        '103': '7',
        '104': '8',
        '105': '9',
    };
    //var faSDictionary = {
    //    'ش': 'A',
    //    'ذ': 'B',
    //    'ز': 'C',
    //    'ی': 'D',
    //    'ث': 'E',
    //    'ب': 'F',
    //    'ل': 'G',
    //    'ا': 'H',
    //    'ه': 'I',
    //    'ت': 'J',
    //    'ن': 'K',
    //    'م': 'L',
    //    'پ': 'M',
    //    'د': 'N',
    //    'خ': 'O',
    //    'ح': 'P',
    //    'ض': 'Q',
    //    'ق': 'R',
    //    'س': 'S',
    //    'ف': 'T',
    //    'ع': 'U',
    //    'ر': 'V',
    //    'ص': 'W',
    //    'ط': 'X',
    //    'غ': 'Y',
    //    'ظ': 'Z'
    //};

    //var faDictionary = {
    //    'ش': 'A',
    //    'ذ': 'B',
    //    'ز': 'C',
    //    'ی': 'D',
    //    'ث': 'E',
    //    'ب': 'F',
    //    'ل': 'G',
    //    'ا': 'H',
    //    'ه': 'I',
    //    'ت': 'J',
    //    'ن': 'K',
    //    'م': 'L',
    //    'ئ': 'M',
    //    'د': 'N',
    //    'خ': 'O',
    //    'ح': 'P',
    //    'ض': 'Q',
    //    'ق': 'R',
    //    'س': 'S',
    //    'ف': 'T',
    //    'ع': 'U',
    //    'ر': 'V',
    //    'ص': 'W',
    //    'ط': 'X',
    //    'غ': 'Y',
    //    'ظ': 'Z'
    //};
    //var arDictionary = {
    //    'ش': 'A',
    //    'لا': 'B',
    //    'ؤ': 'C',
    //    'ي': 'D',
    //    'ث': 'E',
    //    'ب': 'F',
    //    'ل': 'G',
    //    'ا': 'H',
    //    'ه': 'I',
    //    'ت': 'J',
    //    'ن': 'K',
    //    'م': 'L',
    //    'ة': 'M',
    //    'ى': 'N',
    //    'خ': 'O',
    //    'ح': 'P',
    //    'ض': 'Q',
    //    'ق': 'R',
    //    'س': 'S',
    //    'ف': 'T',
    //    'ع': 'U',
    //    'ر': 'V',
    //    'ص': 'W',
    //    'ء': 'X',
    //    'غ': 'Y',
    //    'ئ': 'Z'
    //};

    //var kuDictionary = {
    //    'ا': 'A',
    //    'ب': 'B',
    //    'ج': 'C',
    //    'د': 'D',
    //    'ە': 'E',
    //    'ف': 'F',
    //    'گ': 'G',
    //    'ه': 'H',
    //    'ح': 'I',
    //    'ژ': 'J',
    //    'ک': 'K',
    //    'ل': 'L',
    //    'م': 'M',
    //    'ن': 'N',
    //    'ۆ': 'O',
    //    'پ': 'P',
    //    'ق': 'Q',
    //    'ر': 'R',
    //    'س': 'S',
    //    'ت': 'T',
    //    'ئ': 'U',
    //    'ڤ': 'V',
    //    'و': 'W',
    //    'خ': 'X',
    //    'ی': 'Y',
    //    'ز': 'Z'
    //};
    $('#CarNo').on('keydown', function (event) {
        carNoKeyDown($(this));
    });

    function carNoKeyDown(elm)
    {
        var currentInput = elm.val();
        var currentKey = event.keyCode;
        if (currentKey in enDictionary) {
            var translatedChar = enDictionary[currentKey];
            elm.val(currentInput + translatedChar);
            event.preventDefault();
        }
    }

    //additionalInformationChecked();
    insertValidation();
    makeChosen();
}