/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
1402-08-06: file created
*/
function view_branchs() {
    document.title = Lang.Branch;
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
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-200' },
                            { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-80 align-center' },
                            { display: Lang.IISName, name: 'IISName', sortable: true, css_class: 'width-200' },
                            { display: Lang.IISPort, name: 'IISPort', sortable: true, css_class: 'width-200' },
                            { display: Lang.IPNumber, name: 'IP', sortable: true, css_class: 'width-200' },
                            { display: Lang.SQLServerName, name: 'SQLServerName', sortable: true, css_class: 'width-200' },
                            { display: Lang.SQLServerPort, name: 'SQLServerPort', sortable: true, css_class: 'width-200' },
                            { display: Lang.DatabaseName, name: 'DatabaseName', sortable: true, css_class: 'width-100' },
                            { display: Lang.Username, name: 'Username', sortable: true, css_class: 'width-100', hide:true },
                            { display: Lang.Password, name: 'Password', sortable: true, css_class: 'width-100',hide:true },
                            { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'width-40 align-center' },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                            { display: Lang.ColDel, name: 'Del', sortable: false, process: delLink, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                            { separator: true },
                            { name: Lang.Print, bclass: 'print', onpress: doCommand },
                            { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                        ],
                    sortname: "Title",
                    sortorder: "asc",
                    usepager: true,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,
                    height: gridHeight,
                    singleSelect: false
                }
            );
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'branchupdate', 'branchinsert', _Context.table, '#subDetailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['accounting,project']);
    //checkLevel(2);
    setClassAccounting();
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Branch, parentUrl: 'menu/accounting.aspx', parentTitle: Lang.Accounting } }));
    run();
}