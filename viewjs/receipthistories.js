/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-30: file created
*/
function view_receipthistories() {
    document.title = Lang.ReceiptHistory;
    function doCommand(com, grid) {
        //return false;
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=DocumentAccountingItems&qd=receipthistory' + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
        (
        {
            url: _url,
            dataType: 'xml',
            colModel:
            [
                { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true, process: displayDocumentAccountingItemId },
                { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                { display: Lang.DocumentAccountingNum, name: 'DocumentAccountingNum', process: displayVoucherNo, sortable: true, css_class: 'width-70 align-center' },
                { display: Lang.DateDocument, name: 'DocumentAccountingDate', sortable: true, process: capturePriceDate, css_class: 'date-cell' },
                { display: Lang.DateDocument, name: 'DocumentAccountingID', process: displayDocumentAccountingId, sortable: true, hide: true, css_class: 'width-70 align-center' },
                { display: Lang.DateDocument, name: 'ReceiptCounter', process: displayReceiptCounter, sortable: true, hide: true, css_class: 'width-70 align-center' },
                { display: Lang.DateDocument, name: 'ReceiptType', process: displayReceiptType, sortable: true, hide: true, css_class: 'width-70 align-center' },
                { display: Lang.Person, name: 'PersonnelName', sortable: true, css_class: 'align-center width-150' },
                { display: Lang.Comments, name: 'Comments', sortable: true, css_class: '' },
                { display: Lang.ShowRemain, name: 'ShowPersonRemain', sortable: false, process: displayShowRemain, css_class: 'width-70 align-center' },
                { display: Lang.ReceiptPrint, name: 'ReceiptPrint', sortable: false, process: displayReceiptPrint, css_class: 'width-70 align-center' },
                { display: Lang.ReceiptPrintWithComment, name: 'ReceiptPrintWithComment', sortable: false, process: displayReceiptPrintWithComment, css_class: 'width-100 align-center' }
            ],
            buttons:
            [
                { name: Lang.Print, bclass: 'print', onpress: doCommand },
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

            height: gridHeight, resizable: gridResizable,
            singleSelect: false,
            //onDoubleClick: function (row, grid, options) {
            //    var id = row.id.substring(3);
            //    show(id);
            //},
            onSuccess: function (grid) {
                postProcessGrid();
                //if (startupID != -1) {
                //    show(startupID);
                //    startupID = -1;
                //}
            }
        });
    }

    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, null, null, null, successCallback);
    }

    function displayDocumentAccountingItemId(celDiv, id) {
        $(celDiv).addClass('_viid');
    }
    function displayDocumentAccountingId(celDiv, id) {
        $(celDiv).addClass('_vid');
    }
    function displayReceiptType(celDiv, id) {
        $(celDiv).addClass('_rt');
    }
    function displayReceiptPrint(celDiv, id) {
        $(celDiv).addClass('_rp');
    }
    function displayReceiptCounter(celDiv, id) {
        $(celDiv).addClass('_rc');
    }
    function displayVoucherNo(celDiv, id) {
        $(celDiv).addClass('_vno');
    }
    function displayReceiptPrintWithComment(celDiv, id) {
        $(celDiv).addClass('_rpc');
    }
    function displayShowRemain(celDiv, id) {
        $(celDiv).html("<input type='checkbox' class='show-remain' checked title='" + Lang.ShowRemain + "'/>");
    }
    function postProcessGrid() {
        setTimeout(function () {
            showVoucherLinks();
        }, 500);
    }
    function showVoucherLinks() {
        setTimeout(function () {
            $('#flexi tr').each(function () {
                var docNo = $('._vno', this).html();
                var receiptCounter = $('._rc', this).html();
                var receiptType = toInt($('._rt', this).html(), -1);
                var id = $('._vid', this).html();
                var docitemid = $('._viid', this).html();
                var report = 'Report';
                if (receiptType === 6 || receiptType === 9) {
                    report = 'fundtotopic';
                } else if (receiptType === 1) {
                    report = 'fundtobank';
                } else if (receiptType === 7 || receiptType === 71) {
                    report = 'topictofund';
                } else if (receiptType === 4) {
                    report = 'recievefromcustomer';
                } else if (receiptType === 8) {
                    report = 'payinstallment';
                }
                //alert(_id);
                if (docNo && docNo != '') {
                    $('._rp', this).html("<a target='_balnk' href='#'>" + Lang.ReceiptPrint + "</a>");
                    $('._rpc', this).html("<a target='_balnk' href='#'>" + Lang.ReceiptPrintWithComment + "</a>");
                    $('._vno', this).html("<a target='_balnk' href='list.aspx?table=DocumentAccounting&id=" + id + "&itemid=" + docitemid + "'>" + $('._vno', this).html() + "</a>");
                }
            });
            $("._rp")
                .on('click',
                    'a',
                    function () {
                        var docNo = $(this).parent().parent().parent().find('._vno a').html();
                        var receiptCounter = $(this).parent().parent().parent().find('._rc').html();
                        var receiptType = toInt($(this).parent().parent().parent().find('._rt').html(), -1);
                        var report = 'Report';
                        if (receiptType === 6 || receiptType === 9) {
                            report = 'fundtotopic';
                        } else if (receiptType === 1) {
                            report = 'fundtobank';
                        } else if (receiptType === 7 || receiptType === 71) {
                            report = 'topictofund';
                        } else if (receiptType === 4) {
                            report = 'recievefromcustomer';
                        } else if (receiptType === 8) {
                            report = 'payinstallment';
                        }
                        var showRemain = 0;
                        if ($(this).parent().parent().parent().find('.show-remain').is(":checked")) {
                            showRemain = 1;
                        }
                        $(this)
                            .attr('href',
                                Router.Generate("print-docreceipt", {
                                    params: { No: docNo, PrintComment: "0", ReceiptCounter: receiptCounter, ShowRemain: showRemain, LoanId: "0", LoanInstallmentId: "0"},
                                    query: { print: "true", report: report }
                                }));
                    });

            $("._rpc")
                .on('click',
                    'a',
                    function () {
                        var docNo = $(this).parent().parent().parent().find('._vno a').html();
                        var receiptCounter = $(this).parent().parent().parent().find('._rc').html();
                        var receiptType = toInt($(this).parent().parent().parent().find('._rt').html(), -1);
                        var report = 'Report';
                        if (receiptType === 6 || receiptType === 9) {
                            report = 'fundtotopic';
                        } else if (receiptType === 1) {
                            report = 'fundtobank';
                        } else if (receiptType === 7 || receiptType === 71) {
                            report = 'topictofund';
                        } else if (receiptType === 4) {
                            report = 'recievefromcustomer';
                        } else if (receiptType === 8) {
                            report = 'payinstallment';
                        }
                        var showRemain = 0;
                        if ($(this).parent().parent().parent().find('.show-remain').is(":checked")) {
                            showRemain = 1;
                        }
                        $(this)
                            .attr('href', Router.Generate("print-docreceipt", {
                                params: { No: docNo, PrintComment: "1", ReceiptCounter: receiptCounter, ShowRemain: showRemain, LoanId: "0", LoanInstallmentId: "0"},
                                    query: { print: "true", report: report }
                                }));
                    });
        }, 500);
        //ValidVoucher
    }

    // ------------------------------
    // startup code
    // ------------------------------
    dateSelect('.dateSelect');
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.ReceiptHistory, parentTitle: Lang.Accounting, parentUrl: 'menu/accounting.aspx' } }));
        setClassAccounting();
    run();
}