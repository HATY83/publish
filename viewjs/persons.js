/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    92-10-16: file created
*/
function view_persons() {
    document.title = Lang.Persons;
    var mediumDisply = false;
    if ($(window).width() <= 1025) {
        mediumDisply = true;
    }
    // Give enough vertical space so footer buttons sit lower
    $('body').addClass('persons-popup');
    function doCommand(com, grid) {
        if (com == Lang.UpdateCodings) {
            if (runQuery('updatepersoncodings', 'Personnel', null)) {
                message(Lang.UpdateCodingsSuccessfully);
                $('.updatecoding').removeClass('important');
            }
        }
        if (com == Lang.InsertFromExcel) {
            window.open('InsertPersonnelGroupMemberFromExcle.aspx')
            return;
        }
        else
            generalCommand(com, grid, show);
    }
    var btns =
        [
            { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
            { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
            { separator: true },
            { name: Lang.Print, bclass: 'print', onpress: doCommand },
            { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
            { name: Lang.UpdateCodings, bclass: 'updatecoding', onpress: doCommand },
            { name: Lang.InsertFromExcel, bclass: 'InsertFromExcel', onpress: doCommand }
        ];
    var taxPayerColumnController = false;
    if (_options.viewController == interfaceEnum.TaxPayer) {
        taxPayerColumnController = true;
        btns =
            [
                { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                { separator: true },
                { name: Lang.Print, bclass: 'print', onpress: doCommand },
                { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                { name: Lang.InsertFromExcel, bclass: 'InsertFromExcel', onpress: doCommand }
            ]
        setClassBasic();
        $('.not_taxpayer').hide();
    } else
    {
        setClassAccounting();
    }
    function run() {
        var more = 'Type=101';
        var _url = 'service.asmx/GetList?table=Personnel&qd=person&more=' + more + appendTime();
        //alert(_url);
        function moveFilterToToolbar() {
            var $filterContainer = $('#bar .filter-container');
            var $toolbar = $('#flexi').closest('.flexigrid').find('.tDiv .tDiv2');
            if ($filterContainer.length && $toolbar.length) {
                var $lastBtn = $toolbar.find('.fbutton').last();
                if ($lastBtn.length) {
                    $filterContainer.insertAfter($lastBtn);
                } else {
                    $filterContainer.appendTo($toolbar);
                }
                $filterContainer.css({ marginLeft: '0' });
            }
        }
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
                        { display: Lang.Surname, name: 'FullSurName', sortable: true, css_class: 'width-150' },
                            { display: Lang.TelephoneNumber, name: 'HomeTelNum', sortable: true, css_class: 'width-100 nocustoms' },
                        { display: Lang.Code, name: 'IntCode', sortable: true, css_class: 'width-80 align-center' },
                            { display: Lang.Coding, name: 'Coding', hide: taxPayerColumnController, sortable: true, css_class: 'width-150 align-center nocustoms' },
                            { display: Lang.Comments, name: 'Comments', sortable: true, },
                        { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'width-40 align-center' },
                        { display: Lang.CellNumber1, name: 'CellNumber1', hide: true },
                        { display: Lang.Email, name: 'Email', hide: true },
                        { display: Lang.HomeAddress, name: 'HomeAddress', hide: true },
                            { display: Lang.GPS, name: 'Latittude', hide: taxPayerColumnController, sortable: true, process: showLoc, css_class: 'width-40 align-center nocustoms' },
                            { display: Lang.Edit, name: 'Edit', sortable: false , process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                        { display: Lang.ColDel, name: 'Del', sortable: false, hide: hideColumn("manager", "enums", "delete"), process: delLink, css_class: 'action-cell' }
                    ],
                    buttons:btns,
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
                            moveFilterToToolbar();
                        restoreSelectedRows('#flexi');
                        if (_options.viewController == interfaceEnum.Customs) //customs
                        {
                            $('.nocustoms').hide();
                        }
                    }
                }
        );
        setTimeout(moveFilterToToolbar, 0);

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
        if (f.PersonType === "2") {
            let _surname = $('#Surname').val() + '';
            _surname = _surname.trim();
            if (_surname !== '' && !_surname.startsWith('_'))
            {
                $('#Surname').val('_' + _surname);
            }
            else if (_surname === '') {
                $('#Surname').val(' ');
            }
        }
        if (v == 'Cancel') {
            return false;
        }
        var isInsert = (_Context.id == -1);
        var qry = (_Context.id == -1) ? 'personinsert' : 'personupdate';
        var res = newMasterscallback(v, m, f, 'Personnel', qry, 'GroupingMember,AssessmentFieldValue', 'personnelgroupingupdateoptimized,assessmentfieldvalueupdate', 'personnelgroupinginsertoptimized,assessmentfieldvalueinsert', 'personnelgroupingdeleteoptimized,assessmentfieldvaluedelete', 'GroupingID,AssessmentFieldID', 'fixedroutsanddailyplansync'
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
    checkAccess(['accounting,person', 'basicdefinitions,person']);    
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Persons, parentTitle: Lang.Accounting, parentUrl: 'menu/accounting.aspx' } }));
    run();
}