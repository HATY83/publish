/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
93-04-10: 
- file created
*/
function view_documentaccountingshift() {

    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#FromNo', '#SFromNo', null, formatDocumentAccounting, formatDocumentAccountingResultNew);
    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#ToNo', '#SToNo', null, formatDocumentAccounting, formatDocumentAccountingResultNew);
    insertValidation();
    $('#ToNo').focus();
    $('#FromNo').focus();
}