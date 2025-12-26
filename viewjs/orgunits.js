function view_orgunits() {
    document.title = Lang.Seating;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        $("#bar").prepend(breadcrumb({
            title: Lang.Seating,
            parent: {
                title: Lang.Asset,
                url: 'menu/asset.aspx'
            }
        }));
        var more = 'SectionType=10';
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=orgunit&more=' + more + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell-big' },
                    { display: 'ID', name: 'ID', css_class: '_id', hide: true },
                    { display: Lang.Name, name: 'Name', sortable: true, css_class: 'width-200' },
                    { display: 'ParentID', name: 'ParentID', css_class: '_parentID', hide: true },
                    { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-100 align-center' },
                    { display: Lang.Comments, name: 'Comments', sortable: true },
                    { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'align-center width-40' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                ],
                buttons:
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "Code",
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
                    colorGrid();
                }
            }
            );
    }

    function colorGrid() {
        setTimeout(function () {
            $('#flexi tr').each(function () {
                var id = $('._id div', this).html();
                var parentID = $('._parentID div', this).html();
                $(this).addClass("treegrid-" + id);
                if (parentID)
                    $(this).addClass("treegrid-parent-" + parentID);
            });
            $jQuery1_8('#flexi').treegrid({ initialState: 'collapsed' });
        }, 1000);
    }
    function showcallback(v, m, f) {
        if (v == 'OK') {
            if (_Context.id != -1 && _Context.id == f.ParentID) {
                Growl.Error(Lang.ParentAndChildShouldNotEqual, 3000);
                return false;
            }
        }
        return newShowcallback(v, m, f, 'orgunitupdate', 'orgunitinsert', _Context.table, '#subDetailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var btn = getDefaultButtons(false);
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=orgunit&view=orgunit&id=' + id + appendTime();
        showPopup(_url, showcallback, btn, null, successCallback);
    }
    $(function () {
        checkAccess(['asset,orgunit']);
        checkLevel(2);
        setClassAsset();
        //setClassService();
    });
    run();
}