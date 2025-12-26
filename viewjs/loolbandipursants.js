/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

function view_loolbandipursants() {
    document.title = Lang.LoolBandiPursant;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }

    function run() {
        var _url = 'service.asmx/GetList?table=LoolBandiPursant&qd=loolbandipursant&more=' + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.Title, name: 'Title', sortable: true },
                    { display: Lang.GroupingName, name: 'GroupingName', sortable: true, css_class: "width-200 align-center" },
                    { display: Lang.TargetPercent, name: 'TargetPercent', sortable: true, css_class: "width-200 align-center" },
                    { display: Lang.CommissionPercent, name: 'CommissionPercent', sortable: true, css_class: "width-200 align-center" },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                ],
                buttons:
                [
                   { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                   { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                   { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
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
        _Context.table = 'LoolBandiPursant';
        return newShowcallback(v, m, f, 'loolbandipursantupdate', 'loolbandipursantinsert', _Context.table, '#subDetailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&ID=' + id + appendTime();
        showPopup(_url, showcallback, getDefaultButtons(false), null, successCallback);
    }


    // ------------------------------
    // startup code
    // ------------------------------
    setClassDistribution();
    $("#bar").prepend(breadcrumb({
        title: Lang.LoolBandiPursant,
        grandParent: {
            title: Lang.Targeting,
            url: 'list.aspx?table=targeting&view=targetings'
        },
    }));

    run();
}