/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

function view_targetings() {
    document.title = Lang.Targeting;
    function doCommand(com, grid) {
        if (com == Lang.LoolBandiPursant) {
            document.location.href = "list.aspx?table=LoolBandiPursant&view=loolbandipursants";
        }
        else
        generalCommand(com, grid, show);
    }

    function run(parameters) {
        var _url = 'service.asmx/GetList?table=Targeting&qd=targeting&more=' + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.Title, name: 'Title', sortable: true, css_class: "width-220 align-center" },
                        { display: Lang.Comments, name: 'Comments', sortable: true },
                        { display: Lang.Method, name: 'View', sortable: false, process: showItemsLink2, css_class: 'width-150 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                ],
                buttons:
                [
                   { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                   { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                   { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                   { separator: true },
                   { name: Lang.LoolBandiPursant, bclass: 'loolbandipursant', onpress: doCommand }
                ],
                sortname: "Title",
                sortorder: "asc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight, resizable: gridResizable,
                singleSelect: false
            });
    }
    function showcallback(v, m, f) {
        _Context.table = 'Targeting';
        var qry = (_Context.id == -1) ? 'targetinginsert' : 'targetingupdate';
        return  newMasterscallback(v, m, f, 'Targeting', qry, 'TargetingItems, VisitorTargeting'
            , 'targetingitemsupdate,visitortargetingupdate', 'targetingitemsinsert,visitortargetinginsert', 'targetingitemsdelete,visitortargetingdelete', 'GroupingID,VisitorID', null, '#subDetailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&ID=' + id + appendTime();
        showPopup(_url, showcallback, getDefaultButtons(false), null, successCallback);
    }


    function showItemsLink2(celDiv, id) {
        //0:New,1:Paid
        var status = toInt($(celDiv).html(), 0);
        $(celDiv).html("<a href='list.aspx?table=ServiceCommissionTargeting&TargetingID=" + id + "'>" + Lang.ServiceCommissionTargeting + "</a>");
    }


    // ------------------------------
    // startup code
    // ------------------------------
    setClassDistribution();
    $("#bar").prepend(breadcrumb({
        title: Lang.Targeting,
        grandParent: {
            title: Lang.CalculatePursant,
            url: 'CalculatePursant.aspx'
        },
    }));

    run();
}