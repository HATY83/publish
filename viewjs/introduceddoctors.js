/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-05: file created
*/
function view_introduceddoctors() {
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                    { display: Lang.Name, name: 'Name', sortable: true, css_class: 'width-80 align-center' },
                    { display: Lang.OfficeTel, name: 'OfficeTel', sortable: true, css_class: 'width-80 align-center' },
                    { display: Lang.OfficeAddress, name: 'OfficeAddress', sortable: true, css_class: 'width-150 align-center' },
                    { display: Lang.Comments, name: 'Comments', sortable: true },
                    { display: Lang.IsChecked, name: 'IsChecked', sortable: true, process: showBool, css_class: 'width-60 align-center' }
                ],
                buttons:
                [
                    //{ name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete',onpress: doCommand },
                    { separator: true },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "Name",
                sortorder: "asc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight, resizable: gridResizable,
                singleSelect: false,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    show(id);
                }
            }
            );
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'introduceddoctorupdate', 'introduceddoctorinsert', 'IntroducedDoctors', null, show);
        // return generalShowcallback(v, m, f, 'storesupdate', 'storesinsert', _Context.table);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    //checkAccess(['admin,introduceddoctor']);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: _Context.title, parentTitle: Lang.Management, parentUrl: 'menu/admin.aspx' } }));
    setClassManager();
    run();
}