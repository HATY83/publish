/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    92-10-16: file created
*/
function view_discountcodes() {
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        if (_Context.isStoreUser)
            _url = 'service.asmx/GetList?table=DiscountCode&qd=vendordiscountcode' + appendTime();
        $("#flexi").flexigrid
                (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                    [
                        { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                        { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                        { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-70 align-center' },
                        { display: Lang.DiscountPercent, name: 'DiscountPercent', sortable: true, css_class: 'width-80 align-center' },
                        { display: Lang.StartDate, name: 'StartDate', sortable: true, css_class: 'date-cell' },
                        { display: Lang.EndDate, name: 'EndDate', sortable: true, css_class: 'date-cell'},
                        { display: Lang.VendorName, name: 'VendorName', sortable: true, css_class: 'width-120 align-center' },
                            { display: Lang.Username, name: 'UserName', sortable: true },
                        { display: Lang.TargetType, name: 'TargetType', sortable: true, process: displayTargetType, css_class: 'width-80 align-center' },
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
                    usepager: true,
                    useRp: true,
                    sortname: "ID",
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
    function displayTargetType(celDiv, id) {
        $(celDiv).addClass('_rt');
        var targetType = parseInt($(celDiv).html(), 4);
        displayDiscountCodeTargetType(celDiv, targetType);
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'discountcodeupdate', 'discountcodeinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({
        title: Lang.DiscountCode,
        grandParent: {
            title: Lang.SellAndBuy,
            url: 'menu/sales.aspx'
        },
        parent: {
            title: Lang.Basket,
            url: 'list.aspx?table=Basket'
        }
    }));
    run();
}