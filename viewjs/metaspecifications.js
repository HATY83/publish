/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-19: file created
*/
function view_metaspecifications() {
    document.title = Lang.MetaSpecification;
    function doCommand(com, grid) {
        if (com == Lang.GBExcel) {
            var gt = GroupingTypeEnum.Person + "^" + Lang.Persons
                + "^" + GroupingTypeEnum.Service + "^" + Lang.Product
                + "^" + GroupingTypeEnum.Visitor + "^" + Lang.Visitor
                + "^" + GroupingTypeEnum.Supplier + "^" + Lang.Suppliers;
            excelCommand(com, grid, show, "hide=id;parentid&GroupingType=" + encodeURIComponent(gt));
        }
        else
            generalCommand(com, grid, show, null, null, null, null, null, Lang.DeleteMetaSpecificationMessage);
    }
    function run() {
        var orderby = "Code";
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + "&orderby=" + orderby + appendTime();
        if (_Context.isStoreUser) {
            _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=storeusermeta&orderby=' + orderby + appendTime();
        }
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell-big' },
                    { display: 'ID', name: 'ID', css_class: '_id', hide: true },
                    { display: Lang.Title, name: 'Title', sortable: false },
                    { display: 'ParentID', name: 'ParentID', css_class: '_parentID', hide: true },
                    //{ display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-100 align-center' },
                    { display: Lang.MetaSpecificationValue, name: 'MetaSpecificationValue', sortable: true, process: displayMetaValues },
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
                sortname: "Code",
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

    function displayMetaValues(celDiv, id) {
        $(celDiv).html('<a href="list.aspx?table=MetaSpecificationValue&id=' + id + '"><img src="img/task_icon.jpg" /></a>');
    }
    function showcallback(v, m, f) {
        if (v == 'OK') {
            if (_Context.id != -1 && _Context.id == f.ParentID) {
                Growl.Error(Lang.ParentAndChildShouldNotEqual, 3000);
                return false;
            }
        }
        return newShowcallback(v, m, f, 'metaspecificationupdate', 'metaspecificationinsert', 'MetaSpecification',"#detailForm", show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }
    // ------------------------------
    // startup code
    // ------------------------------
    if (_Context.isStoreUser) {
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.MetaSpecification } }));
    } else {
        checkAccess(['stores,metaspecification']);
        checkLevel(2);
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.MetaSpecification, parentTitle: Lang.Store, parentUrl: 'menu/store.aspx' } }));
        setClassStore();
    }

    run();
}