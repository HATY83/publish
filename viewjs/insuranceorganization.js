/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_insuranceorganization() {
    // ------------------------------
    // startup code
    // ------------------------------
    dateSelect('.dateSelect');

    //autoComplete('Trees', 'treesauto', '#TreePathName', '#TreePath');
    setChecked("#Enabled");
    setChecked("#Isseryal");
    insertValidation();
}