function view_customerscomments() {
    document.title = Lang.CustomerComments;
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
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.CustomerName, name: 'CustomerName', sortable: true, css_class: 'width-80 align-center' },
                    { display: Lang.CommodityName, name: 'ServiceName', sortable: true, css_class: 'width-200 align-center' },
                    { display: Lang.RestaurantRate, name: 'RestaurantRate', sortable: false, css_class: 'width-100 align-center' },
                    { display: Lang.OrderSpeedRate, name: 'OrderSpeedRate', sortable: false, css_class: 'width-100 align-center' },
                    { display: Lang.PackingRate, name: 'PackingRate', sortable: false, css_class: 'width-100 align-center' },
                    { display: Lang.DeliveryManRate, name: 'DeliveryManRate', sortable: false, css_class: 'width-100 align-center' },
                    { display: Lang.Comments, name: 'Comments', sortable: true },
                    { display: Lang.Display, name: 'ShowComment', sortable: true, process: showBool, css_class: 'width-40 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                    { display: Lang.ColDel, name: 'Del', sortable: false, process: delLink, css_class: 'action-cell' }
                ],
                buttons:
                [
                        //{ name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                        //{ separator: true },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "ID",
                sortorder: "desc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight,
                singleSelect: false,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    show(id);
                }
            }
            );
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'customerscommentsupdate', 'customerscommentsinsert', 'CustomersComments', '#detailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.CustomersComments } }));

    run();
}