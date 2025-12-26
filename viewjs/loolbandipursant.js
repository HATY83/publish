/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />
function view_loolbandipursant() {
    //----------------
    // startup code
    //------------------
    function doMore() {
        autoComplete('Grouping', 'servicegroupauto', '#GroupingName', '#GroupingID');
        insertValidation('#subDetailForm');
        commaInputs('#subDetailForm');

    }
    doMore();
}