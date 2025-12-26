function view_storedrafttaxinvoice() {
    var ID = $("#ID").val();
    var sID = parseInt($("#StoreDraftID").val(), 0);
    if (ID == -1) {
        $('.hasTax').hide();
        var invoicetype = getSettings("InvoiceType");
        if (invoicetype != "") {
            $("#InvoiceType").attr("v", invoicetype);
        }
        var subject = getSettings("Subject");
        if (subject != "") {
            $("#Subject").attr("v", subject);
        }
        var template = getSettings("InvoiceTemplate");
        if (template != "") {
            $("#Template").attr("v", template);
        }
        var settlementmethod = getSettings("SettlementMethod");
        if (settlementmethod != "") {
            $("#SettlementMethod").attr("v", settlementmethod);
        }
        var invoicepaymethod = getSettings("InvoicePayMethod");
        if (invoicepaymethod != "") {
            $("#PayMethodInvoice").attr("v", invoicepaymethod);
        }
        else if (sID > 0) {
            var payMethod = parseInt(getServerValue('getstoredraftpaymethod', 'StoreDraft', 'StoreDraftID=' + sID), 0);
            if (payMethod == 0) {
                $("#SettlementMethod").attr("v", "1");
                $("#PayMethodInvoice").attr("v", "3");
            }
            if (payMethod == 1) {
                $("#SettlementMethod").attr("v", "2");
                $("#PayMethodInvoice").attr("v", "1");
            }
            if (payMethod == 2) {
                $("#SettlementMethod").attr("v", "2");
                $("#PayMethodInvoice").attr("v", "8");
            }
            if (payMethod == 3) {
                $("#SettlementMethod").attr("v", "3");
                $("#PayMethodInvoice").attr("v", "8");
            }
            if (payMethod == 4) {
                $("#SettlementMethod").attr("v", "1");
                $("#PayMethodInvoice").attr("v", "4");
            }
            if (payMethod == 5) {
                $("#SettlementMethod").attr("v", "2");
                $("#PayMethodInvoice").attr("v", "1");
            }
        }
        else {
            $("#PayMethodInvoice").attr("v", "3");
        }
    }
    else {
        fillTable("get.aspx?op=GetXml&qd=getstoredrafttaxinvoice&StoreDraftID=" + sID, '#OtherInvoices', addRow);
    }
    var cnt = 0;
    function addRow(node) {
        var row = '<hr><div class="row">';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <input type="hidden" id="id_'+ cnt + '" name="ID" value="' + getNodeVal(node, "ID", '-1') + '" />\
                        <input type="hidden" id="irt_'+ cnt + '" name="InvoiceRecordType" value="' + getNodeVal(node, "InvoiceRecordType", '-1') + '" />\
                        <label for="No" class="left-aligned-label control-label col-xs-12 col-sm-4">'+Lang.FactorNo+'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <input type="text" id="no_'+ cnt + '" name="No" value="' + getNodeVal(node, "No", '') + '" class="form-control input-sm" readonly="readonly" />\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <label for="Status" class="left-aligned-label control-label col-xs-12 col-sm-4">'+Lang.Status+'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <select id="is_'+ cnt + '" name="InvoiceStatus" v="' + getNodeVal(node, "Status", '0') + '" class="chosen-select chosen-rtl InvoiceStatus" disabled>\
                                <option value="0">'+ Lang.NotSend +'</option>\
                                <option value="1">'+ Lang.SmsStatusSent +'</option>\
                                <option value="2">'+ Lang.Sending +'</option>\
                                <option value="3">'+ Lang.SmsStatusFailed +'</option>\
                            </select>\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <label for="InvoiceType" class="left-aligned-label control-label col-xs-12 col-sm-4">'+ Lang.InvoiceType +'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <select id="it_'+ cnt + '" name="InvoiceType" v="' + getNodeVal(node, "Type", '1') + '" class="chosen-select chosen-rtl InvoiceType">\
                                <option value="1">'+ Lang.FirstType +'</option>\
                                <option value="2">'+ Lang.SecondType +'</option>\
                            </select>\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <label for="Subject" class="left-aligned-label control-label col-xs-12 col-sm-4">'+ Lang.Subject +'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <select id="s_'+ cnt + '" name="Subject" v="' + getNodeVal(node, "Subject", '1') + '" class="chosen-select chosen-rtl Subject">\
                                <option value="1">'+ Lang.RecordStatusNew +'</option>\
                                <option value="2">'+ Lang.Reformative +'</option>\
                                <option value="3">'+ Lang.Cancellation +'</option>\
                                <option value="4">'+ Lang.ReturnInvoice +'</option>\
                            </select>\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <label for="Template" class="left-aligned-label control-label col-xs-12 col-sm-4">'+ Lang.InvoiceTemplate +'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <select id="tem_'+ cnt + '" name="Template" v="' + getNodeVal(node, "Template", '1') + '" class="chosen-select chosen-rtl Template">\
                                <option value="1">'+ Lang.Sale +'</option>\
                                <option value="2">'+ Lang.SaleCurrency +'</option>\
                                <option value="3">'+ Lang.Jewelry +'</option>\
                                <option value="4">'+ Lang.Contracting +'</option>\
                                <option value="5">'+ Lang.UtilityBills +'</option>\
                                <option value="6">'+ Lang.Airfare +'</option>\
                                <option value="7">'+ Lang.Export +'</option>\
                            </select>\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <label for="SettlementMethod" class="left-aligned-label control-label col-xs-12 col-sm-4">'+ Lang.SettlementMethod +'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <select id="sm_'+ cnt + '" name="SettlementMethod" v="' + getNodeVal(node, "SettlementMethod", '1') + '" class="chosen-select chosen-rtl SettlementMethod">\
                                <option value="1">'+ Lang.PayMethodCash +'</option>\
                                <option value="2">'+ Lang.Debt +'</option>\
                                <option value="3">'+ Lang.CashDebt +'</option>\
                            </select>\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="col-xs-12 col-sm-6 col-md-4 form-group-container">\
                    <div class="form-group">\
                        <label for="PayMethodInvoice" class="left-aligned-label control-label col-xs-12 col-sm-4">'+ Lang.PayMethodName +'</label>\
                        <div class="col-xs-12 col-sm-8">\
                            <select id="pi_'+ cnt + '" name="InvoicePayMethod" v="' + getNodeVal(node, "PayMethod", '1') + '" class="chosen-select chosen-rtl PayMethodInvoice">\
                                <option value="1">'+ Lang.Check +'</option>\
                                <option value="2">'+ Lang.Tahator +'</option>\
                                <option value="3">'+ Lang.PayMethodCash +'</option>\
                                <option value="4">'+ Lang.POS +'</option>\
                                <option value="5">'+ Lang.BasketPayMethodOnline +'</option>\
                                <option value="6">'+ Lang.CardToCard +'</option>\
                                <option value="7">'+ Lang.MoveToAccount +'</option>\
                                <option value="8">'+ Lang.Other +'</option>\
                            </select>\
                        </div>\
                    </div>\
                </div>';
        row += '<div class="row margin-40-top clear">\
                    <div class="col-xs-12 col-sm-6 form-group-container hasTax">\
                        <div class="form-group">\
                            <label for="TaxID" class="left-aligned-label control-label col-xs-12 col-sm-3">'+ Lang.TaxID +'</label>\
                            <div class="col-xs-12 col-sm-9">\
                                <input type="text" id="tid_'+ cnt +'" name="TaxID" value="' + getNodeVal(node, "TaxID", '') + '" class="form-control input-sm" readonly="readonly" />\
                            </div>\
                        </div>\
                    </div>\
                    <div class="col-xs-12 col-sm-6 form-group-container hasTax">\
                        <div class="form-group">\
                            <label for="ReferenceNumber" class="left-aligned-label control-label col-xs-12 col-sm-3">'+ Lang.TrackingCode +'</label>\
                            <div class="col-xs-12 col-sm-9">\
                                <input type="text" id="rn_'+ cnt + '" name="ReferenceNumber" value="' + getNodeVal(node, "ReferenceNumber", '') + '" class="form-control input-sm" readonly="readonly" />\
                            </div>\
                        </div>\
                    </div>\
                    <div class="col-xs-12 col-sm-6 form-group-container hasTax">\
                        <div class="form-group">\
                            <label for="ReferenceTaxID" class="left-aligned-label control-label col-xs-12 col-sm-3">'+ Lang.ReferenceTaxID +'</label>\
                            <div class="col-xs-12 col-sm-9">\
                                <input type="text" id="rtid_'+ cnt + '" name="ReferenceTaxID" value="' + getNodeVal(node, "ReferenceTaxID", '') + '" class="form-control input-sm" />\
                            </div>\
                        </div>\
                    </div>\
                </div>\
                <div class="row clear margin-20-top">\
                    <div class="col-xs-12 form-group-container has-error">\
                        <div class="form-group">\
                            <label for="ErrorMessage" class="left-aligned-label control-label col-xs-12 col-sm-1">'+ Lang.Errors +'</label>\
                            <div class="col-xs-12 col-sm-11">\
                                <textarea id="em_'+ cnt + '" name="ErrorMessage" rows="8" class="form-control">' + getNodeVal(node, "ErrorMessage", '') + '</textarea>\
                            </div>\
                        </div>\
                    </div>\
                </div>\
            </div>';
        
        cnt++;
        return row;
    }
    setValue(".InvoiceType");
    setValue(".Subject");
    setValue(".Template");
    setValue(".SettlementMethod");
    setValue(".PayMethodInvoice");
    setValue(".InvoiceStatus");
    debugger;
    var status = $(".InvoiceStatus");
    status.each(function () {
        debugger;
        if ($(this).val() != "3") {
            $(this).parents('.row').find('.has-error').hide();
        }
    });
    
    insertValidation();
}