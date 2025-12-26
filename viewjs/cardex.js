/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-11-08: file created
*/
function view_cardex() {
    var mediumDisply = false;
    if ($(window).width() <= 1025) {
        mediumDisply = true;
    }
    // ------------------------------
    // startup code
    // ------------------------------
    //full width

    var buyPriceNoAccess = "";
    if (!hasGeneralAccess("seebuyprice", generalSettings)) {
        buyPriceNoAccess = true;
    }

    $("#jqi").css("width", "100%").css("margin-left", $("#jqi").outerWidth() / 2 * -1);

    var id = $("#SSDefID").val();
    var perStoreService = toInt($('#PerStoreService').val(), -1);
    var ssID = $("#SSID").val();
    if (!ssID)
        ssID = 0;
    var doNotShowDetailInCardex = toInt(getSettings('DoNotShowDetailInCardex'), 0);
    var order = "OtherDate DESC, ID";
    var qry = "cardexperdate";
    if (perStoreService === 1) {
        qry = "cardexstoreserviceperdate";
    }
    if (doNotShowDetailInCardex === 1) {
        order = "OtherDate";
        qry = "cardexperdategroupby"; 
        if (perStoreService === 1) {
            qry = "cardexstoreserviceperdategroupby";
        }
    }
    function doCommand(com, grid) {
        generalCommand(com, grid, show, null, null, null, null, true);
    }

    function show(id) {
        
    }

    var more = ''; //' IsDeleted = 0 ';
    var totalRemaindShow = false; //true;
    var totalRemaindWithOutDeletionShow = true;//false;
    var buyerNameCss = 'width-200 align-center';
    //if (_Context.userName != 'jp' || doNotShowDetailInCardex === 1) {
    //    buyerNameCss = '';
    //}
    var _url = $('#RELPATH').val() + 'service.asmx/GetList?table=Cardex&qd=' + qry + '&StoreServiceDefID=' + id + '&StoreServiceID=' + ssID + "&more=" + more + appendTime();
    $("#scondFlexi").flexigrid
               (
               {
                   url: _url,
                   dataType: 'xml',
                   colModel:
                   [
                        { display: 'ID', name: 'ID', hide: true },
                        { display: 'StoreTitle', name: 'StoreTitle', hide: true, },
                        { display: 'StoreServiceID', name: 'StoreServiceID', hide: true },
                        { display: Lang.Name, name: 'StoreServiceName', hide: true },
                        { display: 'OtherID', name: 'OtherID', hide: true },
                        { display: Lang.Date, name: 'OtherDate', css_class: 'width-80 align-center', sortable: true, process: capturePriceDate },
                        { display: Lang.Date, name: 'Date', hide: true,  css_class: 'date-cell', sortable: true },
                        { display: Lang.Input, name: 'Income', css_class: 'width-80 align-center', sortable: true, footer: 'sum' },
                        { display: Lang.Output, name: 'Outcome', css_class: 'width-80 align-center', sortable: true, footer: 'sum' },
                           { display: Lang.Price, name: 'Price', css_class: 'width-90 align-center', sortable: true, process: showMonetary, hide: buyPriceNoAccess },
                           { display: Lang.Remained, name: 'TotalRemaind', css_class: 'width-80 align-center', process: displayTotalReamin, sortable: true, hide: totalRemaindShow },
                           { display: Lang.Remained, name: 'TotalRemaindWithOutDeletion', hide: mediumDisply, css_class: 'width-80 align-center', sortable: true, hide: totalRemaindWithOutDeletionShow },
                           { display: Lang.PriceRemaining, name: 'TotalPriceRemaind', hide: mediumDisply, css_class: 'width-120 align-center', sortable: true, process: showMonetary },
                        { display: Lang.ExpirationDate, name: 'ExpireDate', css_class: 'date-cell', sortable: true },
                           { display: Lang.ExpirationDateGregorian, name: 'ExpireDateGregorian', hide: mediumDisply, css_class: 'date-cell', sortable: true },
                        { display: Lang.Type, name: 'Type', css_class: 'width-100 align-center', sortable: true, process: showCardexType },
                        { display: Lang.No, name: 'NOSerial', css_class: 'width-130 align-center', sortable: true, process: showNo },
                        { display: Lang.DocumentAccountingNum, name: 'VoucherNo', css_class: 'width-110 align-center', sortable: true, process: showVoucherNo },
                        { display: Lang.SavedNO, name: 'SavedNO', hide: true, process: showSavedNO },
                        { display: 'MainOtherDate', name: 'MainOtherDate', hide: true },
                        { display: 'OtherMasterID', name: 'OtherMasterID', hide: true, process: showId },
                           { display: Lang.SellerOrBuyerName, name: 'SellerOrBuyerName', hide: mediumDisply, sortable: true, css_class: buyerNameCss },
                           { display: Lang.Comments, name: 'Comments', sortable: false },
                           { display: Lang.Edit, name: 'Edit', sortable: false, hide: _Context.userName != 'jp' || doNotShowDetailInCardex === 1, process: function (celDiv, id) { editLink(celDiv, id, showCardexDetail); }, css_class: 'action-cell' },
                           { display: Lang.ColDel, name: 'Delete', sortable: false, hide: _Context.userName != 'jp' || doNotShowDetailInCardex === 1, process: function (celDiv, id) { delLink(celDiv, id, "Cardex", "#scondFlexi"); }, css_class: 'action-cell'},
                        { display: '', name: '', hide: true }
                   ],
                   buttons:
                    [
                     { name: Lang.Print, bclass: 'print', onpress: doCommand },
                     { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                    ],
                       searchitems: null,
                       rpOptions: [20, 50, 500, 1000, 1500, 3000], //allowed per-page values
                   sortname: order,
                   sortorder: "desc",
                   usepager: true,
                   useRp: true,
                   rp: gridRp,
                   showTableToggleBtn: gridToggle,
                   showToggleBtn: true,
                   width: gridWidth,

                   height: gridHeight, resizable: gridResizable,
                   singleSelect: false,
                   onSuccess: function (grid) {
                       createLink();
                   }
               }
               );
    function showCardexCallback(v, m, f) {
        var res = newShowcallback(v, m, f, 'cardexupdate', 'cardexinsert', 'Cardex', '#subDetailForm', showCardexDetail, null, null);
        setTimeout(function () { $("#scondFlexi").flexReload(); }, 100);
        return res;
    }
    function showCardexDetail(id, celDiv, successCallback) {
        var storeid = $.urlParam('id');
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=Cardex&view=cardexdetail&qd=cardexdetail&id=' + id + appendTime();
        var btns = {};
        btns[Lang.OK] = 'OK';
        btns[Lang.Close] = 'Cancel';
        showPopup(_url, showCardexCallback, btns, null, successCallback);
    }
    function showId(celDiv) {
        $(celDiv).addClass('_id');
    }


    function displayTotalReamin(celDiv, id) {
        $(celDiv).addClass('_tremain');
    }

    function showNo(celDiv) {
        $(celDiv).addClass('_no');
    }

    function showVoucherNo(celDiv) {
        $(celDiv).addClass('_vno');
    }
    function showSavedNO(celDiv) {
        $(celDiv).addClass('_SavedNO');
    }

    function createLink() {
        setTimeout(function () {
        $('#scondFlexi tr').each(function () {
            var _id = $('._id', this).html();
            var _no = $('._no', this).html();
            var _vNo = $('._vno', this).html();
            var tRemain = toInt($('._tremain', this).html(), 0);
            if (tRemain < 0)
                $(this).closest('tr').find('td').css('background-color', 'rgb(255 205 153)');
            if (!_vNo || _vNo.trim() == '') {
                $('._vno', this).html('');
            } else {
                $('._vno', this).html("<a target='_blank' href='list.aspx?table=DocumentAccounting&No=" + _vNo + "'>" + _vNo + "</a>");
            }
            if (!_no || _no.trim() == '') {
                $('._no', this).text($('._SavedNO', this).html());
            }
            else
                if (_id && _id != '' && _id.trim() != '') {
                    if ($('._pType', this).html())
                        $('._no', this).html("<a target='_blank' href='list.aspx?table=Purchase&id=" + _id + "'>" + $('._no', this).html() + "</a>");
                    else if ($('._sType', this).html()) {
                        if (_options.viewController == interfaceEnum.DrugStore || _options.viewController == interfaceEnum.DrugStoreKu)
                            $('._no', this).html("<a target='_blank' href='list.aspx?table=StoreDraft&View=drugstorestoredrafts&id=" + _id + "&menu=accountinga'>" + $('._no', this).html() + "</a>");
                        else
                            $('._no', this).html("<a target='_blank' href='list.aspx?table=StoreDraft&id=" + _id + "'>" + $('._no', this).html() + "</a>");
                    }
                    else if ($('._tType', this).html())
                        $('._no', this).html("<a target='_blank' href='list.aspx?table=Transfer&id=" + _id + "'>" + $('._no', this).html() + "</a>");
                    else if ($('._rnType', this).html()) {
                        if (_options.viewController == interfaceEnum.DrugStore || _options.viewController == interfaceEnum.DrugStoreKu)
                            $('._no', this).html("<a target='_blank' href='list.aspx?table=Returns&View=drugstorereturns&id=" + _id + "'>" + $('._no', this).html() + "</a>");
                        else
                            $('._no', this).html("<a target='_blank' href='list.aspx?table=Returns&id=" + _id + "'>" + $('._no', this).html() + "</a>");
                    }
                    else if ($('._reType', this).html())
                        $('._no', this).html("<a target='_blank' href='list.aspx?table=Refuse&id=" + _id + "'>" + $('._no', this).html() + "</a>");
                }

            if (!$('._oType', this).html())
                $('td:last', this).html("");
            });
        }, 500);
    }

    var serviceId = getServerValue('getserviceidbyservicedef', 'StoreServiceDef', '&StoreServiceDefID=' + $('#SSDefID').val());

    $('#StoreDraftServicePriceCorrection').click(function () {
        Growl.Notice(Lang.MultiChecksShopWating, 3000);
        setTimeout(function () {
        var ok = getServerValue('storedraftservicepricecorrection', 'StoreDraft', '&ServiceID=' + serviceId);
        if (toInt(ok, 0) > 0) {
            alert(Lang.Success);
        } else {
            alert(Lang.Error);
            }
        }, 20);
    });

    $('#ProductionPurchaseServicePriceCorrection').click(function () {
        Growl.Notice(Lang.MultiChecksShopWating, 3000);
        setTimeout(function () {
            var ok = getServerValue('productionpurchaseservicepricecorrection', 'StoreDraft', '&ServiceID=' + serviceId);
        if (toInt(ok, 0) > 0) {
            alert(Lang.Success);
        } else {
            alert(Lang.Error);
            }
        }, 20);
    });
    // createLink();
}