/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-19: file created
*/
function view_tuitiondiscount() {
    var mID = -1;
    //--------------

    $('#DesiredDocNo').focus();
    setTimeout(function () {
        $('#DiscountTypeName').focus();
    }, 100)
    function autoPostPack(event, data, formatted) {
        $('#DiscountTypeID').val(data[0]);
        if (data[0] && toInt(data[0], 0) > 0)
        {
            var discountAmount = '0';
            var dAmount = 0;
            if (toFloat(data[2], 0) < 0) {
                discountAmount = (-1 * data[2]) + '%';
                dAmount = discountAmount
                $('#Amount').attr('readonly', true);
                if (toInt(data[3], 0) == 1)
                    discountAmount += ' ' + Lang.DiscountFromTotal
                else
                    discountAmount += ' ' + Lang.DiscountFromRemain
            }
            else
            {                
                discountAmount = numberWithCommas(toMonetary(toFloat(data[2], 0)));
                dAmount = discountAmount;
                $('#Amount').attr('readonly', false);
            }

            $('#Amount').val(dAmount);
            $('#DiscountAmount').html(discountAmount);
            $('#Comments').val(data[1]);
        }
    }

    function discountForChange() {
        var discountFor = toInt($('#DiscountFor').val(), 0)
        if (discountFor == 0) {
            $('#tabPerson').hide();
            $('#tabPersonGroup').show();
        }
        else if (discountFor == 1) {
            $('#tabPerson').show();
            $('#tabPersonGroup').hide();
        }
        $('#DiscountFor').change(function () {
            discountFor = toInt($(this).val(), 0)
            if (discountFor == 0) {
                $('#tabPerson').hide();
                $('#tabPersonGroup').show();
                $('.removeperson').each(function () {
                    var elm = $(this);
                    removePerson(elm);
                });
            }
            else if (discountFor == 1) {
                $('#tabPerson').show();
                $('#tabPersonGroup').hide();
                $('.removepersongroup').each(function () {
                    var elm = $(this);
                    removePersonGroup(elm);
                });
            }
        });
    }
    function getSelectedRow(elements) {
        var selectedItems = "";
        $(elements).each(function () {
            if (toInt($(this).next().val(), 0) > 0)
                selectedItems += '*' + $(this).next().val() + '*' + ',';
        });
        selectedItems = selectedItems.substring(0, selectedItems.length - 1);
        return selectedItems;
    }
    var cnt = 0, cnt1 = 0
    function addPersonGroup(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.Name + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" name="PersonGroupName" id="pgn_' + cnt + '" value="' + getNodeVal(node, "PersonGroupName") + '" class="persongroupname form-control input-sm " />'
            + '<input type="hidden" name="PersonGroupID" id="pgid_' + cnt + '"  value="' + getNodeVal(node, "PersonGroupID") + '" class="persongroupid" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removepersongroup" id="rv_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }
    function addPerson(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt1 + 1) + '</td>';

        row += '<td data-th="' + Lang.Name + '">'
            + '<input type="hidden" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" name="PersonName" id="pn_' + cnt1 + '" value="' + getNodeVal(node, "PersonName") + '" class="personname form-control input-sm " />'
            + '<input type="hidden" name="PersonID" id="pid_' + cnt1 + '"  value="' + getNodeVal(node, "PersonID") + '" class="personid" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removeperson" id="rv_' + cnt1 + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt1++;
        return row;
    }

    function removePerson($who) {
        var $tr = $who.closest('tr');
        $tr.remove();
        //var id = $who.attr('id'); // pn_1
        //id = id.substring(3); // pn_1  -->  1
        //$('#pn_' + id).val("");
        //$('#pid_' + id).val("");
        //$who.parent().parent().hide();
        //Growl.Notice(Lang.DeletedSuccessfully);
    }
    function removePersonGroup($who) {
        var $tr = $who.closest('tr');
        $tr.remove();
        //var id = $who.attr('id'); // pgn_1
        //id = id.substring(4); // pgn_1  -->  1
        //$('#pgn_' + id).val("");
        //$('#pgid_' + id).val("");
        //$who.parent().parent().hide();
        //Growl.Notice(Lang.DeletedSuccessfully);
    }

    $('#addPersonGroup').click(function () {
        var table = $('#tablePersonGroup');
        $('tr:last', table).after(addPersonGroup(null));
        var lastRow6 = $('tr:last', table);
        disableKeydownOnLastInputByName('PersonGroupName');
        Growl.Notice(Lang.RowAddedSuccessfully);

        $('.removepersongroup', lastRow6).click(function () {
            removePersonGroup($(this));
        });

        autoComplete('PersonnelGroup', 'personnelgroupauto', "#tablePersonGroup tr:last .persongroupname", "#justfurfun"
            , function (event, data) {
                $('tr .persongroupid', table).each(function () {
                    if ($(this).attr('id') != $('tr:last .persongroupid', table).attr('id')) {
                        if ($(this).val() == data[0]) {
                            alert(Lang.RepeatedMember);
                        }
                    }
                });
                $(event.target).next().val(data[0]);
            }
            , function (data, i, n, value) {
                if (getSelectedRow("#tablePersonGroup .persongroupname").indexOf('*' + data[0] + '*') >= 0) {
                    return '<span class="red1">' + data[1] + '</span>';
                }
                else {
                    return data[1];
                }
            });

        setTimeout(function () {
            $("#tablePersonGroup tr:last .persongroupname").focus();
        }, 2);
    });

    $('#addPerson').click(function () {
        var table = $('#tablePerson');
        $('tr:last', table).after(addPerson(null));
        var lastRow6 = $('tr:last', table);
        disableKeydownOnLastInputByName('PersonName');
        Growl.Notice(Lang.RowAddedSuccessfully);

        $('.removeperson', lastRow6).click(function () {
            removePerson($(this));
        });
        autoComplete('Personnel', 'tuitionpersonnelauto', "#tablePerson tr:last .personname", "#justfurfun"
            , function (event, data) {
                $('tr .personid', table).each(function () {
                    if ($(this).attr('id') != $('tr:last .personid', table).attr('id')) {
                        if ($(this).val() == data[0]) {
                            alert(Lang.RepeatedMember);
                        }
                    }
                });
                $(event.target).next().val(data[0]);
            }
            , function (data, i, n, value) {
                if (getSelectedRow("#tablePerson .personname").indexOf('*' + data[0] + '*') >= 0) {
                    return '<span class="red1">' + data[1] + '</span>';
                }
                else {
                    return data[1];
                }
            });

        setTimeout(function () {
            $("#tablePerson tr:last .personname").focus();
        }, 2);
    });

    $('.removepersongroup').click(function () {
        removePersonGroup($(this));
    });

    $('.removeperson').click(function () {
        removePerson($(this));
    });

    // -----------------------------
    // startup code
    // ------------------------------

    var mID = toInt($('#ID').val(), -1);
    discountForChange();
    autoComplete('DiscountType', 'discounttypeauto', "#DiscountTypeName", "#DiscountTypeID", autoPostPack);

    dateSelect('.dateSelect');
    if ($("#InstallmentPayDate").val() == '')
        $("#InstallmentPayDate").val(_Context.today);
    $('#Amount').blur(function () {
        $('#DiscountAmount').html($(this).val());
    });
    commaInputs();
    monetaryInputsSet();
    insertValidation();
    percentInputsSet();
}