/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-19: file created
*/
function view_tuitions() {
    var startupID = -1;
    document.title = Lang.Tuition;
    function doCommand(com, grid) {
        if (com == Lang.MultiTuition)
        {
            multiTuitionShow(-1);
            return;
        }
        else if (com == Lang.MultiInstallmentPay) {
            multiInstallmentPayShow(-1);
            return;
        }
        else if (com == Lang.Discount) {
            discountShow(-1);
            return;
        }
        else if (com == Lang.DiscountType) {
            window.open('list.aspx?table=DiscountType')
            return;
        }
        else if (com == Lang.TuitionReport) {
            window.open('reports/accounting/TuitionReport.aspx')
            return;
        }
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=tuition&more=__PrOgrAmconD__' + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.Title, name: 'Title', sortable: true, css_class: 'width-300 align-center' },
                    { display: Lang.Date, name: 'LoanDate', sortable: false, css_class: 'width-100 align-center', process: capturePriceDate },
                    { display: Lang.Person, name: 'PersonName', sortable: false, css_class: 'width-120 align-center' },
                    { display: Lang.AmountPrice, name: 'Amounts', sortable: false, process: showMonetary, css_class: 'width-200 align-center' },
                    { display: Lang.InstallmentNum, name: 'InstallmentNum', sortable: false, css_class: 'width-70 align-center' },
                    { display: Lang.DateOfFirstInstallment, name: 'DateOfFirstInstallment', sortable: false, css_class: 'width-120 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, hide: hideColumn("bank", "loans", "edit"), css_class: 'action-cell' }
                ],
                buttons:
                [
                        { name: Lang.GBNew, bclass: 'new', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "new") },
                        { name: Lang.MultiTuition, bclass: 'new', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "new") },
                        { name: Lang.MultiInstallmentPay, bclass: 'new', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "new") },
                        { name: Lang.Discount, bclass: 'new', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "new") },
                        { name: Lang.ColDel, bclass: 'delete', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "delete") },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "excel") },
                        { separator: true },
                        { name: Lang.DiscountType, bclass: 'new', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "new") },
                        { name: Lang.TuitionReport, bclass: 'new', onpress: doCommand, onaccess: hasAccess("bank", "tuition", "new") }
                ],
                searchitems: null,
                sortname: "Title",
                sortorder: "asc",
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
                    },
                    onSuccess: function (grid) {
                        if (startupID != -1) {
                            show(startupID);
                            startupID = -1;
                        }
                    }
            }
            );
    }

    function showcallback(v, m, f) {
        $('.PayDate').attr('name', 'PayDate');
        $('.DueDate').attr('name', 'DueDate');
        //var installmentAmount;
        //$('.Amount').each(function () {
        //    installmentAmount = toFloat(installmentAmount,0) + toFloat($(this).val(), 0);
        //});
        //$('#InstallmentAmount').val(toFloat(installmentAmount,0));
        var qry = (_Context.id == -1) ? 'tuitioninsert' : 'tuitionupdate';
        return newMastercallback(v, m, f, 'Loan', qry, 'Installment', 'installmentupdate', 'installmentinsert', 'installmentdelete', 'Amount', null, show);
    }
    function show(id, celDiv, successCallback) {

        var fID = getServerValue('getfinanceyear', 'FinanceYear', null);
        if (fID == -1) {
            alert(Lang.NoActiveFinancialYear);
            return false;
        }
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&view=tuition&id=' + id + '&LoanType=2&FinanceYearID=' + fID + appendTime();
        showPopup(_url, showcallback, getDefaultButtons(false, 'bank', "tuition"), null, successCallback);
    }

    function multiTuitionShow(id) {
        if (id > 0) {
            Growl.Notice(Lang.Success, 8000)
            return false;
        }
        _Context.id = -1;
        var fID = getServerValue('getfinanceyear', 'FinanceYear', null);
        if (fID == -1) {
            alert(Lang.NoActiveFinancialYear);
            return false;
        }
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&view=multituition&id=' + id + '&LoanType=2&FinanceYearID=' + fID + appendTime();
        showPopup(_url, multiTuitionShowCallback, getButtons(false, 'bank', "tuition"));
    }


    function multiTuitionShowCallback(v, m, f) {

        $('.fromdate').attr('name', 'FromDate');
        $('.todate').attr('name', 'ToDate');
        var qry = 'tuitioninsert';
        return newMastercallback(v, m, f, 'Loan', qry, 'Installment', 'tuitioninstallmentinsert', 'tuitioninstallmentinsert', 'tuitioninstallmentinsert', 'ToDate', null, multiTuitionShow, null, 'multituitioninsert');

        //return newShowcallback(v, m, f, '', 'multituitioninsert', _Context.table, null, multiTuitionShow, false);
    }

   function multiInstallmentPayShow(id) {
       if (id > 0) {
           Growl.Notice(Lang.Success, 8000)
           return false;
       }
       _Context.id = -1;
        var fID = getServerValue('getfinanceyear', 'FinanceYear', null);
        if (fID == -1) {
            alert(Lang.NoActiveFinancialYear);
            return false;
        }
       var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&view=multiinstallmentpay&id=' + id + '&LoanType=2&FinanceYearID=' + fID + appendTime();
       showPopup(_url, multiInstallmentPayShowCallback, getButtons(false, 'bank', "tuition"));
    }


    function multiInstallmentPayShowCallback(v, m, f) {
        return newShowcallback(v, m, f, '', 'multiinstallmentpay', _Context.table, null, multiInstallmentPayShow, false);
    }

    function discountShow(id) {
        if (id > 0) {
            Growl.Notice(Lang.Success, 8000)
            return false;
        }
        _Context.id = -1;
        var fID = getServerValue('getfinanceyear', 'FinanceYear', null);
        if (fID == -1) {
            alert(Lang.NoActiveFinancialYear);
            return false;
        }
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&view=tuitiondiscount&id=' + id + appendTime();
        showPopup(_url, discountShowCallback, getButtons(false, 'bank', "tuition"));
    }


    function discountShowCallback(v, m, f) {

        return newMasterscallback(v, m, f, 'DiscountType', 'getdiscounttypeid', 'DocumentAccountingItems,DocumentAccountingItems'
            , 'tuitiondiscount,tuitiondiscount'
            , 'tuitiondiscount,tuitiondiscount'
            , 'tuitiondiscount,tuitiondiscount'
            , 'PersonGroupName,PersonName'
            , null, null, discountShow);

        //return newShowcallback(v, m, f, '', 'tuitiondiscount', _Context.table, null, discountShow, false);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    checkAccess(['bank,tuition']);
    checkLevel(2);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Tuition, parentTitle: Lang.BankAndCheck, parentUrl: 'menu/bank.aspx'} }));
    setClassBank();
    run();
}