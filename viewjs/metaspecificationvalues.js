function view_metaspecificationvalues() {
    document.title = Lang.MetaSpecificationValue;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var id = $.urlParam('id');
        var more = 'MetaID=' + id;
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&more=' + more + appendTime();
        $("#flexi").flexigrid
                (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                    [
                        { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                        { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                        { display: Lang.Value, name: 'Value', sortable: true, css_class: 'width-200' },
                        { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                        { display: Lang.ColDel, name: 'Del', sortable: false, process: delLink, css_class: 'action-cell' }
                    ],
                    buttons:
                    [
                        { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                        { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                        { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                        { separator: true },
                        { name: Lang.Print, bclass: 'print', onpress: doCommand },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                    ],
                    searchitems: null,
                    sortname: "ID",
                    sortorder: "asc",
                    usepager: true,
                    //title: _Context.title,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: _options.gridToggle,
                    width: _options.gridWidth,

                    height: _options.gridHeight, resizable: _options.gridResizable,
                    singleSelect: true,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        restoreSelectedRows('#flexi');
                    }
                }
                );
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'metaspecificationvalueupdate', 'metaspecificationvalueinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        saveSelectedRows('#flexi');
        var metaID = $.urlParam('id');
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + '&MetaID=' + metaID + appendTime();
        showPopup(_url, showcallback, null, null, function () {
            jscolor.init();
            if (successCallback)
                successCallback();
        });
    }
    // ------------------------------
    // startup code
    // ------------------------------
    var id = $.urlParam('id');
    function getMetaTitle() {
        var more = '&ID=' + id;
        var mtitle = getServerValue('getmetatitle', 'MetaSpecification', more);
        return mtitle;
    }
    if (_Context.isStoreUser) {
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.MetaSpecificationValue +' ('+getMetaTitle()+')', parentTitle: Lang.MetaSpecification, parentUrl: 'list.aspx?table=MetaSpecification' } }));
    } else {
        checkAccess(['stores,metaspecification']);
        checkLevel(2);
        $("#bar").prepend(breadcrumb({
            title: Lang.MetaSpecificationValue + ' (' + getMetaTitle()+')', Parent: {
            title: Lang.MetaSpecification,
            url: 'menu/store.aspx'
        },
        parent: {
            title: Lang.MetaSpecification,
            url: 'list.aspx?table=MetaSpecification&menu=storea'
        } }));
        setClassStore();
    }
    run();
}