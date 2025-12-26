/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-29: 
    - file created
*/
function view_purchases() {
    var storeMode = true, totalPriceColmunHideshow = false;
    var mediumDisply = false;
    if ($(window).width() <= 1025) {
        mediumDisply = true;
    }
    var startupID = -1;

    function doCommand(com, grid) {
        if (com == Lang.ShowStoreHandling)
        {
            if ($('.showStoreHandling').hasClass('glyphicon-ok')) {
                $('.showStoreHandling').removeClass('glyphicon glyphicon-ok');
            } else {
                $('.showStoreHandling').toggleClass('glyphicon glyphicon-ok');
                $('.showDeficit').removeClass('glyphicon glyphicon-ok');
            }
            let more = '__PrOgrAmconD__ AND ISNULL(PurchaseType, 0) <> 5';
            if ($('.showStoreHandling').hasClass('glyphicon-ok')) {
                more = '__PrOgrAmconD__ AND ISNULL(PurchaseType, 0) = 5';
            }
            let _url = 'service.asmx/GetList?table=' +
                _Context.table +
                '&qd=' +
                (_Context.workflowInheritance ? 'purchase' : 'purchasenoinheritance') +
                "&more=" + more +
                appendTime();
            $("#flexi").flexOptions({ url: _url });
            $('#fRefresh').click();
            return;
        }
        if (com == Lang.ShowDeficit) {
            if ($('.showDeficit').hasClass('glyphicon-ok')) {
                $('.showDeficit').removeClass('glyphicon glyphicon-ok');
            } else {
                $('.showDeficit').toggleClass('glyphicon glyphicon-ok');
                $('.showStoreHandling').removeClass('glyphicon glyphicon-ok');
            }
            let more = '__PrOgrAmconD__ AND ISNULL(PurchaseType, 0) <> 5';
            if ($('.showDeficit').hasClass('glyphicon-ok')) {
                more = '__PrOgrAmconD__ AND ID IN (SELECT DISTINCT PurchaseID FROM IgnoredPurchaseItems)';
            }
            let _url = 'service.asmx/GetList?table=' +
                _Context.table +
                '&qd=' +
                (_Context.workflowInheritance ? 'purchase' : 'purchasenoinheritance') +
                "&more=" + more +
                appendTime();
            $("#flexi").flexOptions({ url: _url });
            $('#fRefresh').click();
            return;
        }
        if (com == Lang.GBRefuse) {
            createRefuse(grid);
        }
        if (com == Lang.PurchaseFromExcel) {
            window.open('PurchaseFromExcel.aspx', '_blank');
        }
        else if (com == Lang.GBReorder) {
            //doConfirm(func, msg, noFunc, showCancel)
            doConfirm(function () {
                if (runQuery("reordernoserial", "Purchase", "&TName=Purchase&DateFieldName=ReceiptDate&No=" + $('#OrderFromNo').val())) {
                    Growl.Notice(Lang.Success);
                    $("#flexi").flexReload();
                }
            }, '<div class="container full-width"><div class="row"><div class="form-group"><label for="OrderFromNo" class="left-aligned-label col-xs-12 col-sm-2">' + Lang.OrderFromNo + '</label>'
                + '<div class="col-xs-12 col-sm-8 form-col-without-padding"><input type="text" id="OrderFromNo" name="OrderFromNo" class="col-lg-6 form-control input-sm" /></div></div></div>'
                + '<div class="row" style="text-align: center;"><div class="form-group"><div class="col-lg-12 col-md-12 form-col-without-padding">' + Lang.ReorderWarning + '</div></div></div>'
                + '</div>'
                );
            return;
        }
        else if (com == Lang.PurchasePayDateMean)
        {
            var ids = '';
            for (var i = 0; i < _checkedRowIDs.length; i++) {
                ids += _checkedRowIDs[i] + ',';
            }
            
            if (ids.length > 0) {
                //_checkedRowIDs = [];
                $("#flexi").flexReload();
                ids = ids.substring(0, ids.length - 1);
                var more = '&ids=' + ids;
                var resault = getServerValue('calculatepurchasepaydatemean', 'Purchase', more);
                if (resault !== '-1') {
                    alert(Lang.PurchasePayDateMeanIs + resault);
                } else {
                    Growl.Notice(Lang.PurchaseNullPayDate, 4000);
                }
            } else {
                Growl.Notice(Lang.PleseSelectAPurchase, 4000);
            }
        }
        else {
            var isNew = com == Lang.GBNew;
            if (!isNew) {
                var btn = $(".fbutton span:contains(" + com + ")");
                if (btn.hasClass('new'))
                    isNew = true;
            }
            if (isNew) {
                var more = '&Type=' + WorkflowTypeEnum.Purchase;
                var count = getServerValue('checkworkflow', 'Workflow', more);
                if (count == 0 || count == null) {
                    displayError(Lang.WorkflowM1);
                    return;
                }
            }
            if (isNew && com != Lang.GBNew) {
                var desiredEntryTaskID = $(".fbutton span:contains(" + com + ")")
                    .attr('class')
                    .substring('new '.length);
                //alert(desiredEntryTaskID);
                purchaseshow(-1, null, null, desiredEntryTaskID);
            } else
                generalCommand(com, grid, purchaseshow);
        }
    }

    function run() {
            autoComplete('TasK', 'purchasephase', "#fTaskName", "#fTaskID");
            var btns = getTaskGridButtons(WorkflowTypeEnum.Purchase, doCommand, "sales", "purchase");
            btns[btns.length] = {
                name: Lang.GBRefuse,
                bclass: 'refuse',
                onpress: doCommand,
                onaccess: hasAccess('sales', 'refuse', "new") && hasGeneralAccess("new")
            };
            btns[btns.length] = { name: Lang.PurchasePayDateMean, bclass: 'PurchasePayDateMean', onpress: doCommand };
            btns[btns.length] = { name: '<input type="checkbox" Title="' + Lang.SelectAll + '" class="mastercheckmark" />', bclass: '' }
            btns[btns.length] = { name: Lang.GBReorder, bclass: 'order', onpress: doCommand, onaccess: hasAccess("sales", "purchase", "edit") }
            btns[btns.length] = { name: Lang.ShowStoreHandling, bclass: 'showStoreHandling', onpress: doCommand }
            btns[btns.length] = { name: Lang.ShowDeficit, bclass: 'showDeficit', onpress: doCommand }
            btns[btns.length] = { name: Lang.PurchaseFromExcel, bclass: 'purchaseFromExcel', onpress: doCommand }
            var _url = 'service.asmx/GetList?table=' +
                _Context.table +
                '&qd=' +
                (_Context.workflowInheritance ? 'purchase' : 'purchasenoinheritance') +
                "&more=__PrOgrAmconD__ AND ISNULL(PurchaseType, 0) <> 5" +
            appendTime();
            $("#flexi")
                .flexigrid
                (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                    [
                        { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                        { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.ReceiptNo, name: 'NOSerial', sortable: true, css_class:'width-70 align-center'},
                            { display: Lang.SellerNOSerial, name: 'SellerNOSerial', hide: false, sortable: true, css_class: 'width-100 align-center'},
                            { display: Lang.SellerFactorDate, name: 'SellerFactorDate', sortable: true, css_class: 'date-cell' },
                            { display: Lang.RegisterDate, name: 'ReceiptDate', process: capturePriceDate, sortable: true, css_class: 'date-cell' },
                        { display: Lang.Date, name: 'Date', sortable: true, hide: true, css_class: 'date-cell' },
                        { display: Lang.Store, name: 'StoreName', sortable: true, css_class: 'width-70 align-center' },
                        { display: Lang.Comments, name: 'Comments', sortable: true, hide: true },
                        { display: Lang.Inventory, name: 'StoreKeeperName', sortable: true, hide: true },
                        { display: Lang.Accountant, name: 'AccountantName', sortable: true, hide: true },
                        { display: Lang.Seller, name: 'SellerName', sortable: true },
                            { display: Lang.User, name: 'UserName', sortable: true, css_class: 'align-center width-70', hide: mediumDisply },
                            { display: Lang.TotalPrice, name: 'TotalPrice', hide: true, sortable: true, process: showMonetary, css_class: 'width-100 align-center', footer: 'sum' },
                            { display: Lang.FinalPrice, name: 'PurchaseFinalPrice', hide: totalPriceColmunHideshow, sortable: true, process: showMonetary, css_class: 'width-100 align-center', footer: 'sum' },
                        { display: Lang.TotalAmount, name: 'TotalAmount', sortable: true, css_class: 'width-80 align-center', footer: 'sum'},
                            { display: Lang.PreStatus, name: 'PreTaskName', sortable: true, css_class: 'task-cell', hide: mediumDisply },
                        { display: Lang.Status, name: 'TaskName', sortable: true, css_class: 'task-cell' },
                        { display: '', name: 'WorkflowColor', css_class: 'WorkflowColor', hide: true },
                        { display: '', name: 'TaskColor', css_class: 'TaskColor', hide: true },
                        { display: Lang.Status, name: 'VoucherID', hide: true, process: displayVoucherID },
                        { display: Lang.Status, name: 'DocItemID', hide: true, process: displayDocItemID },
                        { display: Lang.DocumentNumber, name: 'VoucherNo', sortable: true, process: displayVoucherNo, hide: _Context.isMobile, css_class: 'width-80 align-center' },
                        { display: Lang.NumPrints, name: 'NumPrints', sortable: true, hide: true },
                        { display: Lang.Status, name: 'PurchaseRequestID', hide: true, process: displayPurchaseRequestID },
                            { display: Lang.PurchaseRequestNo, name: 'PurchaseRequestNo', sortable: false, process: displayPurchaseRequestNo, hide: mediumDisply, css_class: 'width-60 align-center' },
                        { display: '', name: 'PayDate', hide: true },
                        { display: '', name: 'PayStatus', hide: true },
                        { display: Lang.Edit, name: 'Edit', sortable: false, process: function(celDiv, id) { editLink(celDiv, id, purchaseshow); }, hide: hideColumn("sales", "purchase", "edit"), css_class: 'action-cell' },
                        { display: Lang.CheckMark, name: 'CheckMark', sortable: false, process: function(celDiv, id) { checkMark(celDiv, id); }, css_class: 'action-cell'                         }
                    ],
                    buttons: btns,
                    searchitems: null,
                    sortname: "CONVERT(DATE, ReceiptDate) desc, NoSerial",
                    sortorder: "desc",
                    usepager: true,
                    rpOptions: [10, 15, 20, 50, 100, 200],
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,
                    height: gridHeight,
                    resizable: gridResizable,
                    singleSelect: false,
                    onDoubleClick: function(row, grid, options) {
                        var id = row.id.substring(3);
                        purchaseshow(id);
                    },
                    onSuccess: function(grid) {
                        postProcessGrid();
                        bindCheckBoxClick();
                        bindMasterCheckBox();
                        restoreCheckedRows(grid);
                        if (startupID != -1) {
                            purchaseshow(startupID);
                            startupID = -1;
                        }
                    }
                });
        }

        function displayVoucherID(celDiv, id) {
            $(celDiv).addClass('_vid');
        }

        function displayDocItemID(celDiv, id) {
            $(celDiv).addClass('_diid');
        }

        function displayPurchaseRequestID(celDiv, id) {
            $(celDiv).addClass('_prid');
        }

        function displayVoucherNo(celDiv, id) {
            $(celDiv).addClass('_vno');
        }

        function displayPurchaseRequestNo(celDiv, id) {
            $(celDiv).addClass('_prno');
        }

        function postProcessGrid() {
            setTimeout(function() {
                    showVoucherLinks();
                    loadColorTasks();
                },
                500);
        }

        function showVoucherLinks() {
            $('#flexi tr')
                .each(function() {
                    var _vid = $('._vid', this).html();
                    var _prid = $('._prid', this).html();
                    var _docitemid = $('._diid', this).html();
                    //alert(_id);
                    if (_vid && _vid != '') {
                        $('._vno', this)
                            .html("<a href='list.aspx?table=DocumentAccounting&id=" +
                                _vid +
                                "&itemid=" +
                                _docitemid +
                                "'>" +
                                $('._vno', this).html() +
                                "</a>");
                    }
                    if (_prid && _prid != '') {
                        $('._prno', this)
                            .html("<a href='list.aspx?table=PurchaseRequest&id=" +
                                _prid +
                                "'>" +
                                $('._prno', this).html() +
                                "</a>");
                    }
                });
        }

        function _displayWorkflowStatus(celDiv, id) {
            var type = toInt($(celDiv).html(), 0);
            displayWorkflowStatus(celDiv, type);
        }

        function bindCheckBoxClick() {
            $('.checkmark')
                .click(function() {
                    var elem = $(this);
                    var id = elem.parent().parent().parent().attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    if (elem.is(":checked")) {
                        saveCheckedRows(id);
                    } else {
                        saveDisCheckedRows(id);
                    }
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
            });
        }


        function showrefusecallback(v, m, f) {
            if (v != 'OK' && v != 'Cancel') {
                var ID = '&RelatedID=' + f.MasterID;
                var taskID = getServerValue('gettaskid', 'TaskImpl', ID);
                var user = _Context.userID;
                var more = '&ID=' + taskID + '&NextTaskID=' + v + '&UserID=' + user;
                runQuery('updatetaskimpl', 'TaskImpl', more);
                v = 'OK';
            }
            var qry = (_Context.id == -1) ? 'refuseinsert' : 'refuseupdate';
            return generalMasterscallback(v,
                m,
                f,
                'Refuse',
                qry,
                'RefuseItem',
                'refuseitemupdate',
                'refuseiteminsert',
                'refuseitemdelete',
                'StoreServiceID');
        }

        function createRefuse(grid) {
            var ids = '';
            $('.trSelected', grid)
                .each(function() {
                    id = $(this).attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    ids += id + ',';
                });
            if (ids == '')
                return;
            ids = ids.substr(0, ids.length - 1);
            var refuseID = getServerValue("purchase2refuse", 'Refuse', 'ids=' + ids);
            if (!refuseID)
                displayError(Lang.Purchase2RefuseError);
            else
                displayError(Lang.Purchase2RefuseSuccess +
                    "<br /><a href='list.aspx?table=Refuse&id=" +
                    refuseID +
                    "'>" +
                    Lang.Purchase2RefuseShow +
                    "</a>",
                    null,
                    Lang.Success);
        }

        function createPurchase(grid) {
            //alert(getGridRowContent(grid, 1));
            var _url = 'get.aspx?op=GetHtml&table=Refuse&qd=createrefuse&view=purchasetorefuse&ID=' +
                getGridRowContent(grid, 1) +
                appendTime();
            showPopup(_url, showrefusecallback);
        }

        // ------------------------------
        // startup code
        // ------------------------------
    checkAccess(['sales,purchaseinvoice', 'stores,purchase', 'stores,purchaseinvoice']);
    if (_options.viewController != interfaceEnum.DrugStore && _options.viewController != interfaceEnum.DrugStoreKu) //drugstore
        checkLevel(2);
        storeMode = !hasAccess("links", "mainmenu", "accounting") && !hasAccess("links", "mainmenu", "sales");
        storeMode = storeMode || $.urlParam('menu') == 'storea';
        if (storeMode) {
            document.title = Lang.Purchase;
            $("#bar")
                .prepend(breadcrumb({
                    pageInfo: { pageTitle: Lang.Purchase, parentTitle: Lang.Store, parentUrl: 'menu/store.aspx' }
                }));
            setClassStore();
        } else {
            document.title = Lang.PurchaseInvoice;
            $("#bar")
                .prepend(breadcrumb({
                    pageInfo: {
                        pageTitle: Lang.PurchaseInvoice,
                        parentTitle: Lang.SellAndBuy,
                        parentUrl: 'menu/sales.aspx'
                    }
                }));
            setClassSales();
        }
        if (storeMode) {
            totalPriceColmunHideshow = true;
        }
        dateSelect('.dateSelect');
        startupID = $.urlParam('id');
        if (!startupID)
            startupID = -1;
        $('#chprint').click(function() { choosePrintFields(_Context.table); });
        run();
    }