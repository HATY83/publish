/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
93-01-12: file created
*/
function view_updateselectedservices() {
    // ------------------------------
    // startup code
    // ------------------------------
    setChecked("#Enabled");
    setChecked("#HasTechnicalRight");
    autoComplete('ServiceType', 'servicetypeauto', "#ServiceTypeName", "#ServiceTypeID", function (event, data, formatted) {
        $("#ServiceTypeName").val($("#ServiceTypeName").val());
        $("#ServiceTypeID").val($("#ServiceTypeID").val());
        //showTypeDiv();
    }, function (data, i, n, value) {
        return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Code + ': ' + data[2] + '</div>';
    });
    insertValidation();
}