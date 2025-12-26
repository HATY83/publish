/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-23: file created
*/
function view_insurancetypes() {
    document.title = Lang.InsuranceType;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {

        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.InsuranceType, parentTitle: Lang.DrugStore, parentUrl: 'menu/drug.aspx' } }));

        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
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
                            { display: 'ParentID', name: 'ParentID', css_class: '_parentID', hide: true },
                            { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.InsurancePercent, name: 'InsurancePercent', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.Margin + ' ' + Lang.PharmacyDue, name: 'TechnicalRightObligation', sortable: true, process: showTechnicalRightObligation, css_class: 'width-100 align-center' },
                            { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'width-50 align-center' },
                            { display: Lang.PercentEditable, name: 'Editable', sortable: true, process: showBool, css_class: 'width-150 align-center' },
                            { display: Lang.IsAllowedToDrugReplacement, name: 'IsAllowedToDrugReplacement', sortable: true, process: showBool, css_class: 'width-150 align-center' },
                            // { display: Lang.Type,  name: 'Type', sortable: true, process: showType, css_class: 'width-100 align-center'},
                            { display: Lang.Comments, name: 'Comments', sortable: true },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                            { name: Lang.Print, bclass: 'print', onpress: doCommand },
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
    function showTechnicalRightObligation(celDiv, id)
    {
        if (toFloat(celDiv.innerText, 0) < 0)
            $(celDiv).html((toFloat(celDiv.innerText, 0) * -1) + '%');
        else
            $(celDiv).html(numberWithCommas((toFloat(celDiv.innerText, 0))));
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
        //ValidVoucher
    }
    function showType(celDiv, id) {
        //0:Other;1:Drug;2:Equipment;3:Test;4:RadiologyService
        $(celDiv).html(displayServiceTypeType(celDiv.innerText));
    }
    function showcallback(v, m, f) {
        if (v == 'OK') {
            if (_Context.id != -1 && _Context.id == f.ParentID) {
                Growl.Error(Lang.ParentAndChildShouldNotEqual, 3000);
                return false;
            }
        }
        return newShowcallback(v, m, f, 'insurancetypeupdate', 'insurancetypeinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }
    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['admin,insurancetype']);
    setClassStore();
    run();
}