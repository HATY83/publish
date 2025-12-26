/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_storehandlings() {
    document.title = Lang.CloseStore;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeileNummer', sortable: false, css_class: 'row-cell'},
                    { display: Lang.Name, name: 'Title', sortable: false, css_class: 'width-150'},
                    { display: Lang.Store, name: 'StoreName', sortable: false, css_class: 'width-100'},
                    { display: Lang.StartDate, name: 'StartDate', sortable: true, process: showDate, css_class: 'width-100 align-center' },
                    { display: Lang.EndDate, name: 'EndDate', sortable: true, process: showDate, css_class: 'date-cell' },
                    { display: '', name: 'StoreDraftID', css_class: '_storedraftid', hide: true },
                    { display: Lang.StoreDraft, name: 'StoreDraftTitle', sortable: true, css_class: 'width-80 align-center _storedrafttitle' },
                    { display: '', name: 'PurchaseID', css_class: '_purchaseid', hide: true },
                    { display: Lang.Purchase, name: 'PurchaseTitle', sortable: true, css_class: 'width-80 align-center _purchasetitle' },
                    { display: Lang.Comments, name: 'Comments', sortable: true},
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                    { display: Lang.Method, name: 'View', sortable: false, process: showItemsLink1, css_class: 'width-150 align-center' },
                    { display: Lang.Method, name: 'View', sortable: false, process: showItemsLink2, css_class: 'width-150 align-center' }
                ],
                buttons:
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { separator: true },
                    { name: Lang.Print, bclass: 'print', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "StartDate",
                sortorder: "asc",
                usepager: true,
                //title: _Context.title,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: _options.gridToggle,
                width: _options.gridWidth,

                height: _options.gridHeight, resizable: _options.gridResizable,
                singleSelect: false,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    show(id);
                },
                onSuccess: function (grid) {
                    restoreSelectedRows('#flexi');
                    postProcessGrid();
                }
            }
            );
    }
    function showItemsLink1(celDiv, id) {
        //0:New,1:Paid
        var status = toInt($(celDiv).html(), 0);
        $(celDiv).html("<a href='CloseStore.aspx?id=" + id + "'>" + Lang.CloseStoreMethod1 + "</a>");
    }
    function showItemsLink2(celDiv, id) {
        //0:New,1:Paid
        var status = toInt($(celDiv).html(), 0);
        $(celDiv).html("<a href='list.aspx?table=StoreHandlingItems&StoreHandlingID=" + id + "'>" + Lang.CloseStoreMethod2 + "</a>");
    }
    function postProcessGrid() {
        setTimeout(function () {
            showLinks();
        }, 500);
    }
    function showLinks() {
        setTimeout(function () {
            $('#flexi tr').each(function () {
                var _id = $('._storedraftid div', this).html();
                if (_id && _id != '')
                    $('._storedrafttitle', this).html("<a href='list.aspx?table=StoreDraft&id=" + _id + "'>" + $('._storedrafttitle', this).html() + "</a>");
                _id = $('._purchaseid div', this).html();
                if (_id && _id != '')
                    $('._purchasetitle', this).html("<a href='list.aspx?table=Purchase&id=" + _id + "'>" + $('._purchasetitle', this).html() + "</a>");
            });
        }, 500);
        //ValidVoucher
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'storehandlingupdate', 'storehandlinginsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        var fID = getServerValue('getfinanceyear', 'FinanceYear', null);
        if (fID == -1) {
            alert(Lang.NoCurYear);
            return false;
        }
        _Context.id = id;
        saveSelectedRows('#flexi');
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + '&FinanceYearID=' + fID + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['admin,storehandling', 'stores,storehandling']);
    $("#bar").prepend(breadcrumb({pageInfo: {pageTitle: Lang.CloseStore, parentTitle: Lang.Management, parentUrl: 'menu/admin.aspx'} }));
    setClassManager();
    run();
}