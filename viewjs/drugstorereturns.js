/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-11-12: 
    - file created
*/
function view_drugstorereturns() {
    document.title = Lang.ReturnInvoice;
    var mediumDisply = false;
    if ($(window).width() <= 1025) {
        mediumDisply = true;
    }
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
        if (isNew && com != Lang.GBNew) {
            var desiredEntryTaskID = $(".fbutton span:contains(" + com + ")").attr('class').substring('new '.length);
            //alert(desiredEntryTaskID);
            show(-1, null, null, desiredEntryTaskID);
        }
        else
            generalCommand(com, grid, show);
    }
    function run() {
        autoComplete('TasK', 'returnphase', "#fTaskName", "#fTaskID");
        autoComplete('InsuranceType', 'insurancetypeauto1', "#fInsuranceTypeName", "#FInsuranceTypeID");
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorereturn&more=__PrOgrAmconD__' + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                    { display: Lang.RefuseNo, name: 'NOSerial', sortable: true, css_class: 'width-100 align-center' },
                        { display: Lang.RefuseDate, name: 'ReturnDate', process: capturePriceDate, sortable: true, css_class: 'date-cell' },
                        { display: Lang.SaveTime, name: 'Time', sortable: true, css_class: 'width-70 align-center' },
                    { display: Lang.Store, name: 'StoreName', sortable: false},
                    { display: Lang.Inventory, name: 'StoreKeeperName', sortable: true, css_class: 'width-200 align-center', hide: true },
                    { display: Lang.Accountant, name: 'AccountantName', sortable: true, hide: true },
                    { display: Lang.Buyer, name: 'BuyerName', sortable: true, css_class: 'width-200 align-center' },
                        { display: Lang.PreStatus, name: 'PreTaskName', sortable: true, css_class: 'width-80 align-center', hide: mediumDisply },
                        { display: Lang.Status, name: 'TaskName', sortable: false, css_class: 'width-100 align-center'},
                    { display: '', name: 'WorkflowColor', css_class: 'WorkflowColor', hide: true },
                    { display: Lang.Status, name: 'VoucherID', hide: true, process: displayVoucherID },
                    { display: Lang.Status, name: 'DocItemID', hide: true, process: displayDocItemID },
                    { display: Lang.DocumentNumber, name: 'VoucherNo', sortable: false, process: displayVoucherNo, css_class: 'width-90 align-center' },
                        { display: Lang.NumPrints, name: 'NumPrints', sortable: true, css_class: 'width-50 align-center', hide: mediumDisply },
                    { display: Lang.TotalS, name: 'FinalPrice', sortable: true, process: showMonetary, css_class: 'width-80 align-center', footer: 'sum' },
                    { display: Lang.CashReturn, name: 'IsCashReturn', sortable: true, process: showBool, css_class: 'width-80 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, hide: hideColumn("sales", "return", "edit"), css_class: 'action-cell' }
                ],
                    buttons: getBtns(),
                   //[
                   //    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                   //    { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                   //    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                   //    { separator: true },
                   //   // { name: Lang.Print, bclass: 'print', onpress: doCommand },
                   //    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                   //],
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
                    show(id);
                },
                onSuccess: function (grid) {
                    postProcessGrid();
                    if (startupID != -1) {
                        show(startupID);
                        startupID = -1;
                    }
                }
            }
            );
    }
    function getBtns() {
        var btns = [];
        btns = getTaskGridButtons(WorkflowTypeEnum.Return, doCommand, "sales", "return");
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

    function showcallback(v, m, f) {
        if (v == 'New' && toInt(f.DesiredEntryTaskID, -1) > 0) {
            show(-1, null, null, f.DesiredEntryTaskID);
            return -1;
        }
        if (v == 'TaskImpls') {
            showTaskImpls(_Context.id, WorkflowTypeEnum.Return);
            return false;
        }
        if (v == 'ChangeLog') {
            showLogChange(_Context.table, _Context.id, WorkflowTypeEnum.Return);
            return false;
        }
        if (v == 'Print') {
            applyPrintFields(_Context.table);
            printSubform();
            return false;
        }
        if (v == 'Cancel')
            return true;
        var startFinanceDate, returnDate;
        if (_options.dateType == "fa") {
            startFinanceDate = moment.from(_Context.fyStart, 'fa', 'YYYY/MM/DD');
            returnDate = moment.from(f.ReturnDate, 'fa', 'YYYY/MM/DD');
        } else {
            startFinanceDate = moment(_Context.fyStart, 'DD/MM/YYYY');
            returnDate = moment(f.ReturnDate, 'DD/MM/YYYY');
        }
        if (returnDate < startFinanceDate && f.ReturnFromPastYear !== "on") {
            alert(Lang.ReturnDateMustBeGreaterThanFinanceYearStart);
            return false;
        }

        if (!$("#ReturnFromPastYear").is(':checked') && !IsAllowReturnedAmount(v, m, f))
            return false;

        _Context.priceDate = f.ReturnDate;
        var qry = (_Context.id == -1) ? 'returninsert' : 'returnupdate';
        if (v != 'OK' && v != 'New') {
            var taskMsg = f.ConfirmTaskMsg;
            //var taskMsg = prompt(Lang.ConfirmTaskMsg, '');
            //if (taskMsg == null)
            //    return false;
            _Context.success = false;
            generalMastercallback('OK', m, f, 'Returns', qry, 'ReturnItem'
                , 'returnitemupdate', 'returniteminsert', 'returnitemdelete', 'StoreServiceID', null, show, true);
            if (!_Context.success)
                return false;
            var more = '&RelatedID=' + f.MasterID + '&NextTaskID=' + v + '&UserID=' + _Context.userID + '&Type=' + WorkflowTypeEnum.Return
                + '&Msg=' + encodeURIComponent(taskMsg) + '&FileName=' + encodeURIComponent(f.FileName);
            if (runQuery('dotransition', 'TaskImpl', more)) {
                setTimeout(function () { $("#flexi").flexReload(); }, 200);
                return true;
            }
            return false;
        }

        if (!checkWorkflowStatus(f))
            return false;

        if (!checkProgramStatus())
            return false;

        return newMastercallback(v, m, f, 'Returns', qry, 'ReturnItem'
                , 'returnitemupdate', 'returniteminsert', 'returnitemdelete', 'StoreServiceID', null, show, null, 'returnextra');
    }

    function show(id, celDiv, successCallback, desiredEntryTaskID) {
        var btns;
        if (id == -1) {
            btns = getDefaultButtons();
        }
        else {
            btns = getTaskButtons(WorkflowTypeEnum.Return, id, false, "sales", "return");
        }
        var fID = getServerValue('getfinanceyear', 'FinanceYear', null);
        if (fID == -1) {
            alert(Lang.NoCurYear);
            return false;
        }
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&view=drugstorereturn&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + '&FinanceYearID=' + fID;
        if (desiredEntryTaskID)
            _url += '&DesiredEntryTaskID=' + desiredEntryTaskID;
        _url += appendTime();
        showPopup(_url, showcallback, btns, null, successCallback, true);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    dateSelect('.dateSelect');
    checkAccess(['drugstore,shopreturninvoice']);

    $('#fTime_von, #fTime_bis').timeEntry(); //برای نمایش آیکون مربوط به ساعت
    $('#fTime_von').keyup(function () {
        if ($('#fTime_bis').val() == "")
            $('#fTime_bis').val("23:59");
    });
    $('#fTime_bis').keyup(function () {
        if ($('#fTime_von').val() == "")
            $('#fTime_von').val("00:00");
    });

    //storeMode = $.urlParam('menu') != 'accountinga';
    //if (storeMode) {
    //    $("#bar").prepend(breadcrumb({pageInfo: {pageTitle: _Context.title, parentTitle: Lang.MStoreForms, parentUrl: 'menu/storeforms.aspx'} }));
    //    setClassStoreForms();
    //}
    //else {
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.ReturnInvoice, parentTitle: Lang.SellAndBuy, parentUrl: 'menu/sales.aspx'} }));
        setClassSales();
    //}
    $('.store').hide();
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    $('#chprint').click(function () { choosePrintFields(_Context.table); });
    run();
}