/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-04: file created
*/
function view_services() {
    document.title = Lang.Service;
    var selectedIDs = -1, selectedPatientNames = -1, selectedIndex = -1, selectedPatientFullNames = -1, mCmd = -1;
    var SID = -1;
    dateSelect('.dateSelect');
    var parentRelatedId = -1;
    function doCommand(com, grid) {
        if (com == Lang.UpdateCodings) {
            var isOk = getServerValue('updateservicepricecodings', 'ServicePrice', null);
            if (isOk) {
                Growl.Notice(Lang.Success);
            } else {
                Growl.Notice(Lang.Failed);
            }
            return;
        } else if (com == Lang.GBBarcodePrint) {
            var ids = '';
            for (var i = 0; i < _checkedRowIDs.length; i++) {
                ids += _checkedRowIDs[i] + '|';
            }
            if (ids.length > 0) {
                _checkedRowIDs = [];
                $('.mastercheckmark').attr('checked', '');
                $("#flexi").flexReload();
                ids = ids.substring(0, ids.length - 1);

                var msg = '<div class="container">' +
                    '<div class="row margin-20-top">' +
                    '<div class="col-xs-12 col-sm-10 col-md-6 col-md-offset-2 form-group-container">' +
                    '<div class="form-group">' +
                    '<label for="NumOfRow" class="left-aligned-label control-label col-xs-12 col-sm-4">'
                    + Lang.NumOfRow + '</label>' +
                    '<div class="col-xs-12 col-sm-8">' +
                    '<input type="text" id="NumOfRow" name="NumOfRow" class="form-control input-sm" />' +
                    '</div></div></div>' +
                    ' <div class="col-xs-12 col-sm-10 col-md-6 col-md-offset-2 form-group-container">'
                    // +'<div class="form-group">'
                    //  + '<label class="left-aligned-label control-label col-xs-12 col-sm-4">'
                    //  + Lang.HasServiceVariat
                    //  + '</label>'
                    //  + '<div class="col-xs-12 col-sm-1">'
                    //  + '<input type="checkbox" id="HasServiceVariat" name="HasServiceVariat" />'
                    //  + '</div></div>'
                    + '</div></div></div>';

                var btns = {};
                btns[Lang.Print] = 'Print';
                btns[Lang.Cancel] = 'Cancel';
                $.prompt(msg, {
                    submit: function (v, m, f) {
                        if (v == 'Print') {
                            var hasServiceVariat = 0;
                            var numOfRow = f.NumOfRow;
                            if (f.HasServiceVariat)
                                hasServiceVariat = 1;
                            var ok = getServerValue('barcodeprint', 'BarCodePrint', '&Ids=' + ids.replace(/\|/g, ',') + '&NumOfRow=' + numOfRow);
                            if (toInt(ok, 0) === 1) {
                                alert(Lang.BarcodeSucces);
                            } else {
                                Growl.Error(Lang.Error);
                            }
                            //window.open('file:///C:Users/Administrator/Downloads/label.ezpx');
                            // window.open(Router.Generate("print-servicebarcode",
                            //{ params: { ids: ids, numOfRow: numOfRow, hasServiceVariat: hasServiceVariat}, query: { print: "true"} }));
                        } else {
                            $("#flexi").flexReload();
                            return true;
                        }
                    },
                    buttons: btns,
                    focus: 0
                });

            } else {
                Growl.Error(Lang.PleseSelectAService, 3000);
            }
        }
        else if (com == Lang.GBServiceTagPrint) {
            return;
            //var ids = '';
            //for (var i = 0; i < _checkedRowIDs.length; i++) {
            //    ids += _checkedRowIDs[i] + '|';
            //}
            //if (ids.length > 0) {
            //     window.open(Router.Generate("print-servicebarcode",
            //    { params: { ids: ids }, query: { report: 'servicetag', print: "true" } }));
            //} else {
            //    Growl.Error(Lang.PleseSelectAService, 3000);
            //}
        }
        else if (com == Lang.GBChangeTitles) {
            if (changeServiceTitles()) {
                refresh();
                Growl.Notice(Lang.Success);
            }
            else {
                Growl.Error(Lang.Failed);
            }
        }
        else if (com == Lang.EditSelectedServices) {
            var ids = [];
            $(".checkmark:checked").each(function () {
                var elem = $(this);
                var id = elem.parent().parent().parent().attr('id');
                id = id.substring(id.lastIndexOf('row') + 3);
                ids.push(id);
            });
            if (ids.length > 0)
                showSelectedServiceForm(ids);
        }
        else if (com == Lang.Forms) {
            showforms();
        }
        else
            generalCommand(com, grid, show);
    }
    //شروع فرم ساز
    function addCmd(cmd, text, onlyView) {
        $('#cmdsDiv').append("<a href='" + cmd + "' class='cmd'>" + text + "</a>");
    }
    function prepareSelection() {
        //در این قسمت تعداد رکوردهایی که انتخاب شده اند مشخص می شوند و مقدار آنها در آرایه ذخیره می شوند
        selectedIDs = getRowIDs("#flexi");
        if (selectedIDs.length == 0)
            return false;
        selectedPatientNames = getGridRowContents("#flexi", 3);
        //            for (var i = 0; i < selectedStatueses.length; i++)
        //                selectedStatueses[i] = getStatus(selectedStatueses[i]);
        selectedIndex = -1; //شمارنده آرایه هاست
        return true;
    }
    function handleNextForm() {
        selectedIndex++;
        var formDeclareID = mCmd.substring(1);
        _Context.id = -1;
        var _url = 'get.aspx?op=GetForm&id=-1&OtherID=' + selectedIDs[selectedIndex] + "&OtherTitle=" + encodeURIComponent(selectedPatientNames[selectedIndex])
            + '&PersonnelID=' + _Context.personnelID + '&FormDeclareID=' + formDeclareID + appendTime();
        showPopup(_url, showFormDeclareCallback);
        return;
    }
    function bindEvent() {
        $('.cmd').click(function () {
            if (!prepareSelection()) {
                alert(Lang.ChoosePatients);
                return false;
            }
            $('.cmdDiv').hide();
            mCmd = $(this).attr('href');
            handleNextForm();
            return false;
        });
    }

    function prepare() {
        var _url = 'get.aspx?op=GetXml&qd=formdeclaredisplay&table=FormDeclare&FormType=' + FormTypeEnum.Service;
        $.ajax({
            url: _url,
            type: 'GET',
            dataType: 'xml',
            async: false,
            success: function (xmlDoc) {
                var xNode = (xmlDoc.firstChild.nextSibling) ? xmlDoc.firstChild.nextSibling : xmlDoc.firstChild;
                var items = xNode.childNodes[0];
                // Bind Items
                $(items).find("R").each(function () {
                    var node = $(this);
                    addCmd("F" + node.attr("ID"), node.attr("Title"));
                });
            },
            error: ajaxError
        });
    }
    function prepareSelection() {//این تابع از رکوردی که انتخاب شده است اطلاعات لازم را استخراج می کند
        selectedIDs = getRowIDs("#flexi"); //میقدار ID  رکورد انتخابی را بر می گرداند
        if (selectedIDs.length == 0)
            return false;
        selectedPatientNames = getGridRowContents("#flexi", 3); //میقدار سومین ستون را برمی گرداند
        selectedPatientFullNames = getGridRowContents("#flexi", 4);
        selectedIndex = -1;
        return true;
    }
    function showforms() {
        killEvent();
        $('.cmdDiv').hide();
        $('html').unbind('click');
        var offset = $(".forms").offset();
        $('#cmdsDiv').offset({ top: offset.top + 10, left: offset.left - $('#cmdsDiv').width() }); //$('#usermenu').width()
        $('#cmdsDiv').show();
        $('#cmdsDiv').offset({ top: offset.top + 10, left: offset.left - $('#cmdsDiv').width() }); //
        $('html').click(function () {
            $('#cmdsDiv').hide();
        });
        return false;
    }
    function changeServiceTitles() {
        return runQuery('changeservicetitles', 'Service');
    }
    //پایان فرم ساز
    function run() {
        prepare();
        bindEvent();
        autoComplete('ServiceType', 'servicetypeauto', "#FServiceTypeName", "#FServiceTypeID"
            , function (event, data, formatted) {
                refresh();
            }
            , function (data, i, n, value) {
                return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Code + data[2] + '</div>';
            });
        $("#FServiceTypeName").val(Lang.All);
        var _url = 'service.asmx/GetList?table=Service&qd=service' + appendTime();
        if (_Context.isStoreUser) {
            _url = 'service.asmx/GetList?table=Service&qd=storeuserservice' + appendTime();
        }

        var btns =
            [
                { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                { name: Lang.Forms, bclass: 'forms', onpress: doCommand, onaccess: hasAccess("Service", "service", "forms") },
                { separator: true },
                { name: Lang.Print, bclass: 'print', onpress: doCommand },
                { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                { name: Lang.GBBarcodePrint, bclass: 'barcodesprint', onpress: doCommand }
            ];
        if (_Context.isAccountingVer)
            btns =
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand, onaccess: hasAccess("general", "manageforms", "delete") },
                    { separator: true },
                    { name: Lang.Print, bclass: 'print', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                    { name: Lang.UpdateCodings, bclass: 'updatecoding', onpress: doCommand },
                    { name: Lang.GBBarcodePrint, bclass: 'barcodesprint', onpress: doCommand },
                    { name: Lang.EditSelectedServices, bclass: 'editselectedservices', onpress: doCommand },
                    { name: Lang.GBChangeTitles, bclass: 'changeservicetitles', onpress: doCommand },
                    { name: Lang.GBServiceTagPrint, bclass: 'servicetagprint', onpress: doCommand },
                    { name: '<input type="checkbox" Title="' + Lang.ChooseAllForBarcodePrint + '" class="mastercheckmark" />', bclass: '' }

                ];

        var not_taxpayer_ColumnControl = false;
        var taxpayer_ColumnControl = true;
        if (_options.viewController == interfaceEnum.TaxPayer) {
            btns =
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { separator: true },
                    { name: Lang.Print, bclass: 'print', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                ];
            not_taxpayer_ColumnControl = true;
            taxpayer_ColumnControl = false;
            $('.not_taxpayer').hide();
            setClassBasic();
        }
        else if (_options.viewController == interfaceEnum.DrugStoreKu) //ku_drugstore
        {
            $('.not_ku_drugstore').hide();
            setClassStore();
        }
        else
        {
            setClassStore();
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
                            { display: Lang.Code, name: 'Code', hide: not_taxpayer_ColumnControl, sortable: true, css_class: 'width-70 align-center' },
                            { display: Lang.TaxID, name: 'ServiceTaxCode', hide: taxpayer_ColumnControl, sortable: true, css_class: 'width-90 align-center' },
                            { display: Lang.GenericCode, name: 'GenericCode', sortable: true, hide: not_taxpayer_ColumnControl, css_class: 'width-70 align-center' },
                            { display: Lang.IrcCode, name: 'IrcCode', hide: true },
                            { display: Lang.Barcode, name: 'BarCode', hide: not_taxpayer_ColumnControl, sortable: true, css_class: 'width-120 align-center' },
                            { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-250' },
                            { display: Lang.Title2, name: 'Title2', sortable: true, hide: not_taxpayer_ColumnControl, css_class: 'width-200' },
                            { display: Lang.Price, name: 'Price', sortable: true, process: showMonetary, css_class: 'width-70 align-center' },
                            { display: Lang.ServiceType, name: 'ServiceTypeName', hide: not_taxpayer_ColumnControl, sortable: true, css_class: 'width-100' },
                            { display: Lang.Enabled, name: 'Enabled', sortable: true, process: showBool, css_class: 'width-40 align-center' },
                            { display: Lang.Pricing, name: 'Pricing', sortable: true, hide: true },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                            { display: Lang.Cardex, name: 'Cardex', sortable: false, hide: not_taxpayer_ColumnControl, process: showCardex, css_class: 'width-60 align-center' },
                            { display: Lang.ColDel, name: 'Del', sortable: false, hide: not_taxpayer_ColumnControl, process: delLink, css_class: 'action-cell' },
                            { display: Lang.CheckMark, name: 'ModifyDate', sortable: false, hide: not_taxpayer_ColumnControl, process: function (celDiv, id) { checkMark(celDiv, id, show); }, css_class: 'action-cell' },
                            { display: Lang.User, name: 'ModiferName', sortable: true, hide: true },

                        ],
                    buttons: btns,
                    sortname: "ModifyDate DESC, Enabled, HasCardex ",
                    sortorder: "DESC",
                    usepager: true,
                    useRp: true,
                    rpOptions: [30, 50, 100, 500, 1000],
                    rp: 100,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,
                    height: gridHeight, resizable: gridResizable,
                    singleSelect: false,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        bindCheckBoxClick();
                        restoreCheckedRows(grid);
                        bindMasterCheckBox();
                        restoreSelectedRows('#flexi');
                    }
                }
            );
        //            $('#ServiceTypeName').change(function () {
        //                refresh();
        //            });
    }
    function showCardex(celDiv, id) {
        $(celDiv).html('<img src="img/task_icon.jpg" />');
        $(celDiv).click(function (event) {
            event.preventDefault();
            if (clicksDisabled)
                return;
            disableClicks();
            showCardexPopup(id, this);
        });
    }
    function refresh() {
        var _url = 'service.asmx/GetList?table=Service&qd=service' + appendTime();
        if (_Context.isStoreUser) {
            _url = 'service.asmx/GetList?table=Service&qd=storeuserservice' + appendTime();
        }
        var serviceTypeID = $('#FServiceTypeID').val();
        if (serviceTypeID > 0) {
            var more = encodeURIComponent("ServiceTypeID=" + serviceTypeID);
            _url += '&more=' + more;
        }
        $("#flexi").flexOptions({ url: _url });
        $("#flexi").flexReload();

    }
    function showcallback(v, m, f) {
        if (v == 'Documents') {
            if (_Context.id > 0) {
                var _url = "get.aspx?op=GetHtml&table=ServiceImage&ID=" + _Context.id;
                showPopup(_url, null, getCloseButtons());
            }
            return false;
        }
        if (v == 'NewRelated') {
            show(-1);
        }
        if (v == 'Repeat') {
            show(_Context.id, null, null, 1);
        }
        if (!$('.modelname').val() && v == 'OK') {
            Growl.Notice(Lang.AddARowPlease, 4000);
            return false;
        }
        if (_Context.isStoreUser) {
            var count = 0;
            var yes = true;
            $('.groupingname').each(function () {
                count += 1;
                if ($(this).val() === "") {
                    yes = false;
                }
            });
            if ((count === 1 && !yes && v == 'OK') || (count === 0 && v == 'OK')) {
                Growl.Error(Lang.AddServiceGroupPlease, 4000);
                return false;
            }
        }
        if (v == 'Cancel') {
            return false;
        }
        restoreSelectedRows('#flexi');
        $('.StartDate').attr('name', 'StartDate');
        $('.EndDate').attr('name', 'EndDate');
        $('.StartDatesp').attr('name', 'StartDatesp');
        $('.fromdate').attr('name', 'FromDate');
        $('.expiredate').attr('name', 'ExpireDate');
        var qry = (_Context.id == -1) ? 'serviceinsert' : 'serviceupdate';
        return newMasterscallback(v, m, f, 'Service', qry, 'Normal,ServiceRelation,PanelServices,ServiceItems,ServicePrice,ServiceSpeciality,ServiceUnits,GroupingMember,ServiceVariate,ServiceProperties,ServiceMeta,ServiceInsurance,StoreServices'
            , 'normalupdate,servicerelationupdate,panelserviceupdate,serviceitemupdate,servicepriceupdate,servicespecialityupdate,serviceunitsupdate,servicegroupingupdate,servicevariateupdate,servicepropertiesupdate,servicemetaupdate,serviceinsuranceupdate,servicestoreupdate'
            , 'normalinsert,servicerelationinsert,panelserviceinsert,serviceiteminsert,servicepriceinsert,servicespecialityinsert,serviceunitsinsert,servicegroupinginsert,servicevariateinsert,servicepropertiesinsert,servicemetainsert,serviceinsuranceinsert,servicestoreinsert'
            , 'normaldelete,servicerelationdelete,panelservicedelete,serviceitemdelete,servicepricedelete,servicespecialitydelete,serviceunitsdelete,servicegroupingdelete,servicevariatedelete,servicepropertiesdelete,servicemetadelete,serviceinsurancedelete,servicestoredelete'
            , 'KitID,RelatedID,SubServiceID,ItemName,ModelName,SpecialtyID,UnitsName,GroupingID,VarBarCode,Property1,MetaID,InsuranceTypeID,StoreID'
            , null, '#subDetailForm', show);

    }
    function showCardexPopup(id, celDiv, successCallback) {
        _Context.id = id;
        $('.trSelected').removeClass('trSelected');
        var _url = 'get.aspx?op=GetHtml&table=service&view=cardexservice&ServiceID=' + id + '&id=' + id + appendTime();
        var btns = getButtons(true);
        showPopup(_url, function () { }, btns, null, successCallback);
    }
    function selectedserviceshowcallbak(v, m, f) {
        if (v == "OK")
            return generalOKScalar(v, m, f, "updateselectedservices", "updateselectedservices", "Service");
    }
    function showSelectedServiceForm(ids, celDiv, successCallback) {
        var _url = 'get.aspx?op=GetHtml&table=service&view=updateselectedservices&IDs=' + ids;
        if (ids.length == 1) {
            _url += '&id=' + ids;
        }
        _url += appendTime();
        var btns = getButtons();
        showPopup(_url, selectedserviceshowcallbak, btns, null, successCallback);
    }
    function show(id, celDiv, successCallback, repeat) {
        var serviceTypeID = $('#FServiceTypeID').val();
        var serviceTypeName = $('#FServiceTypeName').val();
        //if (parentRelatedId == -1 && id == -1){
        //     parentRelatedId = toInt($('#ParentRelatedID').val(), -1);
        //    if (parentRelatedId == -1) {
        //        parentRelatedId = toInt($('#MasterID').val(), -1);
        //   }
        //}
        if (serviceTypeID <= 0) {
            //alert(Lang.ChooseServiceType);
            //return;
            serviceTypeID = "";
            serviceTypeName = "";
        }
        var more = '&ServiceTypeName=' + encodeURIComponent(serviceTypeName) + '&ServiceTypeID=' + serviceTypeID;
        _Context.id = id;

        $('.trSelected').removeClass('trSelected');
        $('#row' + id).addClass('trSelected');
        saveSelectedRows('#flexi');
        $('.trSelected').removeClass('trSelected');
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + '&ParentRelatedID=' + parentRelatedId + '&Repeat=' + repeat + appendTime();
        _url += '&more=' + more;
        var btns = getBtn(id);
        showPopup(_url, showcallback, btns, null, successCallback);
    }

    function getBtn(id) {
        var btns = {};
        btns[Lang.OK] = 'OK';
        btns[Lang.GBNew] = 'New';
        btns[Lang.Close] = 'Cancel';


        if (id > 0) {
            // btns[Lang.Related] = 'NewRelated';
            if (_options.viewController != interfaceEnum.TaxPayer) {
                btns[Lang.Documents] = 'Documents';
            }
            btns[Lang.Repeat] = 'Repeat';


        }
        return btns;
    }
    function checkMark(celDiv, id, funcShow) {
        funcShow = funcShow || show;
        var ModifyDate = $(celDiv).html();
        $(celDiv).html('<input type="checkbox" title="' + ModifyDate + '" class="checkmark" />');
    }
    function bindCheckBoxClick() {
        $('.checkmark').click(function () {
            var elem = $(this);
            var id = elem.parent().parent().parent().attr('id');
            id = id.substring(id.lastIndexOf('row') + 3);
            if (elem.is(":checked")) {
                saveCheckedRows(id);
            } else {
                saveDisCheckedRows(id);
            }
            createServiceTagPrintButton();
        });
    }

    function bindMasterCheckBox() {
        $(".mastercheckmark").click(function () {
            var masterElem = $(this);
            if (masterElem.is(":checked")) {
                $('.checkmark').each(function () {
                    var elem = $(this);
                    var id = elem.parent().parent().parent().attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    saveDisCheckedRows(id);
                    saveCheckedRows(id);
                    $("#flexi").flexReload();
                });
            } else {
                $('.checkmark').each(function () {
                    var elem = $(this);
                    var id = elem.parent().parent().parent().attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    saveDisCheckedRows(id);
                    $("#flexi").flexReload();
                });
            }
            createServiceTagPrintButton();
        });
    }
    // ------------------------------
    // startup code
    // ------------------------------
    if (_Context.isStoreUser) {
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: _Context.title } }));
    } else {
        checkAccess(['stores,service']);
        if ($.urlParam('menu') == 'storea') {
            $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: _Context.title, parentTitle: Lang.Store, parentUrl: 'menu/store.aspx' } }));            
        }
        else {
            $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: _Context.title, parentTitle: Lang.Store, parentUrl: 'menu/store.aspx' } }));
            //setClassService();
        }
    }
    //autoCompleteFree('Supplier', 'supplierauto', "#fModelName", "#justfurfun"
    //, null
    //, function (data, i, n, value) {
    //    return data[1] + ' (' + data[2] + ')';
    //});
    autoComplete('ServiceType', 'servicetypeauto2', "#fServiceTypeName", "#justfurfun"
        , function (event, data, formatted) {
            refresh();
        }
        , function (data, i, n, value) {
            return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Code + data[2] + '</div>';
        });
    run();
    $('.searchbarcode, .searchvariatbarcode').blur(function () {
        var barcode = $(this).val();
        if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
            barcode = barcode.substring(3, 16);
        }
        if (barcode !== '' && typeof barcode !== "undefined")
            $(this).val(fa2En(barcode));
    });
    function createServiceTagPrintButton() {
        var ids = '0';
        for (var i = 0; i < _checkedRowIDs.length; i++) {
            if (i == 0)
                ids = _checkedRowIDs[i] + '|';
            else
                ids += _checkedRowIDs[i] + '|';
        }

        // if (ids.length > 0) {
        replacePrintButtonLocal({
            primary: {
                text: Lang.GBServiceTagPrint,
                href: Router.Generate("print-servicebarcode", { params: { ids: ids }, query: { report: 'servicetag', print: "true" } })
            },
            other: [
                {
                    text: Lang.GBServiceTagPrint + '2',
                    href: Router.Generate("print-servicebarcode", { params: { ids: ids }, query: { report: 'servicetag2', print: "true" } })
                },
                {
                    text: Lang.GBServiceTagPrint + '3',
                    href: Router.Generate("print-servicebarcode", { params: { ids: ids }, query: { report: 'servicetag3', print: "true" } })
                },
                {
                    text: Lang.GBServiceTagPrint + '4',
                    href: Router.Generate("print-servicebarcode", { params: { ids: ids }, query: { report: 'servicetag4', print: "true" } })
                }
            ]
        });
        // }
        //else {
        //    Growl.Error(Lang.PleseSelectAService, 3000);
        //}
    }
    function replacePrintButtonLocal(data) {
        var parentContainer = '';
        if ($('.servicetagprint').length > 0) {
            parentContainer = $('.servicetagprint').parent().parent();
            parentContainer.removeClass('fbutton');
            parentContainer.addClass('servicetagprintdiv');
        }
        else {
            parentContainer = $('.servicetagprintdiv');
        }
        parentContainer.empty();

        var dropDownPrintButton = CompileHB("shiny-print-button", data);
        parentContainer.prepend(dropDownPrintButton);

        $('.printbuttondiv').removeClass('dropup')
        $('.printbuttondiv').addClass('dropdown')
    }
}