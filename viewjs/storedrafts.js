/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-10-30: file created
*/
function view_storedrafts() {
    var storeMode, totalPriceColmunHideshow = false; var mediumDisply = false;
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
            }
            let more = '__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) <> 7';
            if ($('.showStoreHandling').hasClass('glyphicon-ok')) {
                more = '__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) = 7';
            }
            let _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + (_Context.workflowInheritance ? 'storedraft' : 'storedraftnoinheritance') + "&more=" + more + appendTime()
            $("#flexi").flexOptions({ url: _url });
            $('#fRefresh').click();
            return;
        }
        //if (com == Lang.CreateDailyStoreDraft) {
        //    var ok = getServerValue('createdailystoredraft', 'StoreDraft');
        //    if (ok == 1) {
        //        Growl.Notice(Lang.Success, 3000);
        //        $("#flexi").flexReload();
        //    }else if (ok == -1) {
        //        Growl.Error(Lang.DailyStoreDraftMsg, 3000);
        //    } else {
        //        Growl.Error(Lang.Failed, 3000);
        //    }
        //    return;
        //}
        var isNew = com == Lang.GBNew;
        if (!isNew)
        {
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
            if (com.indexOf("جدید") >= 0)
                com = null;
            //alert(desiredEntryTaskID);
            storedraftshow(-1, null, null, desiredEntryTaskID, false, com);
        }
        //else if (com == Lang.TemporaryStoreDaraft) {
        //    var ok = getServerValue('checktempstoredraft', 'StoreDraft');
        //        if (ok >= 1) {
        //            Growl.Error(Lang.TemporaryStoreDaraftMsg, 3000);
        //            return;
        //        } else {
        //            storedraftshow(-1, null, null, null, true);
        //        }
        //}
        else {
            if (com == Lang.ColDel) {
                var res = 0;
                var ids = '', id = '';
                $('.trSelected', grid).each(function () {
                    id = $(this).attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    ids += id + ',';
                });
                ids = ids.substring(0, ids.length - 1);
               if( ids != ''){
                    if ($('.FormalStoredraft').hasClass('glyphicon-ok')) {
                        var res = toInt(getServerValue("deleteformalstoredraft", "StoreDraft", "&Ids=" + ids), 0)
                        if (res > 0) {
                            Growl.Notice(Lang.Success)
                            $('#fRefresh').click();
                        }
                        return;
                    }
                        var res = toInt(getServerValue("checkrootstoredraft", "StoreDraft", "&Ids=" + ids), 0);
                        if (res > 0) {
                            Growl.Error(Lang.RemoveStoreDraftWithRootStoreDraft, 5000);
                            return;
                    }
                }

            }
            if (com == Lang.StoredraftFromExcel) {
                window.open('StoredraftFromExcel.aspx', '_blank');
            }
            if (com == Lang.GBReorder) {
                //doConfirm(func, msg, noFunc, showCancel)
                doConfirm(function () {
                    if (runQuery("reordernoserial", "Storedraft", "&TName=StoreDraft&DateFieldName=FactorDate&No=" + $('#OrderFromNo').val())) {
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

            if (com == Lang.FormalStoreDraft) //
            {
                if ($('.FormalStoredraft').hasClass('glyphicon-ok')) {
                    $('.FormalStoredraft').removeClass('glyphicon glyphicon-ok');
                } else {
                    $('.FormalStoredraft').toggleClass('glyphicon glyphicon-ok');
                }
                $('.noserial').removeClass('hidden')
                $('.formalnoserial').addClass('hidden')
                $('#fFormalNOSerial').val('');
                var more = '__PrOgrAmconD__ ';
                var query = (_Context.workflowInheritance ? 'storedraft' : 'storedraftnoinheritance')
                if ($('.FormalStoredraft').hasClass('glyphicon-ok')) {
                    more = '__PrOgrAmconD__  AND FormalNOSerial IS NOT NULL';
                    query = 'formalstoredraft';
                    $('.noserial').addClass('hidden')
                    $('.formalnoserial').removeClass('hidden')
                    $('#fNOSerial').val('');
                }
                var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + query + '&more=' + more + appendTime();
                $("#flexi").flexOptions({ url: _url });
                $('#fRefresh').click();
                return;
            }
            var multiPrintRoot =
                "rootPath + Router.Generate('print-storedraft', { params: { ids: totalIds, title: 'SalesInvoice' }, query: { report: 'simple', print: 'false' } })";
            generalCommand(com, grid, storedraftshow, null, null, null, multiPrintRoot);
        }
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + (_Context.workflowInheritance ? 'storedraft' : 'storedraftnoinheritance') + "&more=__PrOgrAmconD__ AND ISNULL(StoreDraftType, 0) <> 7" + appendTime();
        autoComplete('TasK', 'storedraftphase', "#fTaskName", "#fTaskID");
        //alert(_url);
        $("#flexi").flexigrid
        (
        {
            url: _url,
            dataType: 'xml',
            colModel:
            [
                { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true, process: displayID },
                { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                { display: Lang.FactorNo, name: 'NOSerial', sortable: true, css_class: 'width-70 align-center' },
                { display: Lang.FactorDate, name: 'FactorDate', sortable: true, process: capturePriceDate, css_class: 'date-cell' },
                { display: Lang.Store, name: 'StoreName', sortable: true, css_class: 'width-60 align-center' },
                { display: Lang.Comments, name: 'Comments', sortable: true, hide: true, css_class:'cmnts' },
                { display: Lang.Inventory, name: 'StoreKeeperName', sortable: true, hide: true },
                { display: Lang.Accountant, name: 'AccountantName', sortable: true, hide: true },
                { display: Lang.Buyer, name: 'BuyerNameComment', sortable: true, css_class: 'width-150 align-center' },
                { display: Lang.Visitor, name: 'VisitorName', sortable: true, css_class: 'align-center width-120', hide: mediumDisply },
                { display: Lang.User, name: 'UserName', sortable: true, css_class: 'align-center width-70', hide: mediumDisply },
                { display: Lang.TotalS, name: 'TotalPrice', sortable: true, hide: true, process: showMonetary, css_class: 'width-80 align-center', footer: 'sum' },
                { display: Lang.FinalPrice, name: 'FinalPrice', sortable: true, process: showMonetary, css_class: 'width-80 align-center', footer: 'sum' },
                { display: Lang.TotalAmount, name: 'TotalAmount', sortable: true, css_class: 'width-60 align-center', footer: 'sum' },
                { display: Lang.FactorProfit, name: 'SumProfit', hide: true },
                { display: Lang.PreStatus, name: 'PreTaskName', sortable: true, css_class: 'task-cell', hide: mediumDisply },
                { display: Lang.Status, name: 'TaskName', sortable: true, css_class: 'task-cell' },
                { display: Lang.PayMethod, name: 'PayMethod', sortable: true, hide: true },
                { display: '', name: 'WorkflowColor', css_class: 'WorkflowColor', hide: true },
                { display: '', name: 'TaskColor', css_class: 'TaskColor', hide: true },
                { display: Lang.Status, name: 'VoucherID', hide: true, process: displayVoucherID },
                { display: Lang.Status, name: 'DocItemID', hide: true, process: displayDocItemID },
                { display: Lang.DocumentNumber, name: 'VoucherNo', sortable: false, process: displayVoucherNo, css_class: 'width-70 align-center' },
                { display: '', name: 'PayDate', hide: true },
                { display: '', name: 'PayStatus', hide: true },
                { display: Lang.NumPrints, name: 'NumPrints', sortable: true, css_calss: 'width-50 align-center', hide: mediumDisply },
                { display: '', name: 'ReturnID', hide: true, process: displayReturnID },
                { display: Lang.ColRefuse, name: 'ReturnNo', sortable: false, process: displayReturnNo, css_class: 'width-50 align-center' },
                { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, storedraftshow); }, hide: hideColumn("sales", "storedraft", "edit"), css_class: 'action-cell' }
             ],
                buttons: getBtns(),
                searchitems: null,
                sortname: "CONVERT(DATE, FactorDate) desc, NoSerial",
                sortorder: "desc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                showToggleBtn: true,
                width: gridWidth,

                height: gridHeight, resizable: gridResizable,
                singleSelect: false,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    storedraftshow(id);
                },
                onSuccess: function (grid) {
                    postProcessGrid();
                    if (startupID != -1) {
                        storedraftshow(startupID);
                        startupID = -1;
                    }
                }
            });
    }

    function getBtns() {
        var btns = [];
        btns = getTaskGridButtons(WorkflowTypeEnum.StoreDraft, doCommand, "sales", "storedraft");
        btns.push({ separator: true });
        if (hasAccess("sales", "storedraft", "formalstoredraft"))
        btns.push({ name: Lang.FormalStoreDraft, bclass: 'FormalStoredraft', onpress: doCommand })
        btns.push({ separator: true });
        btns.push({ name: Lang.GBReorder, bclass: 'order', onpress: doCommand, onaccess: hasAccess("sales", "storedraft", "edit") });
        btns.push({ name: Lang.ShowStoreHandling, bclass: 'showStoreHandling', onpress: doCommand });
        btns.push({ name: Lang.StoredraftFromExcel, bclass: 'storedraftFromExcel', onpress: doCommand });
       return btns;
    }
    function displayID(celDiv, id) {
        $(celDiv).addClass('_id');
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
    function displayReturnID(celDiv, id) {
        $(celDiv).addClass('_rid');
    }
    function displayReturnNo(celDiv, id) {
        $(celDiv).addClass('_rno');
    }
    function postProcessGrid() {
        setTimeout(function () {
            showVoucherLinks();
            showReturnLinks();
            colorTasks();
            colorComments();
        }, 500);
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
    function showReturnLinks() {
        setTimeout(function () {
            $('#flexi tr').each(function () {
                if ($(this).attr("id") !== "trFooter") {
                    var _id = $('._rid', this).html().trim();
                    var _storedraftid = $('._id', this).html();
                    //alert(_id);
                    if (_id && _id != '')
                        $('._rno', this).html("<a href='list.aspx?table=Returns&id=" + _id + "'>" + $('._rno', this).html() + "</a>");
                    else {
                        $('._rno', this).html('<a href="list.aspx?table=Returns&storedraftid=' + _storedraftid + '&fromstoredraft=1&menu=accountinga"><img src="img/sprites/return-16.png" /></a>');
                    }
                }
            });
        }, 500);
        //ValidVoucher
    }
    function colorComments() {
        $('#flexi tr .cmnts').each(function () {
            var cmnts = $('div', this).html();
            if (cmnts && cmnts.trim() != '')
                $(this).closest('tr').find('td').css('background-color', '#F0AD4E');
        });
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
    checkAccess(['sales,salesinvoice', 'stores,storedraft']);
    checkLevel(2);
    storeMode = !hasAccess("links", "mainmenu", "accounting") && !hasAccess("links", "mainmenu", "sales");
    storeMode = storeMode || $.urlParam('menu') == 'storea';
    if (storeMode) {
        document.title = Lang.StoreDraft;
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.StoreDraft, parentTitle: Lang.Store, parentUrl: 'menu/store.aspx' } }));
        setClassStore();
    }
    else {
        document.title = Lang.SalesInvoice;
        $("#bar").prepend(breadcrumb({pageInfo: {pageTitle: Lang.SalesInvoice, parentTitle: Lang.SellAndBuy, parentUrl: 'menu/sales.aspx'} }));
        setClassSales();
    }
    if (storeMode) {
        totalPriceColmunHideshow = true;
    } 
    dateSelect('.dateSelect');
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    run();
}