/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />
function view_targeting() {
    $("#tableGroup").smartTable();
    $("#tableVisitors").smartTable();

    tabify("#subDetailForm");

    var cnt = 0, cntVisitor = 0, mID = -1;
    function addGroup(node) {
        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">'+ (cnt + 1)+ '</td>';

        row += '<td data-th="' + Lang.ServiceGroup + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="gn_' + cnt + '" name="GroupingName" value="'
            + getNodeVal(node, "GroupingName") + '" class="groupingname form-control input-sm" />'
            + '<input type="hidden" name="GroupingID" value="' + getNodeVal(node, "GroupingID") + '" />'
            + '</td>';

        row += '<td class="acc width-300" data-th="' + Lang.CurrencyTargetAmount + '">' // TargetAmount
        + '<input type="text" id="ta_' + cnt + '" name="TargetAmount" value="' + getNodeVal(node, "TargetAmount", 0) + '" class="targetamount monetary validate[custom[integer]] form-control input-sm align-center" />'
        + '</td>';

        row += '<td class="acc width-300" data-th="' + Lang.VolumetricTargetAmount + '">' // VolumetricTargetAmount
            + '<input type="text" id="vta_' + cnt + '" name="VolumetricTargetAmount" value="' + getNodeVal(node, "VolumetricTargetAmount", 0) + '" class="volumetrictargetamount validate[custom[number]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="r_' + cnt + '" class="btn btn-danger btn-xs btn-block btn-remove removeGroup">'
            + '<span class="visible-xs-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }
    function addVisitor(node) {
        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cntVisitor + 1) + '</td>';

        row += '<td data-th="' + Lang.Visitor + '">'
            + '<input type="hidden" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="vn_' + cntVisitor + '" name="VisitorName" value="'
            + getNodeVal(node, "VisitorName") + '" class="visitorname form-control input-sm" />'
            + '<input type="hidden" name="VisitorID" value="' + getNodeVal(node, "VisitorID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.TargetingDisplay + '">'
            + '<select id="td_' + cntVisitor + '"  class="targetingdisplay" name="TargetingDisplay" v="' + getNodeVal(node, "TargetingDisplay") + '" >'
            + '<option value="0">' + Lang.VolumetricTarget + '</option>'
            + '<option value="1">' + Lang.CurrencyTarget + '</option>'
                + '</select>'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="r_' + cntVisitor + '" class="btn btn-danger btn-xs btn-block btn-remove removeVisitor">'
            + '<span class="visible-xs-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cntVisitor++;
        return row;
    }
    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]); // ID
    }
    function removeGroup($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        //alert(id);
        $('#gn_' + id).val(""); // 
        $('#gn_' + id).next().val(-1); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);

    }

    function removeVisitor($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        //alert(id);
        $('#vn_' + id).val(""); // 
        $('#vn_' + id).next().val(-1); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);

    }

    function bindAdd() {
        $('.addGroup').click(function () {
            addGroupClick();
        });
        $('.addVisitor').click(function () {
            addVisitorClick();
        });
    }

    function bindRemove() {
        $('.removeGroup').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeGroup(element);
            }, Lang.ConfirmDelete);
        });
        $('.removeVisitor').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeVisitor(element);
            }, Lang.ConfirmDelete);
        });
    }


    function addGroupClick() {
        var table = $('#tableGroup');
        var tableID = table.attr("id");
        $('tr:last', table).after(addGroup(null));
        Growl.Notice(Lang.RowAddedSuccessfully);
        var lastRow = $('tr:last', table);
        autoComplete('Grouping', 'servicegrouplastlevelauto', "#tableGroup tr:last .groupingname", "#justfurfun"
           , autoPostPack
           , function (data, i, n, value) {
               return data[1];
            });
        setTimeout(function () {
            $("#tableGroup tr:last .groupingname").focus();
        }, 2);
        $('.removeGroup').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeGroup(element);
            }, Lang.ConfirmDelete);
        });
        commaInputs('#subDetailForm');
    }

    function addVisitorClick() {
        var table = $('#tableVisitors');
        var tableID = table.attr("id");
        $('tr:last', table).after(addVisitor(null));
        Growl.Notice(Lang.RowAddedSuccessfully);
        var lastRow = $('tr:last', table);
        autoCompleteFree('Personnel', 'visitorauto', "#tableVisitors tr:last .visitorname", "#justfurfun", autoPostPack
            , function (data, i, n, value) {
                //$('#VisitorID').val('');
                return formatPersonnelItem(data);
            });
        setTimeout(function () {
            $("#tableVisitors tr:last .visitorname").focus();
        }, 2);
        $('.removeVisitor').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeVisitor(element);
            }, Lang.ConfirmDelete);
        });
        commaInputs('#subDetailForm');
    }

    //----------------
    // startup code
    //------------------
    mID = toInt($('#MasterID').val(), -1);
    if (mID > 0) {
        fillTable("get.aspx?op=GetXml&qd=targetingitems&TargetingID=" + mID, '#tableGroup', addGroup);
        fillTable("get.aspx?op=GetXml&qd=visitortargeting&TargetingID=" + mID, '#tableVisitors', addVisitor);
        setValue_New('.targetingdisplay');
    } else {
        fillTable("get.aspx?op=GetXml&qd=defaulttargetingitems", '#tableGroup', addGroup);
    }

    function doMore() {
        autoComplete('Grouping', 'groupauto', "#tableGroup .groupingname", "#GroupingID"
               , autoPostPack
               , function (data, i, n, value) {
                   return data[1];
               });
        bindAdd();
        bindRemove();
        dateSelect('.dateSelect');
        insertValidation('#subDetailForm');
        commaInputs('#subDetailForm');

    }
    doMore();
}