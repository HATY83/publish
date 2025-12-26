/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-23: file created
*/
function view_customss() {
    document.title = Lang.SampleRegistration;
    function doCommand(com, grid) {
        if (com == Lang.CustomsReport) {
            window.open('reports/accounting/CustomsReport.aspx')
            return;
        }
        generalCommand(com, grid, show);
    }

    function run() {
        var _url = 'service.asmx/GetList?table=Customs&qd=customs' + appendTime();
        $("#flexi").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.ConvoyName, name: 'ConvoyName', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.Date, name: 'Date', sortable: false, css_class: 'date-cell' },
                            { display: Lang.ProducingCountry, name: 'ProducingCountry', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.DriverName, name: 'DriverName', sortable: true, css_class: 'width-100 align-center', hide: true },
                            { display: Lang.CounterNo, name: 'CounterNo', sortable: true, css_class: 'width-100 align-center', hide: true },
                            { display: Lang.CarNo, name: 'CarNo', sortable: true, css_class: 'width-120 align-center' },
                            { display: Lang.PilevarName, name: 'PilevarNewName', sortable: true, css_class: 'width-120 align-center' },
                            { display: Lang.Kilogram, name: 'WeightKg', sortable: false, css_class: 'width-80 align-center' },
                            { display: Lang.Ton, name: 'WeightTon', sortable: false, css_class: 'width-80 align-center' },
                            { display: Lang.CompanyName, name: 'CompanyName', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.SamplesNo, name: 'SamplesNo', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.OutputRegistration, name: 'OutputRegistration', sortable: false, process: function (celDiv, id) { outputLink(celDiv, id); }, css_class: 'width-70 align-center' },
                            { display: Lang.DistinationName, name: 'DistinationName', sortable: true, css_class: 'width-100 align-center', hide: true },
                            { display: Lang.ManafestNo, name: 'ManafestNo', sortable: false, css_class: 'width-100 align-center' },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show) }, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                            { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                            { separator: true },
                            { name: Lang.CustomsReport, bclass: 'new', onpress: doCommand }
                        ],
                    searchitems: null,
                    sortname: "Date",
                    sortorder: "asc",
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

    function outputLink(celDiv, id) {
        $(celDiv).html("<a target='_balnk' href='#'>" + Lang.OutputRegistration + "</a>");
        $(celDiv).click(function (event) {
            event.preventDefault();
            if (clicksDisabled)
                return;
            disableClicks();
            show(id, this, null, true);
        });
    }

    function showcallback(v, m, f) {
        if (v == 'OK' || v == 'OKPrint')
            if (!checkProgramStatus())
                return false;
        var qry = _Context.id == -1 ? 'customsinsert' : 'customsupdate';
        return newMastercallback(v, m, f, 'Customs', qry, 'CustomsMultiCarItem', 'custommulticarupdate', 'custommulticarinsert', 'custommulticardelete', 'MCDriverName', null, show);
    }
    function show(id, celDiv, successCallback, isOutput) {
        _Context.id = id;
        var output = 0;
        if (isOutput) {
            output = 1;
        }
        if (id != -1) {
            var isEditable = getServerValue('checkcustomseditation', 'Customs', '&ID=' + id);
            if (toInt(isEditable, 0) == 0 && !_Context.isAdmin) {
                Growl.Error(Lang.WFStatusFinalError, 3000);
                return false;
            }
        }
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + '&Output=' + output + appendTime();
        showPopup(_url, showcallback, getDefaultButtons(), null, successCallback);
    }
    $(function () {
        checkAccess(['customs,customs']);
        setClassSales();
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Customs, parentTitle: Lang.SellAndBuy, parentUrl: 'menu/sales.aspx' } }));
    });
    run();
}