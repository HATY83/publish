/*
    1402-05-30: file created
*/
function view_exchangebetweencustomers() {
    document.title = Lang.ExchangeBetweenCustomerAccounts;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }

    function run() {
        var more = 'Type=2';
        var _url = 'service.asmx/GetList?table=Exchange&qd=exchangebetweencustomers&more=' + more + appendTime();
        $("#flexi").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.Date, name: 'Date', sortable: false, css_class: 'date-cell' },
                            { display: Lang.From + Lang.Person, name: 'SourcePersonName', sortable: true, css_class: 'width-120 align-center' },
                            { display: Lang.To2 + ' '+ Lang.Person, name: 'DestinationPersonName', sortable: true, css_class: 'width-120 align-center' },
                            { display: Lang.ExchangeofOrigin, name: 'SourceMonetaryName', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.ExchangeDestination, name: 'DestinationMonetaryName', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.Status, name: 'Status', sortable: false, css_class: 'width-100 align-center', process: showBool },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show) }, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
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
                    singleSelect: true,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id, this, null, false);
                    }
                });
    }

    function showcallback(v, m, f) {
        if (v == 'OK' || v == 'OKPrint')
            if (!checkProgramStatus())
                return false;
        return newShowcallback(v, m, f, 'exchangeupdate', 'exchangeinsert', _Context.table, null, show, null, 'exchangeextra');
    }
    function show(id, celDiv, successCallback, isOutput) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&view=exchangebetweencustomer&id=' + id + appendTime();
        showPopup(_url, showcallback, getDefaultButtons(), null, successCallback);
    }
    $(function () {
        //checkAccess(['sales,exchanges']);
        //setClassSales();
        dateSelect('.dateSelect');
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.ExchangeBetweenCustomerAccounts, parentTitle: Lang.CurrencyExchange, parentUrl: 'menu/exchange.aspx' } }));
    });
    run();
}