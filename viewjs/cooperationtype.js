/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
93-05-15: file created
*/
function view_cooperationtype() {

    $('.popupTitle').html(_Context.title);
    if (_Context.isAccountingVer) {
        $('.noacc').hide();
        $('.noacc').removeClass('validate[required,numeric]');
    }

    $("#tablePerson").smartTable();
    var cnt = 0;
    var mID = -1;

    function addPerson(node) {
        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.Name + '">'
            + '<input type="hidden" id="i_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            //+ '<input type="text" name="CooperationTypeID" value="' + getNodeVal(node, "CooperationTypeID") + '" />'
            + '<input type="text" name="OtherName" id="pn_' + cnt + '" value="' + getNodeVal(node, "Name") + ' ' + getNodeVal(node, "Surname") + '" class=" personname form-control input-sm " />'
            + '<input type="hidden" name="PID" id="oid_' + cnt + '"  value="' + getNodeVal(node, "ID") + '"/>'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removeperson" id="rp_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    function removePerson($who) {
        var id = $who.attr('id'); // pn_1
        id = id.substring(3); // pn_1  -->  1
        $('#pn_' + id).val("");
        $('#oid_' + id).val(-1);
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }

    function bindAdds() {
        $('#addPerson').click(function () {
            var table = $('#tablePerson');
            $('tr:last', table).after(addPerson(null));
            var lastRow6 = $('tr:last', table);
            disableKeydownOnLastInputByName('PID');
            Growl.Notice(Lang.RowAddedSuccessfully);

            $('.removeperson', lastRow6).click(function () {
                removePerson($(this));
            });
            autoComplete('Personnel', 'personnelaccauto', "#tablePerson tr:last .personname", "#justfurfun"
                , function (event, data) {
                    $('tr .otherid', table).each(function () {
                        if ($(this).attr('id') != $('tr:last .otherid', table).attr('id')) {
                            if ($(this).val() == data[0]) {
                                alert(Lang.RepeatedMember);
                            }
                        }                        
                    });
                    $(event.target).next().val(data[0]);
                    var rowId = $(event.target).attr('id');
                    rowId = rowId.substring(3);
                    $('#i_' + rowId).val(data[0]);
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

    function bindRemoves() {
        $('.removeperson').click(function () {
            removePerson($(this));
        });
    }


    function codePlaceHolder() {
        var newCode = getServerValue('getcooperationtypenewcode', 'CooperationType');
        $('#Code').attr('placeholder', newCode);
    }


    // startup
    var code = $('#Code').val();
    if (code == '' || code == null || code == undefined) {
        codePlaceHolder();
    }
    mID = toInt($('#MasterID').val(), -1);

    fillTable("get.aspx?op=GetXml&qd=cooperationtypemember&CooperationTypeID=" + mID, '#tablePerson', addPerson);


    function doMore() {
        //function autoPostPack(event, data, formatted) {
        //    $(event.target).next().val(data[0]);
        //}
        //autoComplete('Personnel', 'personnelaccauto', "#tablePerson .personname", "#justfurfun"
        //    , autoPostPack
        //    , function (data, i, n, value) {
        //        if (getSelectedRow("#tablePerson .personname").indexOf('*' + data[0] + '*') >= 0) {
        //            return '<span class="red1">' + data[1] + '</span>';
        //        }
        //        else {
        //            return data[1];
        //        }
        //    });


    };
    doMore();
    bindAdds();
    bindRemoves();
    insertValidation();
}