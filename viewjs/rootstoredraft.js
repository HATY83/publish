/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-11: file created
*/
function view_rootstoredraft() {
    makeChosen();
    $("#tableItems").smartTable();
    var cnt = 0, mID = -1;

    function setAutoCompletes() {
      //  $('.buyername').unautocomplete();
       var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=rootstoredraftauto&RootStoreDraftID=' + mID + appendTime();
        autoComplete('StoreDraft', 'rootstoredraftauto', "#tableItems tr:last .buyername", "#justfurfun"
               , function (event, data, formatted) {
                   $(event.target).next().val(data[0]); // ID
                   var id = $(event.target).attr('id');
                   id = id.substring(id.indexOf('_') + 1);
                   $('#bn_' + id).val(data[1]);
                   $('#bn_' + id).next().val(data[0]); // storedraftid
                   $('#fd_' + id).val(data[2]); // factordate
                   $('#co_' + id).val(data[3]); // comment
            }
               , null, null, null, _autourl);
    }
    function addRow(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt + 1)
            + '</td>';

        row += '<td data-th="' + Lang.Buyer + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="bn_' + cnt + '" name="BuyerName" value="' + getNodeVal(node, "BuyerName") + '_' + getNodeVal(node, "NOSerial") + '" class="buyername form-control input-sm"/>'
            + '<input type="hidden" id="sdi_' + cnt + '" name="StoreDraftID" value="' + getNodeVal(node, "ID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.FactorDate + '">'
            + '<input type="text" readonly="readonly" id="fd_' + cnt + '" name="FactorDate" value="' + getNodeVal(node, "FactorDate") + '" class="factordate form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text"" readonly="readonly"  id="co_' + cnt + '" name="Comments" value="' + getNodeVal(node, "Comments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    // ------------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#MasterID').val(), -1);
   // processPrintButton(0, 3, mID);
    autoComplete('Personnel', 'distagentauto', '#DistAgentName', '#DistAgentID');
    autoComplete('Personnel', 'driverauto', '#DriverName', '#DriverID');
    // DetailForm
    fillTable("get.aspx?op=GetXml&qd=rootstoredraftitem&RootStoreDraftID=" + mID, '#tableItems', addRow);

    //setAutoCompletes();

    doMore();

    function doMore() {
        function removeRow($who, id) {
            $('#bn_' + id).val(""); // buyername
            $('#bn_' + id).next().val(-1); // storedraftid
            $who.parent().parent().hide();
            Growl.Notice(Lang.DeletedSuccessfully);
        }
        $('.remove').click(function () {
            var element = $(this);
            var id = element.attr('id'); // r_1
            id = id.substring(2); // r_1  -->  1
            doConfirm(function () {
                removeRow(element, id);
            }, $('#bn_' + id).val() + ' ---> ' + Lang.ConfirmDelete);
        });
        $('.add').click(function () {
            var table = $("#tableItems");
            $('tr:last', table).after(addRow(null));
            disableKeydownOnLastInputByName('BuyerName');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            setAutoCompletes();
            $('.remove', lastRow).click(function () {
                var element = $(this);
                var id = element.attr('id'); // r_1
                id = id.substring(2); // r_1  -->  1
                doConfirm(function () {
                    removeRow(element, id);
                }, $('#bn_' + id).val() + ' ---> ' + Lang.ConfirmDelete);
            });
            setTimeout(function () {
                $("#tableItems tr:last .buyername").focus();
            }, 2);
        });
        insertValidation();
    }

    $('#Title').focus();
    setTimeout(function () {
        $('#DistAgentName').focus();
    }, 5);
}