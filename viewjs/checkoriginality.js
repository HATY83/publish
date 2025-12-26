/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-11: combined with salesinvoice
    92-10-30: file created
*/
function view_checkoriginality() {
    $("#tableBarcode").smartTable();
    var bcnt = 0;
    function addBarcodeRow(node) {

        var barCodeTrakingCode = "";
        if (node != null) {
            barCodeTrakingCode = getNodeVal(node, "BarCodeTrakingCode", "56789");
        }

        var row = '<tr>';

        row += '<td class="align-center row-number" data-th="' + Lang.Row + '">' + (bcnt + 1) + '</td>'; // Row

        row += '<td data-th="' + Lang.CommodityName + '">' // CommodityName
        row += '<input type="hidden" class="barcodetrakingcode" id=bc_' + bcnt + ' name="BarcodeTrakingCode" value="' + getNodeVal(node, "BarcodeTrakingCode", "") + '" />'
        row += '<input type="hidden" class="storedraftitemoriginalityid" id=sdio_' + bcnt + ' name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
        row += '<input type="text" id="b_' + bcnt + '" value="' + getNodeVal(node, "BarCode", '') + '"  class="barcode full-width form-control input-sm" />'
        row += '</td > ';

        row += '<td class="acc" data-th="' + Lang.Discount + '">' // Discount
            + '<input type="text" id="c_' + bcnt + '" name="Count" value="' + getNodeVal(node, "Count", 0) + '" class="count  form-control input-sm align-center" />'    
        + '</td>';
        if (barCodeTrakingCode == "") {
            row += '<td class="align-center action-remove">'
                + '<input type="button" id="io_' + bcnt + '" name="InquiryOriginality" value="' + Lang.InquiryOriginality + '" class="inquiryoriginality btn input-sm btn-primary" />'
                + '</td>';
        } else {
            row += '<td class="align-center action-remove">'
                + '<input type="button" id="ro_' + bcnt + '" name="ReactivationOriginality" value="' + Lang.ReactivationOriginality + '" class="reactivationoriginality btn input-sm btn-danger" />'
                + '</td>';
        }

        row += '</tr>';
        bcnt++;
        return row;
    }

    function addClick() {

        var table = $("#tableBarcode");
        $('tr:last', table).after(addBarcodeRow(null));
        var lastRow = $('tr:last', table);
        Growl.Notice(Lang.RowAddedSuccessfully);

        $('.inquiryoriginality').click(function () {
            var elm = $(this);
            inquiryOriginalityClick(elm, preScriptionWebServiceType);
        });

        $('.barcode', lastRow).focus();

        $('.barcode', lastRow).blur(function () {
            var val = $(this).val();
            if (val != '' && val.length > 20)
                $(this).val(val.substring(18, 38))

        });
    }
    // ------------------------------
    // startup code
    // ------------------------------
    fillTable("get.aspx?op=GetXml&qd=storedraftitemoriginality&StoreDraftItemID=" + $('#StoreDraftItemID').val(), '#tableBarcode', addBarcodeRow);
    var preScriptionWebServiceType = toInt($('#PreScriptionWebServiceType1').val());

    $('.reactivationoriginality').click(function () {
        var elm = $(this);      
        inquiryOriginalityClick(elm, preScriptionWebServiceType);
    });

    $('.add').click(function () {
        addClick();
    });

    addClick();

    function inquiryOriginalityClick(elm, type) {
        //var maxCount = toInt($('#MaxCount').val(), 0);
        var count = 0;
        //$('.count').each(function () {
        //    var elm = $(this);
        //    count += toInt(elm.val(), 0);
        //});
        //if (maxCount > 0 && count > maxCount)
        //{
        //    Growl.Error(Lang.OriginalityMaxCountControlMsg, 4000);
        //    return
        //}
        var id = elm.attr('id');
        id = id.substring(id.indexOf('_') + 1);
       var drugCode = $('#GenericCode').val();
       var barCode = $('#b_' + id).val();
       var barcodeTrakingCode = $('#bc_' + id).val();
       var tCode = $('#PreScriptionTrackingCode1').val();
       count = $('#c_' + id).val();
        var storedraftItemId = $('#StoreDraftItemID').val();
        var storedraftId = $('#StoreDraftID').val();

        var _url = "set.aspx?op=PrescriptionFetch&snewmethod=1&type=" + type + "&subType=originality&drugCode=" + drugCode + "&barcode=" + barCode
            + "&tCode=" + tCode + "&count=" + count + "&storedraftItemId=" + storedraftItemId
            + "&bTCode=" + barcodeTrakingCode + "&sId=" + storedraftId + appendTime();

        $.ajax({
            type: "GET",
            url: _url,
            async: false,
            success: function (html) {
                var res = JSON.parse(html);
                var msgList = '';
                $("#Warning1").empty();
                if (res.type == 'warning') {
                    if (!(typeof (res.msg) == 'string')) {
                        var warnings = res.msg;
                        for (i = 0; i < warnings.length; i++) {
                            msgList += '<p>' + warnings[i].WarningMessage + '</p >';
                        }
                    } else {
                        msgList = res.msg;
                    }
                    $("#Warning1").html('<br /><div class="alert alert-warning alert-dismissible">' + msgList + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    //alert(html);
                }
                else if (res.type == 'error') {
                    if (!(typeof (res.msg) == 'string')) {
                        var errors = res.msg;
                        for (i = 0; i < errors.length; i++) {
                            msgList += '<p>' + errors[i].ErrorMessage + '</p >';
                        }
                    } else {
                        msgList = res.msg;
                    }
                    $("#Warning1").html('<br /><div class="alert alert-danger alert-dismissible">' + msgList + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    //alert(html);
                }
                else if (res.type == 'ok') {
                    if (toInt(barcodeTrakingCode, 0) > 0) { // delete request
                        $("#Warning1").html('<br /><div class="alert alert-success alert-dismissible">' + res.msg + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                        elm.parent().parent().hide();
                        $('tr:last .barcode', '#tableBarcode').focus();
                    } else {
                        $("#Warning1").html('<br /><div class="alert alert-success alert-dismissible">' + Lang.Success + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                        addClick();
                    }
                }
                else {
                    Growl.Error(html, 6000);
                }
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert('Status=' + xhr.status + ' StatusText=' + xhr.statusText + ' thrownError=' + thrownError);
            }
        });
    };
  
}