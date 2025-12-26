/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    92-10-16: file created
*/
function view_projects() {
    document.title = Lang.Project;
    function doCommand(com, grid) {        
        generalCommand(com, grid, show);
    }
    function run() {
        var more = 'SectionType=8';
        var _url = 'service.asmx/GetList?table=Ward&qd=project&more=' + more + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
                (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                    [
                        { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell-big' },
                        { display: 'ID', name: 'ID', css_class: '_id', width: 10, sortable: false, align: 'right', hide: true },
                        { display: Lang.Name, name: 'Name', sortable: true, align: 'right', css_class: 'width-300' },
                        { display: 'ParentID', name: 'ParentID', css_class: '_parentID', hide: true },
                        { display: Lang.Code, name: 'Code', sortable: true, align: 'right', css_class: 'width-120' },
                         { display: Lang.OrgUnit, name: 'CompanyUnit', sortable: true, process: showBool, css_class: 'align-center width-100' },
                        { display: Lang.Comments, name: 'Comments', width: 220, sortable: true, align: 'right'},
                        { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'align-center width-40' },
                        { display: Lang.Edit, name: 'Edit', sortable: false, hide: hideColumn("manager", "enums", "edit"), process: function (celDiv, id) { editLink(celDiv, id, show) }, css_class: 'action-cell' },
                        { display: Lang.ColDel, name: 'Del', sortable: false, hide: hideColumn("manager", "enums", "delete"), process: delLink, css_class: 'action-cell'}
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
                    sortname: "Code",
                    sortorder: "asc",
                    usepager: true,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: _options.gridToggle,
                    width: gridWidth,

                    height: _options.gridHeight, resizable: _options.gridResizable,
                    singleSelect: false,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        restoreSelectedRows('#flexi');
                        colorGrid();
                    }
                }
                );
    }
    function showcallback(v, m, f) {
        if (v == 'OK') {
            if (_Context.id != -1 && _Context.id == f.ParentID) {
                Growl.Error(Lang.ParentAndChildShouldNotEqual, 3000);
                return false;
            }
        }
        var qry = (_Context.id == -1) ? 'projectinsert' : 'projectupdate';
        return newMastercallback(v, m, f, 'Ward', qry, 'WardAccount', 'wardaccountupdate', 'wardaccountinsert', 'wardaccountdelete'
            , 'TopicID', '#subDetailForm', show);
    }

    function show(id, celDiv, successCallback) {
        _Context.id = id;
        saveSelectedRows('#flexi');
        var _url = 'get.aspx?op=GetHtml&table=Ward&view=project&qd=project&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback)
        //jscolor.init();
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
    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['accounting,project']);
    checkLevel(2);
    setClassAccounting();
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Project, parentUrl: 'menu/accounting.aspx', parentTitle: Lang.Accounting } }));
    run();
}