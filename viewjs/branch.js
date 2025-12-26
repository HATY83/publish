/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
1402-08-06: file created
*/
function view_branch() {
    // ------------------------------
    // startup code
    // ------------------------------
    if ($('#ID').val() == -1)
        $('#Enabled').attr("checked", 'checked');
    else
        setChecked("#Enabled");
    insertValidation();
}