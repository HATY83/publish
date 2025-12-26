/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-19: file created
*/
function view_pcposs() {
    document.title = Lang.POS;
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
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell-big' },
                        { display: 'ID', name: 'ID', hide: true, css_class: 'width-100 align-center'},
                    { display: Lang.Title, name: 'Name', sortable: true },
                        { display: Lang.PosType, name: 'PosType', sortable: true, process: displayPType, css_class: 'width-100 align-center'},
                        { display: Lang.SerialNo, name: 'SerialNumber', sortable: true, css_class: 'width-150 align-center'},
                        { display: Lang.TerminalId, name: 'TerminalId', sortable: true, css_class: 'width-100 align-center'},
                        { display: Lang.AcceptorId, name: 'AcceptorId', sortable: true, css_class: 'width-200 align-center' },
                        { display: Lang.PosIP, name: 'PosIP', sortable: true, css_class: 'width-200 align-center' },
                        { display: Lang.PosPort, name: 'PosPort', sortable: true, css_class: 'width-200 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                ],
                buttons:
                [
                   { name: Lang.GBNew, bclass: 'new', onpress: doCommand, },
                   { name: Lang.ColDel, bclass: 'delete', onpress: doCommand, },
                   { name: Lang.Print, bclass: 'print', onpress: doCommand, },
                   { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "Name",
                sortorder: "asc",
                usepager: true,
                useRp: true,
                rpOptions: [1000, 10000],
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight,
                singleSelect: true,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    show(id);
                },
                onSuccess: function (grid) {
                   // colorGrid();
                }
            }
            );
    }


    function displayPType(celDiv, id) {
        var posType = toInt($(celDiv).html(), 1);
        displayPosType(celDiv, posType);
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'pcposupdate', 'pcposinsert', 'PcPos',"#detailForm", show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }
    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['admin,pcpos']);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.POS, parentTitle: Lang.Management, parentUrl: 'menu/admin.aspx' } }));
        setClassStore();

    run();
}