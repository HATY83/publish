/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
93-01-12: file created
*/
function view_setarrangementforselectedservices() {
    // ------------------------------
    // startup code
    // ------------------------------
    var storeid = $.urlParam('id');
    var more = 'StoreID=' + storeid;
    autoComplete('StoreLayout', 'storlayoutauto', '#StoreLayoutName', '#StoreLayoutID', null, null, null, more, null);
    insertValidation();
}