/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-19: file created
*/
function view_tuition() {
    makeChosen();
    $("#tableInstallment").smartTable();
    $("#tableDiscount").smartTable();
    tabify("#detailForm");
    var cnt = 0;
    var cnt1 = 0;
    var mID = -1;
    // ---------------------
    // Add Rows
    // ---------------------
    function addInstallment(node) {
        var payStatus = toInt(getNodeVal(node, "PayStatus") , 0)
        var row = '<tr class="tuitioninstallmentnotpaidrow">';
        var payStatusText = Lang.NotPaid;
        if (payStatus == 1) {
            row = '<tr class="tuitioninstallmentpaidrow">';
            payStatusText = Lang.Paid;
        }

        row += '<td class="row-cell tuitioninstallmenttd" data-th="' + Lang.Row + '" >' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.FromDate + '" class="tuitioninstallmenttd">'
            + '<input type="hidden" id="i_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="hidden"  name="LoanID" value="' + getNodeVal(node, "LoanID", -1) + '" />'
            + getNodeVal(node, "InstallmentFromDate")
            + '</td>';

        row += '<td data-th="' + Lang.ToDate + '" class="tuitioninstallmenttd">'
            + getNodeVal(node, "InstallmentToDate")
            + '</td>';

        row += '<td data-th="' + Lang.MainInstallmentAmount + '" class="tuitioninstallmenttd">'
            + numberWithCommas(toMonetary(toFloat(getNodeVal(node, "MainAmount"), 0)))
            + '</td>';

        row += '<td data-th="' + Lang.AmountPrice + '" class="tuitioninstallmenttd">'
            + numberWithCommas(toMonetary(toFloat(getNodeVal(node, "Amount"), 0)))
            + '</td>';

        row += '<td data-th="' + Lang.Remain + '" class="tuitioninstallmenttd">'
            + numberWithCommas(toMonetary(toFloat(getNodeVal(node, "InstallmentAmountRemain"), 0)))
            + '</td>';

        row += '<td data-th="' + Lang.PayStatus + '" class="tuitioninstallmenttd">'
            + payStatusText
            + '</td>';

        row += '<td data-th="' + Lang.PayDate + '" class="tuitioninstallmenttd">'
            + getNodeVal(node, "PayDate")
            + '</td>';

        row += '<td data-th="' + Lang.DocumentAccountingNum + '" class="tuitioninstallmenttd">'
            + "<a target='_blank' href='list.aspx?table=DocumentAccounting&id=" + getNodeVal(node, "DocumentAccountingID") + "&itemid=" + getNodeVal(node, "DocumentAccountingItemID") + "'>" + getNodeVal(node, "DocNo") + "</a>"
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '" class="tuitioninstallmenttd">'
            + getNodeVal(node, "Comment")
            + '</td>';

             //loanType
        if (getNodeVal(node, "DocNo", '') != '') {
                row += '<td data-th="' + Lang.ReceiptPrint + '" class="tuitioninstallmenttd">'

                    + '<a target="_balnk" href="' +
                    Router.Generate("print-docreceipt", {
                        params: { No: getNodeVal(node, "DocNo"), PrintComment: 0, ReceiptCounter: getNodeVal(node, "ReceiptCounter"), ShowRemain: 1, LoanId: mID, LoanInstallmentId: getNodeVal(node, "ID", -1) }, query: { print: "true", report: 'payinstallment_ku' }
                    })
                    + '">' + Lang.ReceiptPrint + '</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'

                    //+ '<a target="_balnk" href="' +
                    //Router.Generate("print-docreceipt", {
                    //    params: { No: getNodeVal(node, "DocNo"), PrintComment: 1, ReceiptCounter: getNodeVal(node, "ReceiptCounter"), ShowRemain: 1, LoanId: mID, LoanInstallmentId: getNodeVal(node, "ID", -1) }, query: { print: "true", report: 'payinstallment_ku' }
                    //})
                    //+ '">' + Lang.ReceiptPrintWithComment + '</a>'

                    + '</td>';
            } else
            {
                row += '<td data-th="' + Lang.Print + '" class="tuitioninstallmenttd"></td>'
            }

        //row += '<td class="align-center action-remove">'
        //    + '<a class="btn btn-danger btn-xs btn-block btn-remove removeinstallment" id="ri_' + cnt + '">'
        //    + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
        //    + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
        //    + '</a>'
        //    + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }
    function addDiscount(node) {
        if (cnt1 == 0)
            $('.empty-row').hide();

        var row = '<tr>';

        row += '<td class="row-cell tuitioninstallmenttd" data-th="' + Lang.Row + '" >' + (cnt1 + 1) + '</td>';

        row += '<td data-th="' + Lang.Name + '" class="tuitioninstallmenttd">'
            + '<input type="hidden" id="i_' + cnt1 + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="hidden"  name="LoanID" value="' + getNodeVal(node, "LoanID", -1) + '" />'
            + getNodeVal(node, "Title")
            + '</td>';

        row += '<td data-th="' + Lang.DiscountAmount + '" class="tuitioninstallmenttd">'
            + numberWithCommas(toMonetary(toFloat(getNodeVal(node, "DiscountAmount"), 0)))
            + '</td>';

        row += '<td data-th="' + Lang.PayDate + '" class="tuitioninstallmenttd">'
            + getNodeVal(node, "PayDate")
            + '</td>';

        row += '<td data-th="' + Lang.DocumentAccountingNum + '" class="tuitioninstallmenttd">'
            + "<a target='_blank' href='list.aspx?table=DocumentAccounting&id=" + getNodeVal(node, "DocumentAccountingID") + "&itemid=" + getNodeVal(node, "DocumentAccountingItemID") + "'>" + getNodeVal(node, "DocNo") + "</a>"
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '" class="tuitioninstallmenttd">'
            + getNodeVal(node, "Comment")
            + '</td>';

            row += '<td data-th="' + Lang.ReceiptPrint + '" class="tuitioninstallmenttd">'

                + '<a target="_balnk" href="' +
                Router.Generate("print-docreceipt", {
                    params: { No: getNodeVal(node, "DocNo"), PrintComment: 0, ReceiptCounter: getNodeVal(node, "ReceiptCounter"), ShowRemain: 1 }, query: { print: "true", report: 'payinstallment' }
                })
                + '">' + Lang.ReceiptPrint + '</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'

                + '<a target="_balnk" href="' +
                Router.Generate("print-docreceipt", {
                    params: { No: getNodeVal(node, "DocNo"), PrintComment: 1, ReceiptCounter: getNodeVal(node, "ReceiptCounter"), ShowRemain: 1 }, query: { print: "true", report: 'payinstallment' }
                })
                + '">' + Lang.ReceiptPrintWithComment + '</a>'

                + '</td>';

        //row += '<td class="align-center action-remove">'
        //    + '<a class="btn btn-danger btn-xs btn-block btn-remove removeinstallment" id="ri_' + cnt + '">'
        //    + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
        //    + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
        //    + '</a>'
        //    + '</td>';

        row += '</tr>';
        cnt1++;
        return row;
    }
    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]);
    }

    // -----------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#MasterID').val(), -1);
    var parentId = toInt($('#ParentID').val(), 0);
    if (parentId > 0)
    {
        $('#InstallmentNum').attr('readonly', true);
        $('#DateOfFirstInstallment').attr('readonly', true);
    }
    fillTable("get.aspx?op=GetXml&qd=tuitioninstallment&LoanID=" + mID, '#tableInstallment', addInstallment);    
    fillTable("get.aspx?op=GetXml&qd=gettuitiondiscount&LoanID=" + mID, '#tableDiscount', addDiscount);
    setValue('.PayStatus');
    setValue('#Status');
    dateSelect('.dateSelect');
    function doMore() {
        commaInputs();
        insertValidation();

        var _autourl = 'get.aspx?op=json&table=DocumentAccounting&qd=gettuitiondetail&LoanID=' + mID;
        $.ajax({
            type: "GET",
            url: _autourl,
            success: function (data) {
                if (data != '[]') {
                    tuitionDetail = JSON.parse(data)[0];
                    $('#Total').html(numberWithCommas(toMonetary(toFloat(tuitionDetail.Total, 0))))
                    $('#PayDiscount').html(numberWithCommas(toMonetary(toFloat(tuitionDetail.PayDiscount, 0))))
                    $('#LoanAmountAfterDiscount').html(numberWithCommas(toMonetary(toFloat(tuitionDetail.LoanAmountAfterDiscount, 0))))
                    $('#Paid').html(numberWithCommas(toMonetary(toFloat(tuitionDetail.Paid, 0))))
                    $('#OtherDiscount').html(numberWithCommas(toMonetary(toFloat(tuitionDetail.OtherDiscount, 0))))
                    $('#Remain').html(numberWithCommas(toMonetary(toFloat(tuitionDetail.Remain, 0))))
                    
                }
            }
        });

    }
    autoCompleteFree('Personnel', 'personnelselectauto', '#BorrowerName', '#BorrowerID', null
        , function (data, i, n, value) {
            //$('#BuyerID').val('');
            return formatPersonnelItem(data);
        });
    //setValue('#LoanDate');
    monetaryInputsSet(null, '#LoanDate');
    doMore();
}