function view_salaryandoverheads() {
    document.title = Lang.SalaryAndOverhead;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        $("#bar").prepend(breadcrumb({
            title: Lang.SalaryAndOverhead,
            parent: {
                title: Lang.MProduction,
                url: 'menu/production.aspx'
            }
        }));
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=salaryandoverhead' + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell-big' },
                    { display: 'ID', name: 'ID', css_class: '_id', hide: true },
                    { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-200' },
                    { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-100 align-center' },
                    { display: Lang.Comments, name: 'Comments', sortable: true },
                    { display: Lang.DirectSalary, name: 'DirectSalary', sortable: true, process: showBool, css_class: 'width-80 align-center' },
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
                }
            }
            );
    }

    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'salaryandoverheadupdate', 'salaryandoverheadinsert', _Context.table, '#subDetailForm', show, null, 'salaryandoverheadextra');
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var btn = getDefaultButtons(false);
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=salaryandoverhead&id=' + id + appendTime();
        showPopup(_url, showcallback, btn, null, successCallback);
    }
    $(function () {
        checkAccess(['production,salaryandoverhead']);
        setClassProduction();
        //setClassService();
    });
    run();
}