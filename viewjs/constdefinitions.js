/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
93-05-14: file created
*/
function view_constdefinitions() {
    document.title=Lang.ConstDefinations
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var terminology = getTerminology(_Context.table);
        if (terminology)
            $('#term').html("<a href='help/terminology.aspx' target=_blank title='" + Lang.HasTerminology + "'>" + terminology + "</a>");
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeileNummer', sortable: false, css_class: 'row-cell'},
                    { display: Lang.Title, name: 'Title', sortable: true, css_class: 'width-300'},
                    { display: Lang.Comments, name: 'Comments', sortable: true},
                    { display: Lang.Const, name: 'Const', sortable: false, process: constDefinition, css_class: 'width-80 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                    { display: Lang.ColDel, name: 'Del', sortable: false, process: delLink, css_class: 'action-cell' }
                ],
                buttons:
                [
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { separator: true },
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
        if (v == 'OK')
        {
            var qry = (_Context.id == -1) ? 'constdefinitionsinsert' : 'constdefinitionsupdate';
            return generalMastercallback(v, m, f, _Context.table, qry, 'ConstDefinitionItems', 'constdefinitionitemsupdate', 'constdefinitionitemsinsert', 'constdefinitionitemsdelete', '', null, show);
        }
        if (v == 'New')
            show(-1);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    function constDefinition(celDiv, id) {
        $(celDiv).html('<a href="list.aspx?table=Consts&id=' + id + '"><img src="img/task_icon.jpg" /></a>');
    }
    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({ title: Lang.ConstDefinition, grandParent: { title: Lang.MSalary, url: 'menu/salary.aspx' }, parent: { title: Lang.SalaryDefinition, url: 'menu/salarydefinition.aspx' } }));
    setClassSalary();
    run();
}