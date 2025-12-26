/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-30: file created
*/
function view_drugstorestoredrafts() {
    var mediumDisply = false;
    var transferBetweenDrugStores_Out_TaskId = toInt(getDrugStoreSettings('TransferBetweenDrugStores_Out'), 0);
    if ($(window).width() <= 1025) {
        mediumDisply = true;
    }
    //$('#NationalCode_Tamin').keypress(function (event) {
    //    debugger;
    //    if (event.keyCode == 13) {
    //            $('#PrescriptionFetch_Tamin').click();
    //    }
    //});

    $('#NationalCode_Tamin').keydown(function (e) {
        if (e.keyCode === 13) {
            $('#PrescriptionFetch_Tamin').click();
        }
    });

    $('#NationalCode_Salamat').keydown(function (e) {
        if (e.keyCode === 13) {
            $('#PrescriptionFetch_Salamat').click();
        }
    });

    $('#NationalCode_Salamat_New').keydown(function (e) {
        if (e.keyCode === 13) {
            $('#PrescriptionFetch_Salamat_New').click();
        }
    });

    document.title = Lang.DrugStoreStoreDraft;
    var storeMode;
    var startupID = -1;
    var useCashRegisters = toInt(getSettings("UseCashRegisters"), 0);
    var payCodeElm = $('#PayCode');
    if (useCashRegisters >= 1) {
        payCodeElm.focus();
        payCodeElm.blur(function () {
            var payCode = $(this).val();
            $(this).val('');
            if (toInt(payCode, 0) > 0)
                drugStoredraftShow(payCode);
        });
    } else {
        payCodeElm.hide();
    }

    var accessToprescriptionrecord = hasAccess("general", "generalsettings", "prescriptionrecord");
    if (!accessToprescriptionrecord || _options.viewController == interfaceEnum.DrugStoreKu)
    {
        $('#NationalCode_Tamin_Div').hide();
        $('#NationalCode_Salamat_New_Div').hide();
    }

    function doCommand(com, grid) {
        if (com == Lang.ShowStoreHandling) 
        {
            if ($('.showStoreHandling').hasClass('glyphicon-ok')) {
                $('.showStoreHandling').removeClass('glyphicon glyphicon-ok');
            } else {
                $('.showStoreHandling').toggleClass('glyphicon glyphicon-ok');
            }
            let more = '__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) <> 7';
            if ($('.showStoreHandling').hasClass('glyphicon-ok')) {
                more = '__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) = 7';
            }
            let _url = '';
            if ($('#WithoutDocument').prop('checked')) {
                _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorestoredraftnoinheritancewithoutdocument&more=' + more + appendTime();
            } else {
                _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorestoredraftnoinheritance&more=' + more + appendTime();
            }
            $("#flexi").flexOptions({ url: _url });
            $('#fRefresh').click();
            return;
        }
        if (com == Lang.CreateDailyStoreDraft) {

            var btns = {};
            btns[Lang.CreateDailyStoreDraft] = 'Create';
            btns[Lang.Close] = 'Cancel';
            _Context.id = -1;
            var op = "GetHtml";
            var _url = 'get.aspx?op=' + op + '&table=' + _Context.table + '&qd=' + _Context.query + '&view=createdailystoredraft&showInsurance=1' + appendTime();
            saveSelectedRows("#flexi");
            showPopup(_url, createStoreDraftCallback, btns, '1%', null, true);
            return;
        }
        if (com == Lang.DrugStore) {
            window.open('menu/drug.aspx')
            return;
        }
        //if (com == Lang.InsuranceType) {
        //    window.open('list.aspx?table=InsuranceType&menu=accountinga')
        //    return;
        //}
        var isNew = com == Lang.GBNew;
        if (!isNew) {
            var btn = $(".fbutton span:contains(" + com + ")");
            if (btn.hasClass('new'))
                isNew = true;
        }
        if (isNew) {
            var more = '&Type=' + WorkflowTypeEnum.StoreDraft;
            var count = getServerValue('checkworkflow', 'Workflow', more);
            if (count == 0 || count == null) {
                displayError(Lang.WorkflowM1);
                return;
            }
        }
        if (com == Lang.ColDel) {
            var storedraftId = getRowIDs(grid);
            var storedraftUserId = -1
            var workflowStatus = 0
            if (storedraftId > 0) {
                var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=getstoredraftdeleteaccessinfo&ID=' + storedraftId + appendTime();
                var storedraftDeleteAccessInfo = getServerValues(_autourl);
                storedraftUserId = storedraftDeleteAccessInfo[0];
                workflowStatus = toInt(storedraftDeleteAccessInfo[1], 0);
            }

            if ((workflowStatus == 1 && (!hasAccess("sales", "storedraft", "count") || !hasAccess("sales", "storedraft", "price") || !hasGeneralAccess("alloweditfinalized", generalSettings)))
                || (storedraftUserId != _Context.userID && !hasAccess("sales", "storedraft", "editotheruserfactor"))) {
                alert(Lang.AccessToThisPageIsProhibited);
                return;
            }
            generalCommand(com, grid, drugStoredraftShow);
        }
        if (isNew && com != Lang.GBNew) {
            var desiredEntryTaskID = $(".fbutton span:contains(" + com + ")").attr('class').substring('new '.length);
            //alert(desiredEntryTaskID);
            if (transferBetweenDrugStores_Out_TaskId > 0 && transferBetweenDrugStores_Out_TaskId == toInt(desiredEntryTaskID, 0))
                transferBetweenDrugStores_Out(-1, null, null, desiredEntryTaskID);
            else
                drugStoredraftShow(-1, null, null, desiredEntryTaskID);
        }
        else {
            generalCommand(com, grid, drugStoredraftShow);
        }
    }

    var insuranceColumnhide = false;
    if (_options.viewController == interfaceEnum.DrugStoreKu) //ku_drugstore
        insuranceColumnhide = true;
    function run(onlyWithoutDocumnet) {
        autoComplete('TasK', 'storedraftphase', "#fTaskName", "#fTaskID");
        autoComplete('InsuranceType', 'insurancetypeauto1', "#fInsuranceTypeName", "#FInsuranceTypeID");
        var _url = '';
        if (onlyWithoutDocumnet)
            _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorestoredraftnoinheritancewithoutdocument&more=__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) <> 7' + appendTime();
        else
            _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorestoredraftnoinheritance&more=__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) <> 7' + appendTime(); // ' + (_Context.workflowInheritance ? 'drugstorestoredraft' : 'drugstorestoredraftnoinheritance') + '
        //var _url = 'service.asmx/GetQueryList?table=' + _Context.table + '&qd=drugstorestoredraftlist' + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.FactorNo, name: 'NOSerial', sortable: true, css_class: 'width-70 align-center' },
                            { display: Lang.FactorDate, name: 'FactorDate', sortable: true, process: capturePriceDate, css_class: 'date-cell' },
                            { display: Lang.SaveTime, name: 'DateTime', sortable: true, css_class: 'width-110 align-center' },
                            { display: Lang.SaveTime, name: 'Time', sortable: true, hide: true, css_class: 'width-120 align-center' },
                            { display: Lang.InsuranceName, name: 'InsuranceTypeName', hide: insuranceColumnhide, sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.Comments, name: 'Comments', sortable: true, css_class: '', hide: mediumDisply },
                            { display: Lang.Buyer, name: 'BuyerName', sortable: true, css_class: 'width-110 align-center' },
                            { display: Lang.User, name: 'UserName', sortable: true, css_class: 'align-center width-70' },
                            { display: Lang.TotalAmount, name: 'TotalAmount', sortable: true, css_class: 'width-60 align-center', footer: 'sum', hide: true },
                            { display: Lang.TotalS, name: 'FinalPriceWithTechnicalRight', sortable: true, process: showMonetary, css_class: 'width-80 align-center' },
                            { display: Lang.PayMethod, name: 'PayMethod', sortable: true, css_class: 'width-80 align-center', process: displayPayMethod },
                            { display: Lang.Status, name: 'VoucherID', hide: true, process: displayVoucherID },
                            { display: Lang.Status, name: 'DocItemID', hide: true, process: displayDocItemID },
                            { display: Lang.DocumentNumber, name: 'VoucherNo', sortable: true, process: displayVoucherNo, css_class: 'width-70 align-center' },
                            { display: Lang.SaveTime, name: 'PreScriptionWebServiceType', sortable: true, hide: true },
                            { display: Lang.SaveTime, name: 'NewPatientName', sortable: true, hide: true },
                            { display: Lang.SaveTime, name: 'NewDoctorName', sortable: true, hide: true },
                            { display: Lang.Return, name: 'ReturnID', sortable: true, hide: true, css_class: 'returnid' },
                            {
                                display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) {editLinkInternal(celDiv, id);}
                                , hide: hideColumn("sales", "storedraft", "edit"), css_class: 'action-cell'
                            }
                        ],
                    buttons: getBtns(),
                    searchitems: null,
                    sortname: "ID",
                    sortorder: "desc",
                    usepager: true,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,

                    height: gridHeight, resizable: gridResizable,
                    singleSelect: true,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        var desiredEntryTaskId = toInt(getServerValue('getstoredraftdesiredentrytaskId', 'StoreDraft'
                            , '&StoreDraftID=' + id), 0);
                        if (transferBetweenDrugStores_Out_TaskId > 0 && desiredEntryTaskId == transferBetweenDrugStores_Out_TaskId)
                            transferBetweenDrugStores_Out(id, this);
                        else
                            drugStoredraftShow(id, this);
                    },
                    onSuccess: function (grid) {
                        postProcessGrid();
                        if (startupID != -1) {
                            var tbd_Out = $.urlParam('tbd_Out');
                            if (!tbd_Out)
                                tbd_Out = -1
                            if (tbd_Out == 1)
                                transferBetweenDrugStores_Out(startupID);
                            else
                                drugStoredraftShow(startupID);

                            startupID = -1;
                        }
                    }
                });
    }

    function editLinkInternal(celDiv, id) {
        //funcShow = funcShow || show;
        $(celDiv).html('<img src="img/edit.gif" />');
        $(celDiv).click(function (event) {
            event.preventDefault();
            if (clicksDisabled)
                return;
            disableClicks();
            var desiredEntryTaskId = toInt(getServerValue('getstoredraftdesiredentrytaskId', 'StoreDraft'
                , '&StoreDraftID=' + id), 0);
            if (transferBetweenDrugStores_Out_TaskId > 0 && desiredEntryTaskId == transferBetweenDrugStores_Out_TaskId)
                transferBetweenDrugStores_Out(id, this);
            else
                drugStoredraftShow(id, this);
        });
    }

    function colorComments() {
        $('#flexi tr .returnid').each(function () {
            var cmnts = $('div', this).html();
            if (cmnts && cmnts.trim() != '')
                $(this).closest('tr').find('td').css('background-color', '#F0AD4E');
        });
    }
    function displayPayMethod(celDiv, id) {
        var _mode = parseInt($(celDiv).html(), 16);
        displayStoreDraftPayMethod(celDiv, _mode);
    }
    function displayVoucherID(celDiv, id) {
        $(celDiv).addClass('_vid');
    }
    function displayDocItemID(celDiv, id) {
        $(celDiv).addClass('_diid');
    }
    function displayVoucherNo(celDiv, id) {
        $(celDiv).addClass('_vno');
    }
    function postProcessGrid() {
        setTimeout(function () {
            showVoucherLinks();
            //colorTasks();
            colorComments();
        }
            , 100);
    }
    function getBtns() {
        var btns = [];
        btns = getTaskGridButtons(WorkflowTypeEnum.StoreDraft, doCommand, "sales", "storedraft");
        btns.push({ separator: true });
        //btns.push({ name: Lang.TemporaryStoreDaraft, bclass: 'newtemp', onpress: doCommand });
        btns.push({ name: Lang.CreateDailyStoreDraft, bclass: 'daily', onpress: doCommand, onaccess: hasAccess("sales", "storedraft", "isdaily") });
        btns.push({ name: Lang.DrugStore, bclass: 'config', onpress: doCommand, onaccess: hasAccess("drugstore", "drugstore", "drugstoreconfig") }); //, 
        btns.push({ name: Lang.ShowStoreHandling, bclass: 'showStoreHandling', onpress: doCommand });
        //btns.push({ name: Lang.InsuranceType, bclass: 'insurancetype', onpress: doCommand }); //, onaccess: hasAccess("sales", "insurancetype", "insurancetype")
        return btns;
    }
    function createStoreDraftCallback(v, m, f) {

        if (v == 'Create') {
            var ok = getServerValue('createdailystoredraft', 'StoreDraft', '&FromDate=' + f.FromDate + '&ToDate=' + f.ToDate + '&MainFactorDate=' + f.MainFactorDate);
            if (ok == 1) {
                runQuery('createdailystoredraftdocument', 'StoreDraft', '&MainFactorDate=' + f.MainFactorDate);
                Growl.Notice(Lang.Success, 3000);
                $("#flexi").flexReload();
            } else if (ok == -1) {
                Growl.Error(Lang.DailyStoreDraftMsg, 3000);
            } else {
                Growl.Error(Lang.Failed, 3000);
            }
            return;
        }
        return true;
    }
    function showVoucherLinks() {
        setTimeout(function () {
            $('#flexi tr').each(function () {
                var _id = $('._vid', this).html();
                var _docitemid = $('._diid', this).html();
                //alert(_id);
                if (_id && _id != '')
                    $('._vno', this).html("<a href='list.aspx?table=DocumentAccounting&id=" + _id + "&itemid=" + _docitemid + "'>" + $('._vno', this).html() + "</a>");
            });
        }, 500);
        //ValidVoucher
    }

    function printPayCode() {
        runQuery('readytoprint', 'StoreDraft', 'ID=' + _Context.id + '&ReadyToPrint=4');
        //window.open("print/storedraft/" + _Context.id + "/SalesInvoice?print=true&report=PayCode");
    }


    $('#BuyPriceUpdate').click(function () {
        var access = hasAccess("general", "generalsettings", "buypriceupdate");
        if (!access) {
            displayError(Lang.AccessToThisPageIsProhibited);
            return false;
        }
        var _url = 'get.aspx?op=GetHtml&table=StoreDraft&view=storedraftupdatebuyprice' + appendTime();
        var btns = {};
        btns[Lang.OK] = "OK";
        btns[Lang.Cancel] = "_CANCEL_";

        showPopup(_url, function (v, m, f) {
            if (v == "OK") {
                var more = '&FromDate=' + f.FromDate;
                more += '&ToDate=' + f.ToDate;
                more += '&CommodityID=' + f.CommodityID;
                more += '&BuyPrice=' + f.BuyPrice.replace(/\,/g, '');
                if (f.FromNum) {
                    more += '&FromNum=' + f.FromNum;
                } else {
                    more += '&FromNum=NULL';
                }
                if (f.ToNum) {
                    more += '&ToNum=' + f.ToNum;
                } else {
                    more += '&ToNum=NULL';
                }
                var ok = getServerValue('storedraftbuypriceupdate', 'StoreDraft', more);
                Growl.Notice(ok + Lang.NumOfAffectedRows, 4000);
            }
        }, btns);
    });

    // ------------------------------
    // startup code
    // ------------------------------
    dateSelect('.dateSelect');
    checkAccess(['drugstore,drugstorestoredraft']);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.DrugStoreStoreDraft, parentTitle: Lang.SellAndBuy, parentUrl: 'menu/sales.aspx' } }));
    setClassSales();
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    run(false);

    $('#PrescriptionFetch_Salamat').click(function () {
        var nationalCode = $('#NationalCode_Salamat').val();
        preScriptionFetch(nationalCode, 2, "", "", 0)
    })

    $('#PrescriptionFetch_Salamat_New').click(function () {
        var nationalCode = $('#NationalCode_Salamat_New').val();
        preScriptionFetch(nationalCode, 2, "", "", 1)

    })

    $('#PrescriptionFetch_Tamin').click(function () {

        if (!isValidNationalCode($('#NationalCode_Tamin').val())) {
            Growl.Error(Lang.InvalidNationalCode, 3000)
        } else {
            var htm = '<div class="input-group">'
                + '<input class="form-control input-sm" id="TowStepCode" placeholder="' + Lang.PleaseEnterTheCode + '" value = "" />'
                + '<div class="input-group-btn">'
                + '<input type="button" id="SendTowStepCode" class="btn btn-grey input-sm" value="' + Lang.Send + '" />'
                + '</div>'
                + '</div>'

            $('#TowStepModalContent').empty();
            $('#TowStepModalContent').append(htm);

            $('#SendTowStepCode').click(function () {
                var nationalCode = $('#NationalCode_Tamin').val();
                var code = $('#TowStepCode').val();
                if (code == '') {
                    $('#TowStepCode').focus();
                    return;
                }
                preScriptionFetch(nationalCode, 1, "", code, 0)

            });

            $('#TowStepCode').keydown(function (e) {
                if (e.keyCode === 13) {
                    $('#SendTowStepCode').click();
                }
            });

            // $('#PrescriptionFetch_Salamat').focusout();            
            $('#TowStepModalClick').click();
            setTimeout(function () { $("#TowStepCode").focus(); }, 200);

            //var nationalCode = $('#NationalCode_Tamin').val();
            //preScriptionFetch(nationalCode, 1, "", "", 0);
        }

    })


    function showTaminPrescriptionList(list, fetchCode) {
        //var pScriptionList = JSON.parse(list);
        $("#TowStepModalClose").click();
        var link = "";
        if (list.length > 1) {
            for (i = 0; i < list.length; i++) {
                var isSpecialPatient = ''
                if (toInt(list[i].IsSpecialPatient, 0) > 0)
                    isSpecialPatient = ('__' + Lang.IsSpecialPatient)

                link += '<a href="#" class="list-group-item list-group-item-info prescriptionlist" dname="' + list[i].doctorFullName + '" did="' + list[i].docId + '" pname="' + list[i].patientFirstName + ' ' + list[i].patientLastName + '" psid="' + list[i].HeadEprscId + '" dcomment="' + list[i].comments + '">'
                    + Lang.Doctor + ' ' + list[i].doctorFullName + ' __ ' + list[i].prescDate + isSpecialPatient;
                + '</a>';
            }
            $('#PScriptionLink .list-group').empty();
            $('#PScriptionLink .list-group').append(link);

            $('.prescriptionlist').click(function () {
                prescriptionlistItemClick($(this))
            });
            $('#ModalClick').click();
        }
        else if (list.length = 1) {
            prescriptionlistItemClick(null);
        }
        else {
            Growl.Error(Lang.ListIsEmpty, 4000);
        }
        function prescriptionlistItemClick(elm) {
            var nationalCode = $('#NationalCode_Tamin').val();
            var headEprscId = list[0].HeadEprscId;
            var dname = list[0].doctorFullName;
            var did = list[0].docId;
            var pname = list[0].patientFirstName + ' ' + list[0].patientLastName;
            var dComment = list[0].dcomment;

            if (elm != null) {
                if (elm.hasClass("firstclick")) {
                    event.preventDefault();
                    return;
                }
                elm.addClass("firstclick");
                Growl.Warn(Lang.PrescriptionFetchMsg, 3000)
                 headEprscId = elm.attr('psid');
                 dname = elm.attr('dname');
                 did = elm.attr('did');
                 pname = elm.attr('pname');
                 dComment = elm.attr('dcomment')
            }
            if (!dComment)
                dComment = '';
            var _url = "set.aspx?op=PrescriptionFetch&type=1&subType=list&pId=" + headEprscId + "&dname=" + dname
                + "&did=" + did + "&pname=" + pname + "&nc=" + nationalCode + "&dcomment=" + dComment + "&fcode=" + fetchCode + appendTime();
            $.ajax({
                type: "GET",
                url: _url,
                async: false,
                success: function (html) {
                    var res = JSON.parse(html);
                    var msgList = '';
                    if (res.type == 'warning') {
                        if (!(typeof (res.msg) == 'string')) {
                            var warnings = res.msg;
                            for (i = 0; i < warnings.length; i++) {
                                msgList += '<p>' + warnings[i].WarningMessage + '</p >';
                            }
                        } else {
                            msgList = res.msg;
                        }
                        Growl.Warn(msgList, 6000);
                    } else if (res.type == 'error') {
                        $("#ModalClose").click();
                        $('#msg').val(html); // because sometimes hrml is too long and we could not send it by url
                        $('#NationalCode_Salamat_New').val('');
                        $('#NationalCode_Tamin').val('');
                        drugStoredraftShow(res.storedraftId, null, null, null, null, "");
                        //if (!(typeof (res.msg) == 'string')) {
                        //    var errors = res.msg;
                        //    for (i = 0; i < errors.length; i++) {
                        //        msgList += '<p>' + errors[i].ErrorMessage + '</p >';
                        //    }
                        //} else {
                        //    msgList = res.msg;
                        //}
                        //Growl.Error(msgList, 6000);
                    }
                    else if (res.type == 'ok') {
                        $("#ModalClose").click();
                        if (toInt(res.storedraftId, -1) > 0) {
                            $('#NationalCode_Salamat_New').val('');
                            $('#NationalCode_Tamin').val('');
                            drugStoredraftShow(res.storedraftId);
                        } else {
                            Growl.Error(res.msg, 6000);
                        }
                    }
                    else {
                        Growl.Error(html, 6000);
                    }
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert('Status=' + xhr.status + ' StatusText=' + xhr.statusText + ' thrownError=' + thrownError);
                }
            });

        }
    }

    function showSalamatPrescriptionList(res) {
        if (res.isTwoStep || res.showPrintCodeBox) {
            $('#TowStepModalContent').parent().removeClass('notPaidRow');
                var htm = '<div class="input-group">'
                    + '<input class="form-control input-sm" id="TowStepCode" placeholder="' + Lang.PleaseEnterTheCode + '" value = "" />'
                    + '<div class="input-group-btn">'
                    + '<input type="button" id="SendTowStepCode" class="btn btn-grey input-sm" value="' + Lang.Send + '" />'
                    + '</div>'
                    + '</div>'

            if (res.isTwoStep) {
                htm = '<div class="input-group">'
                      + '<input class="form-control input-sm" id="TowStepCode" placeholder="' + Lang.PleaseEnterTheOnetimePassword + '" value = "" />'
                    + '<div class="input-group-btn">'
                    + '<input type="button" id="SendTowStepCode" class="btn btn-grey input-sm" value="' + Lang.Send + '" />'
                    + '</div>'
                    + '</div>'
                $('#TowStepModalContent').parent().addClass('notPaidRow');
            }

            $('#TowStepModalContent').empty();
            $('#TowStepModalContent').append(htm);
            if (!res.isCovered && res.showPrintCodeBox)
                Growl.Error(Lang.HasNotHealthDeserve, 9000);

            $('#SendTowStepCode').click(function () {
                //if ($(this).hasClass("firstclick")) {
                //    event.preventDefault();
                //    return;
                //}
                //$(this).addClass("firstclick");
                var nationalCode = $('#NationalCode_Salamat_New').val();
                var code = $('#TowStepCode').val();
                if (code == '') {
                    $('#TowStepCode').focus();
                    return;
                }
                if (res.showPrintCodeBox)
                    preScriptionFetch(nationalCode, 2, "", code, 1);
                else
                    preScriptionFetch(nationalCode, 2, code, "", 1);

            });
            $('#TowStepCode').keydown(function (e) {
                if (e.keyCode === 13) {
                    $('#SendTowStepCode').click();
                }
            });
            // $('#PrescriptionFetch_Salamat').focusout();
            if (!$('#TowStepModal').hasClass('in'))
              $('#TowStepModalClick').click();
            setTimeout(function () { $("#TowStepCode").focus(); }, 200);           
            
        }
        else {
            $("#TowStepModalClose").click();
            if (toInt(res.storedraftId, -1) > 0) {
                drugStoredraftShow(res.storedraftId);
            } else {
                Growl.Error(res.msg, 6000);
            }
        }
    }

    function preScriptionFetch(nationalCode, type, towStepCode_salamat, fetchCode, newMethod_salamat) {
        if (!isValidNationalCode(nationalCode)) {
            Growl.Error(Lang.InvalidNationalCode, 3000)
        } else {
            Growl.Notice(Lang.PrescriptionFetchMsg, 3000);
            var _url = "set.aspx?op=PrescriptionFetch&snewmethod=" + newMethod_salamat + "&type=" + type + "&nc=" + nationalCode + "&tscode=" + towStepCode_salamat + "&fcode=" + fetchCode + appendTime();
            $.ajax({
                type: "GET",
                url: _url,
                async: false,
                success: function (html) {
                    var res = JSON.parse(html);
                    var msgList = '';
                    if (res.type == 'warning') {
                        if (!(typeof (res.msg) == 'string')) {
                            var warnings = res.msg;
                            for (i = 0; i < warnings.length; i++) {
                                msgList += '<p>' + warnings[i].WarningMessage + '</p >';
                            }
                        } else {
                            msgList = res.msg;
                        }
                        Growl.Warn(msgList, 6000);
                    }
                    else if (res.type == 'error') {
                        if (res.prescriptionToStoreDraft) { //type == 2 && (printCode_salamat != '' || newMethod_salamat == 0)
                            $("#TowStepModalClose").click();
                            $('#msg').val(html); // because sometimes hrml is too long and we could not send it by url
                            $('#NationalCode_Salamat_New').val('');
                            $('#NationalCode_Tamin').val('');
                            drugStoredraftShow(res.storedraftId, null, null, null, null, "");

                        } else {
                            if (!(typeof (res.msg) == 'string')) {
                                var errors = res.msg;
                                for (i = 0; i < errors.length; i++) {
                                    msgList += '<p>' + (typeof (errors[i].ErrorMessage) == 'string') ? errors[i].ErrorMessage : errors[i].description + '</p >';
                                }
                            } else {
                                msgList = res.msg;
                            }

                            Growl.Error(msgList, 9000);
                        }
                    }
                    else if (res.type == 'ok') {
                        if (type == 1) { //tamin
                            if (!res.hasHealthDeserve)
                                Growl.Error(Lang.HasNotHealthDeserve, 9000);
                            showTaminPrescriptionList(res.msg, res.fetchCode)
                        }
                        else if (type == 2) { // salamt
                            showSalamatPrescriptionList(res)
                        }
                        else {
                            Growl.Notice(res.msg, 6000);
                            $("#flexi").flexReload();
                        }
                    }
                    else {
                        Growl.Error(html, 9000);
                    }

                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert('Status=' + xhr.status + ' StatusText=' + xhr.statusText + ' thrownError=' + thrownError);
                }
            });
            // Growl.Notice(Lang.Success, 3000)
        }

    }

    $('.searchbarcode').blur(function () {
        var barcode = $(this).val();
        if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
            barcode = barcode.substring(3, 16);
        }
        if (barcode !== '' && typeof barcode !== "undefined")
            $(this).val(fa2En(barcode));
    });

    $('#Salamat_Token_Refresh').click(function () {
        if (runQuery('setsalamttokentonull', 'StoreDraftConfig'))
            Growl.Notice(Lang.Success, 2000)
        else
            Growl.Error(Lang.Error, 2000)
    });

    $('#fTime_von, #fTime_bis').timeEntry(); //برای نمایش آیکون مربوط به ساعت
    $('#fTime_von').keyup(function () {
        if ($('#fTime_bis').val() == "")
            $('#fTime_bis').val("23:59");
    });
    $('#fTime_bis').keyup(function () {
        if ($('#fTime_von').val() == "")
            $('#fTime_von').val("00:00");
    });

    $('#WithoutDocument').change(function () {
        let more = '__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) <> 7';
        if ($('.showStoreHandling').hasClass('glyphicon-ok')) {
            more = '__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) = 7';
        }
        if (this.checked) {
            _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorestoredraftnoinheritancewithoutdocument&more=' + more + appendTime();
        } else {
            _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=drugstorestoredraftnoinheritance&more=' + more + appendTime(); // ' + (_Context.workflowInheritance ? 'drugstorestoredraft' : 'drugstorestoredraftnoinheritance') + '
        }
        $("#flexi").flexOptions({ url: _url });
        $("#flexi").flexReload();
    });
}