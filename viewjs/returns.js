/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-11-12: 
    - file created
*/
function view_returns() {
    var storeMode = false;
    var startupID = -1;
    function doCommand(com, grid) {
        var isNew = com == Lang.GBNew;
        if (!isNew) {
            var btn = $(".fbutton span:contains(" + com + ")");
            if (btn.hasClass('new'))
                isNew = true;
        }
        if (isNew) {
            var more = '&Type=' + WorkflowTypeEnum.Return;
            var count = getServerValue('checkworkflow', 'Workflow', more);
            if (count == 0 || count == null) {
                displayError(Lang.WorkflowM1);
                return;
            }
        }
        if (com == Lang.GBReorder) {
            //doConfirm(func, msg, noFunc, showCancel)
            doConfirm(function () {
                if (runQuery("reordernoserial", "Returns", "&TName=Returns&DateFieldName=ReturnDate&No=" + $('#OrderFromNo').val())) {
                    Growl.Notice(Lang.Success);
                    $("#flexi").flexReload();
                }
            }, '<div class="container full-width"><div class="row"><div class="form-group"><label for="OrderFromNo" class="left-aligned-label col-xs-12 col-sm-2">' + Lang.OrderFromNo + '</label>'
                + '<div class="col-xs-12 col-sm-8 form-col-without-padding"><input type="text" id="OrderFromNo" name="OrderFromNo" class="col-lg-6 form-control input-sm" /></div></div></div>'
                + '<div class="row" style="text-align: center;"><div class="form-group"><div class="col-lg-12 col-md-12 form-col-without-padding">' + Lang.ReorderWarning + '</div></div></div>'
                + '</div>'
                );
            return;
        }
        if (isNew && com != Lang.GBNew) {
            var desiredEntryTaskID = $(".fbutton span:contains(" + com + ")").attr('class').substring('new '.length);
            //alert(desiredEntryTaskID);
            returnshow(-1, null, null, desiredEntryTaskID);
        }
        else
            generalCommand(com, grid, returnshow);
        
        
    }
    function run() {
        autoComplete('TasK', 'returnphase', "#fTaskName", "#fTaskID");

        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + "&more=__PrOgrAmconD__" + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                    { display: Lang.RefuseNo, name: 'NOSerial', sortable: true, css_class: 'width-90 align-center' },
                    { display: Lang.RefuseDate, name: 'ReturnDate', process: capturePriceDate, sortable: true, css_class: 'date-cell' },
                    { display: Lang.Store, name: 'StoreName', sortable: false, css_class: 'width-100 align-center'},
                    { display: Lang.Inventory, name: 'StoreKeeperName', sortable: true, hide: true },
                    { display: Lang.Accountant, name: 'AccountantName', sortable: true, hide: true },
                    { display: Lang.Buyer, name: 'BuyerName', sortable: true, css_class: 'align-center' },
                    { display: Lang.PreStatus, name: 'PreTaskName', sortable: true, css_class: 'task-cell' },
                    { display: Lang.Status, name: 'TaskName', sortable: false, css_class: 'task-cell' },
                    { display: '', name: 'WorkflowColor', css_class: 'WorkflowColor', hide: true },
                    { display: Lang.Status, name: 'VoucherID', hide: true, process: displayVoucherID },
                    { display: Lang.Status, name: 'DocItemID', hide: true, process: displayDocItemID },
                    { display: Lang.DocumentNumber, name: 'VoucherNo', sortable: false, process: displayVoucherNo, css_class: 'width-100 align-center' },
                    { display: Lang.NumPrints, name: 'NumPrints', sortable: true, css_class: 'row-cell' },
                    { display: Lang.TotalS, name: 'FinalPrice', sortable: true, process: showMonetary, css_class: 'width-80 align-center', footer: 'sum' },
                    { display: Lang.CashReturn, hide: true, name: 'IsCashReturn', sortable: true, process: showBool, css_class: 'width-80 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, returnshow); }, hide: hideColumn("sales", "return", "edit"), css_class: 'action-cell' }
                ],
                buttons: getBtns(),
                //buttons:
                //   [
                //       { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                //       { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                //       { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                //       { separator: true },
                //      // { name: Lang.Print, bclass: 'print', onpress: doCommand },
                //       { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                //   ],
                searchitems: null,
                sortname: "NOSerial",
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
                    returnshow(id);
                },
                onSuccess: function (grid) {
                    postProcessGrid();
                    if (startupID != -1) {
                        returnshow(startupID);
                        startupID = -1;
                    }
                }
            }
            );
    }
    function getBtns() {
        var btns = [];
        btns = getTaskGridButtons(WorkflowTypeEnum.Return, doCommand, "sales", "return");
        btns.push({ separator: true });
        btns.push({ name: Lang.GBReorder, bclass: 'order', onpress: doCommand, onaccess: hasAccess("sales", "return", "edit") });
        return btns;
    }
    function displayVoucherID(celDiv, id) {
        $(celDiv).addClass('_vid');
    }
    function displayDocItemID(celDiv, id) {
        $(celDiv).addClass('_diid');
    }
    function displayVoucherNo(celDiv, id) {
        $(celDiv).addClass('_vno');
    }
    function postProcessGrid() {
        setTimeout(function () {
            showVoucherLinks();
            colorTasks();
        }, 500);
    }
    function showVoucherLinks() {
        setTimeout(function () {
            $('#flexi tr').each(function () {
                var _id = $('._vid', this).html();
                var _docitemid = $('._diid', this).html();
                //alert(_id);
                if (_id && _id != '')
                    $('._vno', this).html("<a href='list.aspx?table=DocumentAccounting&id=" + _id + "&itemid=" + _docitemid + "'>" + $('._vno', this).html() + "</a>")
            });
        }, 500);
        //ValidVoucher
    }

    
    // ------------------------------
    // startup code
    // ------------------------------
    dateSelect('.dateSelect');
    checkAccess(['sales,returninvoice', 'stores,returns']);
    checkLevel(2);
    storeMode = $.urlParam('menu') == 'storea';
    if (storeMode) {
        document.title = Lang.Return;
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: _Context.title, parentTitle: Lang.Store, parentUrl: 'menu/store.aspx' } }));
        setClassStore();
    }
    else {
        document.title = Lang.ReturnInvoice;
        $("#bar").prepend(breadcrumb({pageInfo: {pageTitle: Lang.ReturnInvoice, parentTitle: Lang.SellAndBuy, parentUrl: 'menu/sales.aspx'} }));
        setClassSales();
    }
    $('.store').hide();
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    $('#chprint').click(function () { choosePrintFields(_Context.table); });
    run();
    var storeDraftId = $.urlParam('storedraftid');
    if (storeDraftId > 0) {
        autoLoadReturn();
    }

    function autoLoadReturn() {
        var desiredEntryTaskID = $(".fbutton span.new").attr('class').substring('new '.length);
        returnshow(-1, null, null, desiredEntryTaskID);
        setTimeout(function () {
            $('#selectItems').click();
            $('#StoreDraftName').attr('disabled', 'disabled');
            setTimeout(function () {
                var more = "ID=" + storeDraftId;
                var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=storedraftauto' + '&more=' + more + appendTime();
                var row = getServerValues(_autourl);
                $('#SStoreDraftID').val(row[0]);
                $('#SStoreDraftName').val(row[1]);
                $('#StoreDraftTitle').val(row[1]);
                $('#StoreDraftTitle').attr('disabled', 'disabled');
                $('#SBuyerID').val(row[3]);
                $('#SBuyerName').val(row[4]);
                $('#SVisitorID').val(row[5]);
                $('#SVisitorName').val(row[6]);
                $('#SPursant').val(row[7]);
                $('#SFactorTotalDiscount').val(row[8]);
                $('#SStoreID').val(row[9]);
                $('#SStoreName').val(row[10]);
                if (toFloat(row[8], 0) < 0)
                    $('#SFactorTotalDiscount').val((toFloat(row[8], 0) * -1) + '%');

                fillTable("get.aspx?op=GetXml&qd=storedraftitem&StoreDraftID=" + storeDraftId,
                    '.storedraftTable',
                    addRow);
                $('.storedraftTable tr').click(function () {
                    $(this).toggleClass('selected');
                    $('td', this).toggleClass('selected');
                    updateSelection();
                    return false;
                });
            },
                    500);
        },
            1000);
    }
}