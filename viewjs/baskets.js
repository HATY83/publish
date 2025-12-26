/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-29: 
    - file created
*/
function view_baskets() {
    document.title = Lang.Basket;
    var startupID = -1;
    function doCommand(com, grid) {
        if (com == Lang.FactorRole) {
            createStoreDraft(grid);
        }
        else if (com == Lang.VendorMsgToUsers) {
            var ids = '';
            var id = '';
            $('.trSelected', grid).each(function () {
                id = $(this).attr('id');
                id = id.substring(id.lastIndexOf('row') + 3);
                ids += id + ',';
            });
            if (ids == '')
                return;
            ids = ids.substr(0, ids.length - 1);
                var btns = getButtons();
                var op = "GetHtml";
                var _url = 'get.aspx?op=' + op + '&table=VendorsMessages&qd=vendorsmessagesinsert&view=vendorsmessages&BasketsIDs=' + ids + appendTime();
                showPopup(_url, writMsg, btns, '1%', null, true);
        }
        else if (com == Lang.BasketDetailSms) {
            var ids = '';
            var id = '';
            $('.trSelected', grid)
                .each(function() {
                    id = $(this).attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    ids += id + ',';
                });
            if (ids == '')
            {
                Growl.Error(Lang.ChooseRow, 4000);
                return;
            }
            if (ids.split(',').length > 2) {
                Growl.Error(Lang.JustOneRowPlease, 4000);
                return;
            }
            showSendTempSms(-1, null, id);
            return;
        }
        else if (com == Lang.BasketReport) {
            var basketReportUrl = 'reports/accounting/BasketReport.aspx';
            window.open(basketReportUrl, '_blank');
            return;
        }
        else if (com == Lang.DiscountCode) {
            var discountCodeUrl = 'list.aspx?table=DiscountCode';
            window.open(discountCodeUrl, '_blank');
            return;
        }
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
        if (isNew && com != Lang.GBNew) {
            var desiredEntryTaskID = $(".fbutton span:contains(" + com + ")").attr('class').substring('new '.length);
            //alert(desiredEntryTaskID);
            show(-1, null, null, desiredEntryTaskID);
        }
        else 
            generalCommand(com, grid, show);
    }
    function getBtns() {
        var btns = [];
        btns = getTaskGridButtons(WorkflowTypeEnum.Basket, doCommand, "sales", "basket");
        //btns.push({ separator: true });
        //btns.push({ name: Lang.VendorMsgToUsers, bclass: 'VendorMsgToUsers', onpress: doCommand });
        if (!_Context.isStoreUser) {
            btns.push({ name: Lang.BasketDetailSms, bclass: 'BasketDetailSms', onpress: doCommand });
            btns.push({ name: Lang.BasketReport, bclass: 'BasketReport', onpress: doCommand });
        }
        btns.push({ name: Lang.DiscountCode, bclass: 'DiscountCode', onpress: doCommand });
        return btns;
    }

    function showSendTempSmsCallback(v, m, f) {
        if (v === "OK") {
            if (f.Msg === '') {
                Growl.Error(Lang.EmptyMsg);
                return false;
            };
        }
        return newShowcallback(v, m, f, 'tempsmsupdate', 'tempsmsinsert', _Context.table, '#subDetailForm', showSendTempSms);
    }

    function showSendTempSms(id, successCallback, basketid) {
        _Context.id = id;
        var btns = {};
        btns[Lang.SendTempSMS] = 'OK';
        btns[Lang.GBNew2] = 'New';
        btns[Lang.Close] = 'Cancel';
        var _url = 'get.aspx?op=GetHtml&table=TempSMS&qd=tempsms&id=' + id  + '&BasketID=' + basketid + appendTime();
        showPopup(_url, showSendTempSmsCallback, btns, null, successCallback);
    }

    function run() {
        var _url = 'service.asmx/GetList?table=basket&qd=basket' + appendTime();
        if (!_Context.isStoreUser)
            _url = 'service.asmx/GetList?table=basket&qd=basketadmin' + appendTime();
        $("#flexi").flexigrid
        (
        {
            url: _url,
            dataType: 'xml',
            colModel:
            [
                { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                { display: Lang.VendorName, name: 'VendorName', sortable: true, css_class: 'width-100 align-center', hide: _Context.isStoreUser },
                { display: Lang.RecordDate, name: 'RecordDate', sortable: true},
                { display: Lang.Code, name: 'Code', css_class: 'width-60 align-center' },
                { display: Lang.DeliveryTime, name: 'DeliveryTimeChar', sortable: true, css_class: 'date-cell' },
                { display: Lang.SendOption, name: 'SendOption', sortable: true, css_class: 'width-70' },
                { display: Lang.BasketDate, name: 'BasketDate', sortable: true, hide: true, css_class: 'date-cell' },
                { display: Lang.TotalAmount, name: 'TotalNum', sortable: true, css_class: 'width-50 align-center', footer: 'sum' },
                { display: Lang.TotalPrice, name: 'TotalPrice', sortable: true, process: showMonetary, css_class: 'width-90 align-center', footer: 'sum' },
                //{ display: Lang.Status, name: 'Status', sortable: true, process: _displayBasketStatus, css_class: 'width-50 align-center' },
                { display: Lang.PreStatus, name: 'PreTaskName', sortable: true, css_class: 'width-70 align-center' },
                { display: Lang.Status, name: 'TaskName', sortable: true, css_class: 'width-70 align-center' },
                { display: Lang.PayStatus, name: 'PayStatus', sortable: true, process: _displayBasketPayStatus, css_class: 'width-90 align-center' },
                { display: Lang.PayMethod, name: 'PayMethod', sortable: true, process: _displayBasketPayMethod, css_class: 'width-70 align-center' },
                { display: Lang.StoreDraftID, name: 'StoreDraftID', hide: true, process: displayStoreDraftID },
                { display: Lang.StoreDraft, hide: true, name: 'StoreDraftTitle', sortable: false, process: displayStoreDraftTitle },
                { display: Lang.Status, name: 'RecordStatus', sortable: true, process: _displayBasketRecordStatus, css_class: 'width-50 align-center recordstatus' },
                { display: Lang.Aggregate, name: 'MultiVendor', sortable: true, process: showBool, css_class: 'width-50 align-center MultiVendor' },
                { display: 'EditTimeExpiration', name: 'EditTimeExpiration', hide: true, css_class: 'edittimeexpiration date-cell' },
                { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, hide: hideColumn("sales", "basket", "edit"), css_class: 'action-cell' }
            ],
            buttons: getBtns(),
                searchitems: null,
                sortname: "BasketDate",
                sortorder: "desc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight, resizable: gridResizable,
                singleSelect: false,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    show(id);
                },
                onSuccess: function (grid) {
                    postProcessGrid();
                    if (startupID != -1) {
                        show(startupID);
                        startupID = -1;
                    }
                }
            });
    }
    function displayStoreDraftID(celDiv, id) {
        $(celDiv).addClass('_sid');
    }
 
    function displayStoreDraftTitle(celDiv, id) {
        $(celDiv).addClass('_sno');
    }
 
    function postProcessGrid()
    {
        setTimeout(function () {
            showStoreDraftLinks();
            colorRecordStatus();
        }, 500);
    }
    function showStoreDraftLinks() {
        $('#flexi tr').each(function () {
            var _sid = $('._sid', this).html();
            //alert(_id);
            if (_sid && _sid != '') {
                $('._sno', this).html("<a href='list.aspx?table=StoreDraft&id=" + _sid + "'>" + $('._sno', this).html() + "</a>");
            }
        });
    }
    function _displayBasketStatus(celDiv, id) {
        var type = toInt($(celDiv).html(), 0);
        displayBasketStatus(celDiv, type);
    }
    function _displayBasketPayStatus(celDiv, id) {
        var type = toInt($(celDiv).html(), 0);
        displayBasketPayStatus(celDiv, type);
    }
    function _displayBasketRecordStatus(celDiv, id) {
        var type = toInt($(celDiv).html(), 0);
        displayRecordStatus(celDiv, type);
    }
    function _displayBasketPayMethod(celDiv, id) {
        var type = toInt($(celDiv).html(), 0);
        displayBasketPayMethod(celDiv, type);
    }
    function colorRecordStatus() {

        $('#flexi tr .edittimeexpiration').each(function () {
            var editTimeExpiration = toInt($('div', this).html(), 0);
            if (editTimeExpiration < 0)
                $(this).closest('tr').find('td').css('background-color', '#ff944d');
        });

        $('#flexi tr .recordstatus').each(function () {
            var recordstatus = $('div', this).html();
            if (recordstatus === Lang.IsEditing)
                $(this).closest('tr').find('td').css('background-color', '#ff4d4d');
        });
    }
    function show(id, celDiv, successCallback, desiredEntryTaskID) {
        //var btns = {};
        //if (id <= 0) {
        //    btns = getCloseButtons();
        //} else {
        //    btns[Lang.OK] = 'OK';
        //    btns[Lang.Confrim] = 'Confrim';
        //    btns[Lang.BasketStatusCanceled] = 'BasketStatusCanceled';
        //    btns[Lang.Close] = 'Cancel';
        //}
        var btns;
        if (id == -1)
            btns = getDefaultButtons(false);
        else {
            btns = getTaskButtons(WorkflowTypeEnum.Basket, id, false, "sales", "basket");
        }

        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=Basket&qd=basket&id=' + id;
        if (desiredEntryTaskID)
            _url += '&DesiredEntryTaskID=' + desiredEntryTaskID;
        _url += appendTime();
        showPopup(_url, showcallback, btns, null, successCallback, true);
    }
    function showcallback(v, m, f) {
        if (v == 'Print') {
            applyPrintFields('Basket');
            printSubform();
            return false;
        }
        if (v == 'ChangeLog') {
            showLogChange(_Context.table, _Context.id, WorkflowTypeEnum.Basket);
            return false;
        }
        var ok = false;
        var status = toInt($('#HiddenStatus').val(), -1);
        if (v == 'Confrim') {
            if (status == 1) {
                ok = runQuery('basketconfirm', 'Basket', '&BasketID=' + $('#MasterID').val() + '&VendorMsg=' + $('#VendorMsg').val());
                if (ok) {
                    Growl.Notice(Lang.Success, 3000);
                } else {
                    Growl.Notice(Lang.Failed, 3000);
                }
            } else {
                Growl.Notice(Lang.BasketStatusMsg, 3000);
                return false;
            }
            $("#flexi").flexReload();
            return true;
        }
        if (v == 'BasketStatusCanceled') {
            if (status == 1) {
                ok = runQuery('basketcanceled', 'Basket', '&BasketID=' + $('#MasterID').val() + '&VendorMsg=' + $('#VendorMsg').val());
                if (ok) {
                    Growl.Notice(Lang.Success, 3000);
                } else {
                    Growl.Notice(Lang.Failed, 3000);
                }
            } else {
                Growl.Notice(Lang.BasketStatusMsg, 3000);
                return false;
            }
            $("#flexi").flexReload();
            return true;
        }
        if (v == 'Cancel')
            return true;

        var qry = (_Context.id == -1) ? 'basketinsert' : 'basketupdate';
        if (v != 'OK' && v != 'New') {
            var valid = validateInputs('#detailForm', f);
            if (!valid)
                return false;
            var taskMsg = f.ConfirmTaskMsg;
            //var taskMsg = prompt(Lang.ConfirmTaskMsg, '');
            //if (taskMsg == null)
            //    return false;
            generalMastercallback('OK', m, f, 'Basket', qry, 'BasketItem'
                    , 'basketitemupdate', 'basketiteminsert', 'basketitemdelete', 'ServicePriceID', null, show, null, null);
            if (!_Context.success)
                return false;
            var more = '&RelatedID=' + f.MasterID + '&NextTaskID=' + v + '&UserID=' + _Context.userID + '&Type=' + WorkflowTypeEnum.Basket
                + '&Msg=' + encodeURIComponent(taskMsg) + '&FileName=' + encodeURIComponent(f.FileName);
            if (runQuery('dotransition', 'TaskImpl', more)) {
                setTimeout(function () { $("#flexi").flexReload(); }, 200);
                return true;
            }
            return false;
        }

        if (!checkWorkflowStatus(f))
            return false;
        
        return newMastercallback(v, m, f, 'Basket', qry, 'BasketItem'
            , 'basketitemupdate', 'basketiteminsert', 'basketitemdelete', 'ServicePriceID', null, show, null, null); //'basketextra'
    }
    
    function createStoreDraft(grid) {
        var ids = '';
        $('.trSelected', grid).each(function () {
            id = $(this).attr('id');
            id = id.substring(id.lastIndexOf('row') + 3);
            ids += id + ',';
        });
        if (ids == '')
            return;
        ids = ids.substr(0, ids.length - 1);
        var storeDraftID = getServerValue("basket2storedraft", 'StoreDraft', 'ids=' + ids);
        if (!storeDraftID)
            displayError(Lang.Basket2StoreDraftError);
        else
            displayError(Lang.Basket2StoreDraftSuccess + "<br /><a href='list.aspx?table=StoreDraft&id=" + storeDraftID + "'>" + Lang.Purchase2RefuseShow + "</a>", null, Lang.Success);
    }

    function writMsg(v, f, m) {
        if (v == 'OK') {
            if (!$('#VendorMessage').val()) {
                Growl.Notice(Lang.EmptyMsg, 3000);
                return false;
            }
            var more = '&BasketsIDs=' + $('#BasketsIDs').val() + '&VendorMessage=' + $('#VendorMessage').val();
            var vendorsMassagesId = getServerValue("vendorsmessagesinsert", 'VendorsMessages', more);
            if (!vendorsMassagesId) {
                Growl.Notice(Lang.Failed, 3000);
                $("#flexi").flexReload();
                return true;
            }
            Growl.Notice(Lang.Success, 3000);
            $("#flexi").flexReload();
            return true;
        }
        $("#flexi").flexReload();
        return true;
    }

    // ------------------------------
    // startup code
    // ------------------------------
   // checkAccess(['sales,basket']);
    //checkLevel(2);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Basket} }));
    setClassSales();
    dateSelect('.dateSelect');
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    $('#chprint').click(function () { choosePrintFields(_Context.table); });
    if (_Context.isStoreUser)
        $('.vendorname').hide();
    run();
}