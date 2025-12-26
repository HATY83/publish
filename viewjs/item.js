/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
94-09-12: file created
*/
function view_item() {
    makeChosen();
    // ------------------------------
    // startup code
    // -----------------------------
    dateSelect('.dateSelect')
    setValue('#Status');
    insertValidation();
}