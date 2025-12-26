/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-19: file created
*/
function view_discounttypes() {
    document.title = Lang.DiscountType;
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
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell-big' },
                            { display: 'ID', name: 'ID', hide: true, css_class: 'width-100 align-center' },
                            { display: Lang.Title, name: 'Title', sortable: true, css_class: 'width-200 align-center' },
                            { display: Lang.DiscountAmount, name: 'DiscountAmount', sortable: true, process: displayDiscountAmount, css_class: 'width-100 align-center' },
                            { display: Lang.RespectiveTopic, name: 'RelatedTreePathName', sortable: true, css_class: 'width-250 align-center' },
                            { display: Lang.Comments, name: 'Comments', sortable: true },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.GBNew, bclass: 'new', onpress: doCommand, },
                            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand, },
                            { name: Lang.Print, bclass: 'print', onpress: doCommand, },
                            { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                        ],
                    searchitems: null,
                    sortname: "Title",
                    sortorder: "asc",
                    usepager: true,
                    useRp: true,
                    rpOptions: [1000, 10000],
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,

                    height: gridHeight,
                    singleSelect: true,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        // colorGrid();
                    }
                }
            );
    }

    function displayDiscountAmount(celDiv, id, text) {
        if (toFloat(text, 0) < 0) {
            $(celDiv).html(numberWithCommas(-1 * text) + '%');
        } else {
            $(celDiv).html(numberWithCommas(toMonetary(text)))
        }
    }

    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'discounttypeupdate', 'discounttypeinsert', 'DiscountType', "#detailForm", show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }
    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.DiscountType, parentTitle: Lang.BankAndCheck, parentUrl: 'menu/bank.aspx' } }));
    setClassBank();
    run();
}