function view_userfiles() {
    document.title = Lang.UserDocuments;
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
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.User, name: 'UserName', sortable: true, css_class: 'width-80 align-center' },
                    { display: Lang.Title, name: 'Title', sortable: true, css_class: 'width-80 align-center' },
                    { display: Lang.File, name: 'FileUrl', sortable: true, process: showDownloadFile, css_class: 'width-80 align-center' }
                ],
                buttons:
                [
                        //{ name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                        //{ separator: true },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "ID",
                sortorder: "desc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight,
                singleSelect: false,
                onDoubleClick: function (row, grid, options) {
                    //var id = row.id.substring(3);
                    //show(id);
                }
            }
            );
    }
    function showDownloadFile(celDiv, id) {
        $(celDiv).html('<a href="'+celDiv+'" download>'+Lang.Download+'</a>');
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'userfileupdate', 'userfileupdate', 'UserFile', '#detailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.UserDocuments } }));

    run();
}