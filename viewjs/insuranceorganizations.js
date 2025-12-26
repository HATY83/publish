/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_insuranceorganizations() {
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        //var terminology = getTerminology(_Context.table);
        //if (terminology)
        //    $('#term').html("<a href='help/terminology.aspx' target=_blank title='" + Lang.HasTerminology + "'>" + terminology + "</a>");
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', width: 20, sortable: false, align: 'left' },
                    { display: Lang.Name, name: 'Title', width: 180, sortable: true, align: 'left' },
                    { display: Lang.Code, name: 'Code', width: 80, sortable: true, align: 'left' },
                    { display: Lang.NumOfSeial, name: 'Number', width: 100, sortable: true, align: 'left' },
                    { display: Lang.HaveBooklet, name: 'Isseryal', width: 60, sortable: true, align: 'left' },
                    { display: Lang.Comments, name: 'Comments', width: 220, sortable: true, align: 'left' },
                    { display: Lang.Enabled, name: 'Enabled', width: 40, sortable: true, align: 'left', process: showBool },
                    { display: Lang.Edit, name: 'Edit', width: 40, sortable: false, align: 'left', process: function (celDiv, id) { editLink(celDiv, id, show) } },
                    { display: Lang.ColDel, name: 'Del', width: 40, sortable: false, align: 'left', process: delLink }
                ],
                buttons:
                [
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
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
        return generalShowcallback(v, m, f, 'insuranceorganizationupdate', 'insuranceorganizationinsert', _Context.table, null, show);
    }
    function show(id) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback);
    }
    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['sales,insuranceorganization']);
    $("#bar").prepend(breadcrumb({ title: Lang.PharmacyBasic, grandParent: { title: Lang.DrugStoreStoreDraft, url: 'list.aspx?table=StoreDraft&menu=accountinga&view=drugstorestoredrafts' }, parent: { title: Lang.PharmacyBasic, url: 'menu/drug.aspx' } }));
    document.title = _Context.title;
    setClassSales();
    run();
}