/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
95-08-06: file created
*/
function view_claims() {
    document.title = Lang.Claim;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        $("#flexi").flexigrid
                (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                    [
                        { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                        { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                        { display: Lang.Type, name: 'Type', sortable: true, process: displayType, css_class: 'width-80 align-center' },
                        { display: Lang.Buyer, name: 'PersonnelName', sortable: true, css_class: 'width-200' },
                        { display: Lang.Service, name: 'ServicePriceName', sortable: true, css_class: 'width-200' },
                        { display: Lang.CreationDate, name: 'Date', sortable: true, css_class: 'date-cell' },
                        { display: Lang.Request, name: 'TheClaim', sortable: true },
                        { display: Lang.Status, name: 'Status', sortable: true, process: displayStatus, css_class: 'width-80 align-center' },
                        { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                    ],
                    buttons:
                    [
                        { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                        { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                        { separator: true },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                    ],
                    searchitems: null,
                    sortname: "Date",
                    sortorder: "desc",
                    usepager: true,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,
                    height: gridHeight, resizable: gridResizable,
                    singleSelect: false,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    }
                });
    }
    function displayType(celDiv, id) {
        var _mode = parseInt($(celDiv).html(), 10);
        ShowClaimType(celDiv, _mode);
    }
    function displayStatus(celDiv, id) {
        var _mode = parseInt($(celDiv).html(), 10);
        ShowClaimStatus(celDiv, _mode);
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'claimupdate', 'claiminsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['distribution,claim']);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Claim, parentTitle: Lang.MDistribution, parentUrl: 'menu/distribution.aspx' } }));
    //setClassDistribution();
    run();
}