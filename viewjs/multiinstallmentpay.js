/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-19: file created
*/
function view_multiinstallmentpay() {
    $('#Amount').focus();
    //--------------
    function autoPostPack(event, data, formatted) {
        $('#PersonnelID').val(data[0]);
        $('#LoanID').val(data[2]);
        if (data[2] && toInt(data[2], 0) > 0) {
            var _autourl = 'get.aspx?op=json&table=DocumentAccounting&qd=gettuitiondetail&LoanID=' + data[2];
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

            $('#TuitionMoreInfo').attr("href", "list.aspx?table=loan&View=tuitions&id=" + data[2]);
        }
    }
    // -----------------------------
    // startup code
    // ------------------------------
    autoComplete('Personnel', 'tuitionpersonnelauto', "#PersonnelName", "#PersonnelID", autoPostPack);
    //$('#TuitionMoreInfo').click(function () {
    //    var loanId = $('#LoanID').val();
    //    if (toInt(loanId) > 0)
    //        window.open("list.aspx?table=loan&View=tuitions&id=" + loanId);
    //    return;
    //});

    dateSelect('.dateSelect');
    if ($("#InstallmentPayDate").val() == '')
        $("#InstallmentPayDate").val(_Context.today);
    commaInputs();
    monetaryInputsSet();
    insertValidation();
}