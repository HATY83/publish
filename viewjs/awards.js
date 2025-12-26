/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    92-10-16: file created
*/
function view_awards() {
    document.title = Lang.Awards;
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
                        //{ display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                        { display: Lang.Row, name: 'ZeileNummer', sortable: false, css_class: 'row-cell'},
                        { display: Lang.OfferNo, name: 'OfferNo', sortable: true, css_class: 'width-120 align-center'},
                        { display: Lang.PersonName, name: 'PersonName', sortable: true, css_class: 'width-200'},
                        { display: Lang.CommodityName, name: 'ServicePriceName', sortable: true},
                        { display: Lang.Num, name: 'DeliveredAmount', sortable: true, css_class: 'width-100 align-center'},
                        { display: Lang.MoneyAwards, name: 'OfferDiscount', sortable: true, css_class: 'width-150 align-center'},
                        { display: Lang.PayAllowedDays, name: 'PayAllowedDays', sortable: true, css_class: 'width-120 align-center'},
                        { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                     ],
                    buttons:
                    [
                       // { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                        { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                        { separator: true },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                    ],
                    searchitems: null,
                    sortname: "OfferNo",
                    sortorder: "asc",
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
    function _displayWorkflowType(celDiv, id) {
        var type = toInt($(celDiv).html(), 0);
        displayWorkflowType(celDiv, type);
    }
    function showcallback(v, m, f) {
        if ($('#GroupingID').val() == '' && $('#ServiceID').val() == '' && v == 'OK') {
            //     $('#ServiceID').addClass('validate[required]');
            insertValidation('#subDetailForm');
            alert(Lang.OfferssJsM1);
            return 0;
        }
        return newShowcallback(v, m, f, 'offersupdate', 'offersinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['distribution,offers']);
    $("#bar").prepend(breadcrumb({pageInfo: {pageTitle: _Context.title, parentTitle: Lang.MDistribution, parentUrl: 'menu/distribution.aspx'} }));
    setClassDistribution();
    run();
}