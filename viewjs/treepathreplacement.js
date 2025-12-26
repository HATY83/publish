/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-16: 
- file created
- Date: dateSelect
*/
function view_treepathreplacement() {
    function formatDocumentAccountingResult(data, value) {
        return data[0];// + ' - ' + (data[1] || '<' + Lang.NoComments + '>');
    }
    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#FromNo', '#SFromNo', null, formatDocumentAccounting
    , formatDocumentAccountingResult);
    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#ToNo', '#SToNo', null, formatDocumentAccounting
        , formatDocumentAccountingResult);
    autoCompleteTreePath('#ExistedTreePathName', '#ExistedTreePath', false, 'treesautowithnolevellimitation');
    autoCompleteTreePath('#AlterNativeTreePathName', '#AlterNativeTreePath', false);

    autoCompleteNew({
        table: 'Personnel', qd: 'personnelselectauto', textInput: "#ExistedPersonName", hiddenInput: "#ExistedPersonID"
        , formatItem: function (data, i, n, value) {
            $('#ExistedPersonID').val('');
            return formatPersonnelItem(data);
        }, allowNull: false, above: false
    });

    autoCompleteNew({
        table: 'Personnel', qd: 'personnelselectauto', textInput: "#AlterNativePersonName", hiddenInput: "#AlterNativePersonID"
        , formatItem: function (data, i, n, value) {
            $('#AlterNativePersonID').val('');
            return formatPersonnelItem(data);
        }, allowNull: false, above: false
    });

    insertValidation();
    $('#ToNo').focus();
    $('#FromNo').focus();
}