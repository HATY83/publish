/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
92-10-19: showPopup used
92-10-16: file created
*/
function view_orderenums() {
    document.title = _Context.title;
    function doCommand(com, grid) {
        if (_Context.table.toLowerCase() == 'program')
            if (com == Lang.GBNew || com == Lang.ColDel) {
                if (_Context.fyStart == '') {
                    alert(Lang.NoCurYear);
                    return;
                }
            }
        generalCommand(com, grid, show);
    }
    function run() {
        var terminology = getTerminology(_Context.table);
        if (terminology)
            $('#term').html("<a href='help/terminology.aspx' target=_blank title='" + Lang.HasTerminology + "'>" + terminology + "</a>");
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        if (isProgramDependent())
            _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + "&more=__PrOgrAmconD__" + appendTime();
        //alert(_url);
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
                        { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-100 align-center' },
                        { display: Lang.Value, name: 'Value', sortable: true, css_class: 'width-80 align-center' },
                        { display: Lang.Color, name: 'Color', sortable: true, process: showColor, css_class: 'color-cell' },
                        { display: Lang.Comments, name: 'Comments', sortable: true },
                        { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'width-40 align-center' },
                        { display: Lang.Edit, name: 'Edit', sortable: false, hide: hideColumn("manager", "enums", "edit"), process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                        { display: Lang.ColDel, name: 'Del', sortable: false, hide: hideColumn("manager", "enums", "delete"), process: delLink, css_class: 'action-cell' }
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
                    sortname: "Title",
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
    function isProgramDependent() {
        return (_Context.table.toLowerCase() == 'TopicGroup'.toLowerCase());
    }
    function showcallback(v, m, f) {
        if (isProgramDependent())
            return newShowcallback(v, m, f, 'penumupdate', 'penuminsert', _Context.table, null, show);
        if (_Context.table.toLowerCase() == 'program')
            return newShowcallback(v, m, f, 'programupdate', 'programinsert', _Context.table, null, show);
        return newShowcallback(v, m, f, 'orderenumupdate', 'orderenuminsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        saveSelectedRows('#flexi');
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, function () {
            jscolor.init();
            if (successCallback)
                successCallback();
        });
    }
    function setQuickMenu() {
        setClassSalary();
    }

    // ------------------------------
    // startup code
    // ------------------------------
    if (_Context.table.toLowerCase() == 'program')
        checkAccess(['mainmenu,program']);
    $("#bar").prepend(breadcrumb({ title: _Context.title, grandParent: { title: Lang.MSalary, url: 'menu/salary.aspx' }, parent: { title: Lang.SalaryDefinition, url: 'menu/salarydefinition.aspx' } }));

    run();
}