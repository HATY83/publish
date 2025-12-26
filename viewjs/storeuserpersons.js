/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    1401-02-03: file created
*/
function view_storeuserpersons() {
    document.title = Lang.Persons;
    function doCommand(com, grid) {
        if (com == Lang.UpdateCodings) {
            if (runQuery('updatepersoncodings', 'Personnel', null)) {
                message(Lang.UpdateCodingsSuccessfully);
                $('.updatecoding').removeClass('important');
            }
        }
        else
            generalCommand(com, grid, show);
    }
    function run() {
        var more = 'Type=101';
        var _url = 'service.asmx/GetList?table=Personnel&qd=storeuserperson&more=' + more + appendTime();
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
                        { display: Lang.Name, name: 'Name', sortable: true, css_class: 'width-150' },
                        { display: Lang.Surname, name: 'FullSurName', sortable: true, css_class: 'width-300' },
                        { display: Lang.TelephoneNumber, name: 'CellNumber1', sortable: true, css_class: 'width-100' },
                        { display: Lang.Code, name: 'IntCode', sortable: true, css_class: 'width-80 align-center' },
                        { display: Lang.Comments, name: 'Comments', sortable: true },
                        { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'width-40 align-center' },
                        { display: Lang.Email, name: 'Email', hide: true },
                        { display: Lang.HomeAddress, name: 'HomeAddress', hide: true },
                        { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                    ],
                    buttons:
                    [
                        { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                        { separator: true },
                        { name: Lang.Print, bclass: 'print', onpress: doCommand },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                    ],
                    searchitems: null,
                    sortname: "Name",
                    sortorder: "asc",
                    usepager: true,
                    //title: _Context.title,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: _options.gridToggle,
                    width: _options.gridWidth,

                    height: _options.gridHeight, resizable: _options.gridResizable,
                    singleSelect: false,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        restoreSelectedRows('#flexi');
                    }
                }
                );

        if (_Context.level == 1)
            $('.updatecoding').hide();
    }
    function showLoc(celDiv, id) {
        if (celDiv.innerText && celDiv.innerText.trim() != "")
            $(celDiv).html('<span style="color: red;"><i class="fa fa-map-marker"></i></span>');
        else
            $(celDiv).html('');
    }
    function showcallback(v, m, f) {
        restoreSelectedRows('#flexi');

        var isInsert = (_Context.id == -1);
        var qry = (_Context.id == -1) ? 'personinsert' : 'personupdate';
        var res = newMasterscallback(v, m, f, 'Personnel', qry, 'GroupingMember,AssessmentFieldValue', 'personnelgroupingupdate,assessmentfieldvalueupdate', 'personnelgroupinginsert,assessmentfieldvalueinsert', 'personnelgroupingdelete,assessmentfieldvaluedelete', 'GroupingID,AssessmentFieldID', null
            , '#subDetailForm', show);
        if (res && isInsert && (v == 'OK' || v == 'OKPrint'))
            $('.updatecoding').removeClass('important').addClass('important');
        return res;
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;

        $('.trSelected').removeClass('trSelected');
        $('#row' + id).addClass('trSelected');
        saveSelectedRows('#flexi');
        $('.trSelected').removeClass('trSelected');

        var _url = 'get.aspx?op=GetHtml&table=Personnel&view=person&qd=person&id=' + id + appendTime();
        showPopup(_url, showcallback, getDefaultButtons(), null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Persons } }));
    run();
}