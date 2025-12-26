
/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
93-01-12: file created
*/
function view_funds() {
    document.title = Lang.Funds;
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
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                    { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-200'},
                    { display: Lang.FundType, name: 'FundTypeName', sortable: true, css_class: 'width-120 align-center'},
                    { display: Lang.Supply, name: 'TotalStock', sortable: true, process:showMonetary, css_class: 'width-100 align-center'},
                    { display: Lang.Comments, name: 'Comments', sortable: true},
                    { display: Lang.MemberShip, name: 'MemberShip', sortable: false, process: showMemberShips, css_class: 'action-cell' },
                    { display: Lang.Loans, name: 'Loans', sortable: false, process: showLoans, css_class: 'action-cell' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                    { display: Lang.ColDel, name: 'Del', sortable: false, process: delLink, css_class: 'action-cell' }
                ],
                buttons:
                    [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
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
    function showMemberShips(celDiv, id) {
        $(celDiv).html('<a href="list.aspx?table=Memberships&id=' + id + '"><img src="img/membership.png" /></a>');
    }
    function showLoans(celDiv, id) {
        $(celDiv).html('<a href="list.aspx?table=Loans&id=' + id + '"><img src="img/loans.png" /></a>');
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'fundsupdate', 'fundsinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({pageInfo: {pageTitle: _Context.title, parentTitle: Lang.MSalary, parentUrl: 'menu/salary.aspx'} }));
    setClassSalary();
    run();
}