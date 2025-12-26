/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-16: file created
*/
function view_discountcode() {
    // ------------------------------
    // startup code
    // -----------------------------
    if (_Context.isStoreUser) {
        autoComplete('Users', 'vendordiscountcodeuserauto', '#UserName', '#UserID');
    } else {
        autoComplete('Users', 'discountcodeuserauto', '#UserName', '#UserID');
    }
    makeChosen();
    dateSelect('.dateSelect');
    setValue('#TargetType');
    insertValidation();
}