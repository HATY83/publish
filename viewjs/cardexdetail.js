/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-16: file created
*/
function view_cardexdetail() {
    // ------------------------------
    // startup code
    // ------------------------------
    var mID = toInt($('#ID').val(), -1);
    commaInputs('#subDetailForm');
    //monetaryKeys();
    monetaryInputsSet('#subDetailForm');
    insertValidation('#subDetailForm');
}