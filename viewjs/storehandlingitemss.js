/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_storehandlingitemss() {
    document.title = Lang.CloseStoreMethod2;
    var storeHandlingId = 0;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&StoreHandlingID=' + storeHandlingId + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                        { display: Lang.Name, name: 'ServiceName', sortable: false, css_class: 'align-center' },
                        { display: Lang.FactorDate, name: 'FactorDate', sortable: true, css_class: 'date-cell' },
                    { display: Lang.Count1, name: 'Count1', sortable: true, process: displayNum, css_class: 'width-100 align-center' },
                    { display: Lang.Count2, name: 'Count2', sortable: true, process: displayNum, css_class: 'width-100 align-center' },
                    { display: Lang.Count3, name: 'Count3', sortable: true, hide:true, process: displayNum, css_class: 'width-100 align-center' }
                ],
                buttons:
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { separator: true },
                    { name: Lang.Print, bclass: 'print', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "ServiceName",
                sortorder: "asc",
                usepager: true,
                //title: _Context.title,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: _options.gridToggle,
                width: _options.gridWidth,

                height: _options.gridHeight, resizable: _options.gridResizable,
                singleSelect: false,
                onSuccess: function (grid) {
                    restoreSelectedRows('#flexi');
                }
            }
            );
    }

    function displayNum(celDiv, id) {
        $(celDiv).html(numberWithCommas($(celDiv).html()));
    }

    function showFinanceYearStatus(celDiv, id) {
        //0:New,1:Paid
        var status = toInt($(celDiv).html(), 0);
        displayFinanceYearStatus(celDiv, status);
    }
   
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'storehandlingitemsinsert', 'storehandlingitemsinsert', _Context.table, null, show, null, 'storehandlingitemsextra', null);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = -1;
        saveSelectedRows('#flexi');
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=storehandlingitemsnew&id=' + id + '&StoreHandlingID=' + storeHandlingId + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['admin,storehandling', 'stores,storehandling']);
    $("#bar").prepend(breadcrumb({
        title: Lang.CloseStoreMethod2,
        grandParent: {
            title: Lang.Management,
            url: 'menu/admin.aspx'
        },
        parent: {
            title: Lang.CloseStore,
            url: 'list.aspx?table=StoreHandling'
        }
    }));
    storeHandlingId = toInt($.urlParam('StoreHandlingID'), -1);
    setClassManager();
    run();
}