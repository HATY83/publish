/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-23: file created
*/
function view_insurancefield() {

    // ------------------------------
    // startup code
    // ------------------------------
        var more = "Used=1";
        autoComplete('Fields', 'enumauto1', "#DisplayValue", "#Value"
                , null, null, null, more);
    insertValidation();
}