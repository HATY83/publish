function view_assetreforms() {
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var assetId = $.urlParam('id');
        var assetname = getServerValue('getassetname', 'Asset', '&AssetID=' + assetId);
        document.title = Lang.Reforms + '_' + assetname;
        $("#bar").prepend(breadcrumb({
            title: Lang.Reforms + '_' + assetname,
            grandParent: {
                title: Lang.Asset,
                url: 'menu/asset.aspx'
            },
            parent: {
                title: Lang.Asset,
                url: 'list.aspx?table=Asset'
            }
        }));
        var more = encodeURIComponent('AssetID=' + assetId);
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&more=' + more + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', css_class: '_id', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.Date, name: 'Date', sortable: true, css_class: 'width-100' },
                    { display: Lang.AmountPrice, name: 'Amount', sortable: true, process: showMonetary, css_class: 'width-100', footer: 'sum' },
                    { display: Lang.Comments, name: 'Comment', sortable: true },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                ],
                buttons:
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "Date",
                sortorder: "asc",
                usepager: true,
                useRp: true,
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
                }
            }
            );
    }


    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'assetreformupdate', 'assetreforminsert', _Context.table, '#subDetailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var assetId = $.urlParam('id');
        var btn = getDefaultButtons(false);
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=assetreform&id=' + id + '&AssetID='+ assetId + appendTime();
        showPopup(_url, showcallback, btn, null, successCallback);
    }
    run();
}