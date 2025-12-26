/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-19: file created
*/
function view_doctors() {
    document.title = Lang.DoctorDB;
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
                            { display: 'ID', name: 'ID', hide: true, css_class: 'width-100 align-center' },
                            { display: Lang.Name, name: 'Name', sortable: true },
                            { display: Lang.DoctorNo, name: 'DoctorNo', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.Specialty, name: 'SpecialityType', sortable: true, css_class: 'width-250 align-center', process: specialityTypeDisplay },
                            { display: Lang.Name + ' ' + Lang.Specialty, name: 'SpecialtyName', sortable: true, css_class: 'width-250 align-center', process: specialityTypeDisplay },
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
                    rpOptions: [50, 10000],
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

    function specialityTypeDisplay(celDiv, id, text) {
        displaySpecialityType(celDiv, text);
    }

    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'doctorupdate', 'doctorinsert', 'Doctor', "#subDetailForm", show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }
    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.DoctorDB, parentTitle: Lang.DrugStore, parentUrl: 'menu/drug.aspx' } }));
    checkAccess(['admin,doctor']);
    setClassStore();;
    run();
}