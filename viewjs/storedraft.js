/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-11: combined with salesinvoice
    92-10-30: file created
*/
var calculateRewardsInterval;
var lastSaleTypeName = '';
var lastSaleTypeId = -1;
function view_storedraft() {
    var showWorthBasedOnGreaterUnit = toInt(getSettings("WorthBasedOnGreaterUnit"), 0);
    var noAccessToDiscount = hasAccess("sales", "storedraft", "no_access_to_discount") && !_Context.isAdmin;
    var defaultUnit = toInt(getSettings("DefaultUnit"), 0);
    var formalStoreDraft = toInt($('#FormalStoreDraft').val(), -1);
    var formalStoredraftShow = 'hidden';
    if (formalStoreDraft == 1 && $('#FormalNOSerial').val() != '') {
        $('#FormalNOSerial').removeClass("hidden")
        $('#NOSerial').addClass("hidden")
        formalStoredraftShow = '';
    }
    $("#jqi").css("width", "100%").css("margin-left", $("#jqi").outerWidth() / 2 * -1);
    makeChosen();
    var storeMode = !hasAccess("links", "mainmenu", "accounting") && !hasAccess("links", "mainmenu", "sales");
    storeMode = storeMode || $.urlParam('menu') == 'storea';
    $("#tableItems").smartTable();
    $("#tablePartners").smartTable();
    var title = Lang.SalesInvoice;
    if (storeMode) {
        replacePrintButton({
            primary: {
                text: Lang.SimpleFormat,
                href: Router.Generate("print-wftstoredraft", { params: { id: _Context.id }, query: { print: "true" } })
                , type: 6, mode: 3, id: _Context.id
            },
            other: [
                {
                    text: Lang.SimpleFormat2,
                    href: Router.Generate("print-wftstoredraft", { params: { id: _Context.id }, query: { print: "true", report: 'simple2' } })
                    , type: 6, mode: 3, id: _Context.id
                }
            ]
        });
    } else {
        var pagetitle = 'SalesInvoice';
        if ($('#WorkflowStatus').attr('v') != 1) {
            title = Lang.PerSalesInvoice;
            pagetitle = 'PerSalesInvoice';
        };

        replacePrintButton({
            primary: {
                text: Lang.ForDistribute,
                href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { report: 'distribute', print: "true" } })
                , type: 6, mode: 3, id: _Context.id
            },
            other: [
                {
                    text: Lang.ShopFormat,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { print: "true", report: 'catering' } })
                    , type: 6, mode: 2, id: _Context.id
                },
                {
                    text: Lang.OfficialFormat,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { print: "true" } })
                    , type: 6, mode: 1, id: _Context.id
                },
                {
                    text: Lang.SimpleFormat + '_' + Lang.Horizontal,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { report: 'simple_h', print: "true" } })
                    , type: 6, mode: 0, id: _Context.id
                },
                {
                    text: Lang.SimpleFormat,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { report: 'simple', print: "true" } })
                    , type: 6, mode: 0, id: _Context.id
                },
                {
                    text: Lang.SimpleFormat2,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { report: 'simple2', print: "true" } })
                    , type: 6, mode: 0, id: _Context.id
                },
                {
                    text: Lang.SimpleFormat3,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { report: 'simple3', print: "true" } })
                    , type: 6, mode: 0, id: _Context.id
                },
                {
                    text: Lang.SimpleFormat4,
                    href: Router.Generate("print-formalstoredraft", { params: { ids: _Context.id, title: pagetitle, formalStoredraft: formalStoreDraft }, query: { report: 'simple4', print: "true" } })
                    , type: 6, mode: 0, id: _Context.id
                }
            ]
        });
    }

    var cnt = 0, cnt1 = 0, mID = -1, mTreePathWasEmpty = true, DiscountPercent = 0, buyerDiscountPercent = 0, offerDiscount = 0
        , payAllowDays = 0, offerCash = 0, offercheck1 = 0, offercheck2 = 0, offerbank = 0, offerOther = 0
        , modifySalesManCommission = false, checkBarcodeLength = 1;

    checkBarcodeLength = toInt(getSettings('CheckBarcodeLength'), 1);

    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumDiscount = 0, sumTax = 0, sumVat = 0, sumPursant = 0, sumbasePrice = 0;
        $('.total').each(function (index, value) {
            sumPrice += toFloat_New($(value).val(), 0);
        });
        $('.basepricetotal').each(function (index, value) {
            sumbasePrice += toFloat_New($(value).val(), 0);
        });
        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });
        $('.discount').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            var tempAwardDiscount = 0;
            if (toInt($('#s_' + id).val(), -1) === 1) {
                var am = 0;
                var u = 1;
                var p = 0;
                am = toFloat($('#a_' + id).val(), 0);
                u = toFloat($('#ucc_' + id).val(), 1);
                p = toFloat($('#p_' + id).val(), 0);
                tempAwardDiscount = (am * u) * p;
            }
            if ($(value).val().indexOf('%') >= 0) {
                var total = toFloat_New($('#t_' + id).val(), 0); // total
                sumDiscount += toFloat((toFloat($(value).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0) + toFloat_New(tempAwardDiscount, 0);
            }
            else
                sumDiscount += toFloat_New($(value).val(), 0) + toFloat_New(tempAwardDiscount, 0);
        });
        var discount = 0;
        $('.tax').each(function (index, value) {
            if ($(value).val().indexOf('%') >= 0) {
                var id = $(value).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var total = toFloat_New($('#t_' + id).val(), 0); // total
                if ($('#d_' + id).val().indexOf('%') >= 0) {
                    discount = toFloat_New((toFloat_New($('#d_' + id).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0); // discount
                } else {
                    discount = toFloat_New($('#d_' + id).val(), 0);
                }
                sumTax += toFloat_New((toFloat_New($(value).val().replace('%', ''), 0) * (total - discount) / 100).toFixed(_Context.decimalPoints), 0);
            }
            else
                sumTax += toFloat_New($(value).val(), 0);
        });
        $('.svat').each(function (index, value) {
            if ($(value).val().indexOf('%') >= 0) {
                var id = $(value).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var total = toFloat_New($('#t_' + id).val(), 0); // total
                if ($('#d_' + id).val().indexOf('%') >= 0) {
                    discount = toFloat_New((toFloat_New($('#d_' + id).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0); // discount
                } else {
                    discount = toFloat_New($('#d_' + id).val(), 0);
                }
                sumVat += toFloat_New((toFloat_New($(value).val().replace('%', ''), 0) * (total - discount) / 100).toFixed(_Context.decimalPoints), 0);
            }
            else
                sumVat += toFloat_New($(value).val(), 0);
        });
        $('.salesmancommission').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            var total = toFloat_New($('#t_' + id).val(), 0); // total
            sumPursant += toFloat_New(toFloat_New($(value).val(), 0) * total / 100, 0);
        });
        $('#TotalBasePrice').val(sumbasePrice.toFixed(_Context.decimalPoints));
        $('#TotalPrice').val(sumPrice.toFixed(_Context.decimalPoints));
        $('#TotalAmount').val(sumAmount);
        var factorTotalDiscount = $('#FactorTotalDiscount').val();
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = Math.round(toFloat_New(factorTotalDiscount.replace('%', ''), 0) * (toFloat_New($('#TotalPrice').val(), 0) - (sumDiscount + toFloat_New($('#OfferDiscount').val(), 0))) / 100); // factortotaldiscount
        }
        factorTotalDiscount = toFloat_New(factorTotalDiscount, 0);

        var factorTotalPursant = $('#FactorTotalPursant').val();
        if (factorTotalPursant.indexOf('%') >= 0) {
            factorTotalPursant = toFloat_New(toFloat_New(factorTotalPursant.replace('%', ''), 0) * toFloat_New($('#TotalPrice').val(), 0) / 100, 0); // factortotaldiscount
        }
        factorTotalPursant = toFloat_New(factorTotalPursant, 0);

        $('#TotalDiscount').val((sumDiscount + toFloat_New($('#OfferDiscount').val(), 0) + factorTotalDiscount).toFixed(_Context.decimalPoints));
        $('#TotalTax').val(sumTax.toFixed(_Context.decimalPoints));
        $('#VAT').val(sumVat.toFixed(_Context.decimalPoints));
        $('#Pursant').val((sumPursant + factorTotalPursant).toFixed(_Context.decimalPoints));
        updateFormTotal();
        updateSumProfit();
        updateSumDetail();
    }
    function updateFormTotal() {
        var vat = toFloat_New($('#VAT').val(), 0);
        var shipment = toFloat_New($('#ShipmentPrice').val(), 0);
        if ($('#SellerShipment').is(":checked")) {
            shipment = 0;
            $('.seller-shipment-controls').show();
        }
        else {
            $('.seller-shipment-controls').hide();
        }
        var total = toFloat_New($('#TotalPrice').val(), 0) - toFloat_New($('#TotalDiscount').val(), 0) + toFloat_New($('#TotalTax').val(), 0) + shipment + vat - toFloat_New($('#TotalInsuranceContribution').val(), 0);
        $('#Total').val(total.toFixed(_Context.decimalPoints));
        autoSumOnComplexPayMethod();
        calcofferPrice();
        updateSumProfit();
        commaInputsSet();
        checkCredit();
        checkVisitorCredit();
    }
    function updateSumProfit() {
        var table = $("#tableItems");
        var profit = 0;
        var discount = toFloat($('#TotalDiscount').val(), 0);
        var pursant = toFloat($('#Pursant').val(), 0);
        var shipmentPrice = toFloat($('#ShipmentPrice').val(), 0);
        $('tr .storeserviceid', table).each(function () {
            var id = $(this).attr('id');
            id = id.substring(4);
            var num = toFloat($('#a_' + id).val(), 0) * toFloat($('#ucc_' + id).val(), 1);
            profit += ((num * toFloat($('#p_' + id).val(), 0)) - (num * toFloat($('#bp_' + id).val(), 0)));
        });
        profit = profit - (discount + pursant);
        if ($('#SellerShipment').is(":checked")) {
            profit = profit - shipmentPrice;
        }
        $('#SumProfit').val(profit);
        commaInputsSet();
    }
    function checkCredit() {
        $('#creditmsg').html();
        var neuremain = 0;
        var buyerId = toInt($('#BuyerID').val(), -1);
        if (toInt($('#PayMethod').val(), -1) == 2)
            neuremain = toFloat(fromMonetary($('#Total').val(), $('#FactorDate').val()), 0);
        else if (toInt($('#PayMethod').val(), -1) == 3)
            neuremain = toFloat(fromMonetary($('#OwedPrice').val(), $('#FactorDate').val()), 0);
        var status = 0;
        if (toFloat(neuremain, 0) > 0 && buyerId > 0) {
            status = getPersonCredit(buyerId, neuremain);
        }
        if (status == -1) {
            $('#creditmsg').html(Lang.LowCredit);//checkCredit
            return false;
        }
        return true;
    }
    function checkVisitorCredit() {
        var neuremain = 0;
        if (toInt($('#PayMethod').val(), -1) == 2)
            neuremain = toFloat(fromMonetary($('#Total').val(), $('#FactorDate').val()), 0);
        else if (toInt($('#PayMethod').val(), -1) == 3)
            neuremain = toFloat(fromMonetary($('#OwedPrice').val(), $('#FactorDate').val()), 0);
        var status = getVisitorCredit($('#MasterID').val(), neuremain);
        if (status == -1)
            $('#visitorcreditmsg').html(Lang.VisitorLowCredit);//checkVisitorCredit
    }
    function updatePrice(was) {
        var id = $(was).attr('id');
        var price = 0;
        var basePrice = 0;
        var amount = 0;
        var unitCarrency = 1;

        if (id) {
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            price = toFloat_New($('#p_' + id).val(), 0);
            amount = toFloat($('#a_' + id).val(), 0);
            unitCarrency = toFloat($('#ucc_' + id).val(), 1);
            basePrice = toFloat_New($('#bp_' + id).val(), 0);
            $('#bpt_' + id).val((basePrice * amount * unitCarrency).toFixed(_Context.decimalPoints)); // buypricetotal
            $('#t_' + id).val((price * amount * unitCarrency).toFixed(_Context.decimalPoints)); // total
            if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 2 || defaultUnit == 3)) {
                $('#guaworth_' + id).val((toFloat_New($('#p_' + id).val(), 0) * toFloat_New($('#guc_' + id).val(), 0)).toFixed(_Context.decimalPoints));
            }
            if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 1 || defaultUnit == 3)) {
                $('#muaworth_' + id).val((toFloat_New($('#p_' + id).val(), 0) * toFloat_New($('#muc_' + id).val(), 0)).toFixed(_Context.decimalPoints));
            }
        }
        else {
            $('.total').each(function () {

                id = -1;
                var price = 0;
                var basePrice = 0;
                var amount = 0;
                var unitCarrency = 1;

                id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                if (id >= 0) {
                    price = toFloat_New($('#p_' + id).val(), 0);
                    amount = toFloat($('#a_' + id).val(), 0);
                    unitCarrency = toFloat($('#ucc_' + id).val(), 1);
                    basePrice = toFloat_New($('#bp_' + id).val(), 0);
                    $('#bpt_' + id).val((basePrice * amount * unitCarrency).toFixed(_Context.decimalPoints)); // buypricetotal
                    $('#t_' + id).val((price * amount * unitCarrency).toFixed(_Context.decimalPoints)); // total
                }

            });
        }
        updateTotal();
    }
    function checkAvail(was, dontcheckrelated) {
        var id = $(was).attr('id');
        if (id && id != undefined && id != null) {
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if ($('#isv_' + id).val() == 0 || $('#isv_' + id).val() == 'False') {
                // don't check availablity for IsVirtual service
                var amount = toFloat($('#a_' + id).val(), 0);
                var prevAmount = toFloat($('#prevamount_' + id).val(), 0)
                var unitCarrency = toFloat($('#ucc_' + id).val(), 1);
                if ($('#avial_' + id).val() != '') {
                    var avail = toFloat($('#avial_' + id).val(), 1);
                    if (((avail + (prevAmount * unitCarrency)) < (amount * unitCarrency)) && serviceRemainMsg == 1) {
                        if (avail < 0) {
                            avail = 0;
                        }
                        if (insertStoreDraftWithNegitiveServiceRemain != 1) {
                            $('#a_' + id).val(avail + (prevAmount * unitCarrency));
                            // $('#se_' + id).val('');
                            // $('#sid_' + id).val('');
                            $.ionSound.play("bell_ring");
                            //$('#a_' + id).blur();
                            updatePrice(was);
                            //setTimeout(function () {
                            //    $('#se_' + id).focus();
                            //},
                            //    20);
                            $('#a_' + id).attr('style', 'background-color:red');
                            //Growl.Error(Lang.NoEnoughSupply + '     ' + Lang.ServiceAllowedAmount + avail, 2000);
                            //alert(Lang.NoEnoughSupply + '     ' + Lang.ServiceAllowedAmount + avail);
                            return -1;
                        }
                        $('#a_' + id).attr('style', 'background-color:red');
                        //Growl.Error(Lang.NoEnoughSupply + '     ' + Lang.ServiceAllowedAmount + avail, 2000);
                        return 1;
                    }
                    $('#a_' + id).attr('style', 'background-color:white');
                    // check relatedservice
                    var hasRelatedService = toInt($('#hrs_' + id).val(), 0);
                    if (hasRelatedService == 1 && !dontcheckrelated) {

                            addRelatedService($('#sid_' + id).val(), amount, $('#hrs_' + id));
                    }
                }
            }
        }
        return 1;
        // colorRows();
    }

    function addRelatedService(storeServiceId, amount, hasRelatedElm) {
        $.ajax({
            url: "get.aspx?op=GetXml&qd=getrelateditemforstoredraft&StoreServiceID=" + storeServiceId + '&Amount=' + amount,
            type: 'GET',
            dataType: 'xml',
            async: false,
            success: function (xmlDoc) {
                var xNode = (xmlDoc.firstChild.nextSibling) ? xmlDoc.firstChild.nextSibling : xmlDoc.firstChild;
                items = xNode.childNodes[0];
                var node = null;
                var existStoreServiceId = -1;
                var comingStoreServiceId = -1;
                var existStoreServiceRowId = '';
                $(items).find("R").each(function () {
                    node = $(this);
                    existStoreServiceRowId = '';
                    existStoreServiceId = -1;
                    comingStoreServiceId = toInt(getNodeVal(node, 'StoreServiceID', 0), -1)
                    if (comingStoreServiceId > 0) {
                        $('.storeserviceid').each(function () {
                            existStoreServiceId = toInt($(this).val(), 0);
                            if (comingStoreServiceId == existStoreServiceId) {
                                existStoreServiceRowId = $(this).attr('id');
                                existStoreServiceRowId = existStoreServiceRowId.substring(existStoreServiceRowId.indexOf('_', 0) + 1);
                            }
                        });

                        if (existStoreServiceRowId != '') {
                            var currentamount = toFloat($('#lua_' + existStoreServiceRowId).val(), 0)
                            $('#lua_' + existStoreServiceRowId).val(currentamount + toFloat(getNodeVal(node, "DeliveredAmount"), 0))
                            $('#lua_' + existStoreServiceRowId).blur();
                        } else {
                            addRowEvent(node);
                        }
                    }
                });
            },
            error: ajaxError
        });
        hasRelatedElm.val(0);
       // addClick();
    }

    function checkgraterbuyprice(was) {
        var id = $(was).attr('id');
        if (id && id != undefined && id != null) {
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (toFloat($('#bp_' + id).val(), 0) > toFloat($('#p_' + id).val(), 0)) {
                if (servicePriceMsg == 1) {
                    $('#p_' + id).attr('style', 'background-color:red');
                    swal(Lang.buyPriceIsGreaterThanSalePrice, "", "error");
                    //Growl.Error(Lang.buyPriceIsGreaterThanSalePrice, 2000);
                    //alert(Lang.buyPriceIsGreaterThanSalePrice);
                } else if (servicePriceMsg == 2) {
                    // $('#se_' + id).focus();
                    $('#p_' + id).attr('style', 'background-color:red');
                    //Growl.Error(Lang.buyPriceIsGreaterThanSalePrice, 2000);
                    //alert(Lang.buyPriceIsGreaterThanSalePrice);
                    // $('#p_' + id).val(0);
                    $('#a_' + id).val(0);
                    $('#se_' + id).val('');
                    $('#sid_' + id).val('');
                    $.ionSound.play("bell_ring");
                    //$('#a_' + id).blur();
                    updatePrice(was);
                    setTimeout(function () {
                        $('#se_' + id).focus();
                    }, 20);
                    return -1;
                }
                //$('#p_' + id).attr('style', 'background-color:white');
                return 1;
            }
            $('#p_' + id).attr('style', 'background-color:white');
        }
        return 1;
    };
    function autoPostPack1(event, data, formatted) {
        $(event.target).next().val(data[0]);
    }

    function storeSelectPosback() {
        if ($(".remove")[0]) {
            Growl.Error(Lang.StoreChangeMsg, 30000)
        }
        //$('.remove').each(function () {
        //    var elm = $(this);
        //    removeRow(elm);
        //});

        setServiceAutoComplete();
        // Handle barcode reader
        $("#tableItems tr:last .storeservicename").blur(function () {
            // se_id, sid_id
            var me = $(this);
            var meID = me.attr('id'); // se_1
            var meSID = '#sid_' + meID.substring(meID.indexOf('_') + 1);

            var barcode = $(this).val();
            var stsID = $(meSID).val(); // StoreServiceID
            if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
                    barcode = barcode.substring(3, 16);
                }
                // it is a barcode
                barcode = fa2En(barcode);
                if (!checkServiceBarCode(me, meID, meSID, barcode))
                    if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                        $(me).val('');
                        setTimeout(function () { $(me).focus(); }, 10);
                    }
            }
        });
    }

    function accessAutoCompletes() {
        //autoComplete('Stores', 'storeauto', "#StoreName", "#StoreID", setServiceAutoComplete);
        autoCompleteNew({
            table: 'Stores', qd: 'storeauto', textInput: "#StoreName", hiddenInput: "#StoreID"
            , postback: storeSelectPosback, allowNull: true
        });
        if (mID == -1) {
            if (!hasValuePositive($("#StoreID").val()))
                setDefault('Stores', 'firststoreornull', "#StoreName", "#StoreID", null
                    , 'get.aspx?op=Auto&table=Stores&qd=firststoreornull&DesiredEntryTaskID=' + toInt($('#DesiredEntryTaskID').val(), 0) + appendTime());
        }
        else {
            if (!hasValuePositive($("#StoreID").val())) {
                $("#StoreID").val(0);
                $("#StoreName").val(Lang.Null);
            }
            //else
            //{
            // if (toInt($('#WorkflowStatus').attr('v'), 0) == 1){
            //$("#StoreName").unautocomplete();
            //$("#StoreName").attr('readonly', true);
            // }
            //}
        }
        if (!hasGeneralAccess("selectstore", generalSettings)) {
            $('#StoreName').attr('readonly', 'readonly');
        }
    }


    var guaReadonly = "", muaReadonly, unitsAmount;
    lastRowSalePrice = 0;
    function addRow(node) {
        guaReadonly = "";
        muaReadonly = "";
        unitsAmount = "0-0-0";
        var settingTax = "", settingVat = "", row = '<tr>';
        if (node == null) {
            settingTax = getSettingTax();
            settingVat = getSettingVat();
        } else {
            if (getNodeVal(node, "StoreServiceID") == '') {
                offerDiscount += toFloat(getNodeVal(node, "OfferDiscount", 0), 0);
                payAllowDays += toInt(getNodeVal(node, "PayAllowedDays", 0), 0);
                offerCash += toFloat(getNodeVal(node, "OfferCashPrice", 0), 0);
                offercheck1 += toFloat(getNodeVal(node, "OfferCheck1Price", 0), 0);
                offercheck2 += toFloat(getNodeVal(node, "OfferCheck2Price", 0), 0);
                offerbank += toFloat(getNodeVal(node, "OfferBankPrice", 0), 0);
                return
            }
            else if (getNodeVal(node, "StoreServiceID") != '' && getNodeVal(node, "Source") == 1) {
                row = '<tr class="orangbg">';
                //alert(getNodeVal(node, "Source"));
                // settingTax = 0;
                //settingVat = 0;
                //DiscountPercent = 0;
            }
            else if (getNodeVal(node, "Amount") < 0 && getNodeVal(node, "Source") != 1) {
                row = '<tr style="background-color:red" class="reward">';
            }
            if (getNodeVal(node, "UnitsAmount", 0) != '')
                unitsAmount = getNodeVal(node, "UnitsAmount", 0);
            if (toFloat(getNodeVal(node, "GreaterUnitContext", 0), 0) <= 1) {
                guaReadonly = 'readonly="readonly"';
            }

            if (toFloat(getNodeVal(node, "MiddleUnitContext", 0), 0) <= 1) {
                muaReadonly = 'readonly="readonly"';
            }

            var serviceTitle = getNodeVal(node, "StoreServiceName") + '  ----->  ' + Lang.Store + " : " + getNodeVal(node, "StoreName") + "     " + Lang.BuyPrice + " : " + numberWithCommas(toMonetary(getNodeVal(node, "BasePrice"))) + "    " + Lang.Supply + " : " + getNodeVal(node, "Amount")
            if (!hasGeneralAccess("seebuyprice", generalSettings)) {
                serviceTitle = getNodeVal(node, "StoreServiceName") + '  ----->  ' + Lang.Store + " : " + getNodeVal(node, "StoreName") + "    " + Lang.Supply + " : " + getNodeVal(node, "Amount")
            }
        }

        row += '<td class="align-center width-40 row-number" data-th="' + Lang.Row + '"><a id="l_' + cnt + '" class="link" href="#" title="' + Lang.Records + '">' + (cnt + 1) + '</a></td>'; // Row

        row += '<td class="align-center width-300 " data-th="' + Lang.CommodityName + '">' // CommodityName
            + '<div class="servicecodediv" id="scdiv_' + cnt + '">'
            + '<input type="hidden"  class="storedraftitemid" id="sdi_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<span  class="input-group-addon servicecode input-sm" id="sc_' + cnt + '">' + getNodeVal(node, "Code", "") + '</span>'
            + '<input type="text" id="se_' + cnt + '" '
            + 'title="' + serviceTitle + '" '
            + 'name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control input-sm minif' + cnt + '" />'
            + '<input type="hidden" id="sid_' + cnt + '"  name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceid" />'
            + '<input type="hidden" id="svid_' + cnt + '"  name="ServiceID" value="' + getNodeVal(node, "ServiceID") + '" class="serviceid" />'
            + '<input type="hidden" id="sbid_' + cnt + '"  name="ServiceBatchID" value="' + getNodeVal(node, "ServiceBatchID") + '" class="servicebatchid" />'
            + '<input type="hidden" id="varid_' + cnt + '" name="ServiceVariateID" value="' + getNodeVal(node, "ServiceVariateID", 0) + '" class="ServiceVariateID" />'
            + '<input type="hidden" id="avial_' + cnt + '" name="Avail" value="' + getNodeVal(node, "Available", 0) + '" class="Avail" />'
            + '<input type="hidden" id="prevamount_' + cnt + '" name="PreviousAmount" value="' + getNodeVal(node, "PreviousAmount", 0) + '" class="previousamount" />'
            + '<input type="hidden" id="hrs_' + cnt + '" name="HasRelatedService" class="hasrelatedservice" />'
            + '<span class="input-group-btn">'
            + '<input type="button" id="neuS_' + cnt + '" value="..."' + ((node !== null) ? 'disabled="disabled"' : '') + ' class="neuS btn btn-dark-grey input-sm" />'
            + '</span>'
            + '</div>'
            + '</td>';


        row += '<td data-th="' + Lang.Comments + '" class="commenttd width-100">'
            + '<input type="text" id="Comment_' + cnt + '" name="Comment" value="'
            + getNodeVal(node, "Comment") + '" class="comment form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center width-80 hidden" data-th="' + Lang.Units + '">' // Units
            + '<input type="hidden" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname form-control input-sm" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        row += '<td class="align-center width-80 saletypetd acc" data-th="' + Lang.SaleType + '">' // SaleType
            + '<input type="text" id="stn_' + cnt + '" name="SaleTypeName" value="' + getNodeVal(node, "SaleTypeName") + '" class="saletype form-control input-sm ac_input" />'
            + '<input type="hidden" id="stid_' + cnt + '" name="SaleTypeID" value="' + getNodeVal(node, "SaleTypeID") + '" class="saletypeid" />'
            + '<input type="hidden" id="stt_' + cnt + '" name="SaleTypeType" value="' + getNodeVal(node, "SaleTypeType") + '" class="saletypetype" />'
            + '<input type="hidden" id="isD_' + cnt + '" name="IsDefault" value="' + (getNodeVal(node, "IsDefault") == "True" ? 1 : 0) + '" class="isdefault" />'
            + '</td>';
        if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 2 || defaultUnit == 3))
            row += '<td class="align-center width-60  otherunits" data-th="' + Lang.Catrton + '">' // Carton
                + '<input ' + guaReadonly + ' type="text" id="gua_' + cnt + '" name="GreaterUnitAmount" autocomplete="off" value="' + unitsAmount.substring(0, unitsAmount.indexOf('-')) + '" title="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="validate[custom[number]] greaterunitamount form-control input-sm align-center" />'
                + '<div class="d-flex flex-row">' + Lang.Worth + '<input ' + guaReadonly + ' type="text" id="guaworth_' + cnt + '" name="GreaterUnitAmountWorth" autocomplete="off" value="' + getNodeVal(node, "GreaterUnitContext", 0) * getNodeVal(node, "Price", 0) + '" title="' + (getNodeVal(node, "GreaterUnitContext", 0) * getNodeVal(node, "Price", 0)) + '" class="validate[custom[integer]] monetary greaterunitamountworth form-control input-sm align-center greaterUnitAmountWorthMargin" />'
                + '</div></td>';
        else
            row += '<td class="align-center width-60  otherunits" data-th="' + Lang.Catrton + '">' // Carton
                + '<input ' + guaReadonly + ' type="text" id="gua_' + cnt + '" name="GreaterUnitAmount" autocomplete="off" value="' + unitsAmount.substring(0, unitsAmount.indexOf('-')) + '" title="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="validate[custom[number]] greaterunitamount form-control input-sm align-center" />'
                + '</td>';

        if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 1 || defaultUnit == 3))
            row += '<td class="align-center width-90 otherunits" data-th="' + Lang.Pack + '">' // Pack
                + '<input ' + muaReadonly + ' type="text" id="mua_' + cnt + '" name="MiddleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.indexOf('-') + 1, unitsAmount.lastIndexOf('-')) + '" title="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="validate[custom[number]] middleunitamount form-control input-sm align-center" />'
                + '<div class="d-flex flex-row">' + Lang.Worth + '<input ' + muaReadonly + ' type="text" id="muaworth_' + cnt + '" name="MiddleUnitAmountWorth" autocomplete="off" value="' + getNodeVal(node, "MiddleUnitContext", 0) * getNodeVal(node, "Price", 0) + '" title="' + (getNodeVal(node, "MiddleUnitContext", 0) * getNodeVal(node, "Price", 0)) + '" class="validate[custom[integer]] monetary middleunitamountworth form-control input-sm align-center greaterUnitAmountWorthMargin" />'
                + '</div></td>';
        else
            row += '<td class="align-center width-90 otherunits" data-th="' + Lang.Pack + '">' // Pack
                + '<input ' + muaReadonly + ' type="text" id="mua_' + cnt + '" name="MiddleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.indexOf('-') + 1, unitsAmount.lastIndexOf('-')) + '" title="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="validate[custom[number]] middleunitamount form-control input-sm align-center" />'
                + '</td>';

        row += '<td class="align-center width-90" data-th="' + Lang.Portion + '">' // Portion
            + '<input type="text" id="lua_' + cnt + '" name="LittleUnitAmount" autocomplete="off" value="' + toFloat(unitsAmount.substring(unitsAmount.lastIndexOf('-') + 1, unitsAmount.length), 0) / (toFloat(getNodeVal(node, "ManualUnitCurrencyConverter", 0), 1) == 0 ? 1 : toFloat(getNodeVal(node, "ManualUnitCurrencyConverter", 0), 1)) + '" class="validate[custom[number]] littleunitamount form-control input-sm align-center  min-width-70" />'
            + '</td>';

        row += '<td class="align-center width-70 hidden" data-th="' + Lang.Content + '">' // Context
            + '<input type="text" readonly="readonly" id="guc_' + cnt + '" name="GreaterUnitContext" value="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="greaterunitcontext form-control input-sm align-center" />'
            + '<input type="text" readonly="readonly" id="muc_' + cnt + '" name="MiddleUnitContext" value="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="middleunitcontext form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-90 hidden manualunitcurrencyconvertertd" data-th="' + Lang.ExchangeRate + '">' // ManualUnitCurrencyConverter
            + '<input type="text" id="mucc_' + cnt + '" name="ManualUnitCurrencyConverter" autocomplete="off" value="' + getNodeVal(node, "ManualUnitCurrencyConverter", 1) + '" class="validate[custom[number]] manualunitcurrencyconverter form-control input-sm align-center  min-width-70" />'
            + '</td>';


        row += '<td class="align-center width-100" data-th="' + Lang.NumOrValue + '">' // NumOrValue
            // + '<div class="input-group input-group-sm">'
            + '<input type="text" readonly="readonly" id="a_' + cnt + '" name="DeliveredAmount" value="' + getNodeVal(node, "DeliveredAmount", 0) + '" class="amount validate[custom[number],minif[0.0001]] form-control input-sm align-center" />'
            // + '<span class="input-group-addon no-left-border no-right-border">x</span>'
            + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="' + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control align-center hidden" />'
            + '<input type="hidden" id="isv_' + cnt + '" name="IsVirtual" value="' + getNodeVal(node, "IsVirtual", 0) + '" class="isvirtual" />'
            // + '</div>'
            + '</td>';

        row += '<td class="acc width-120" data-th="' + Lang.UnitWorth + '">' // Price
            + '<input type="text" id="p_' + cnt + '" name="Price" value="' + getNodeVal(node, "Price", 0) + '" class="price monetary validate[custom[integer]] form-control align-center input-sm" />'
            + '<input type="hidden" id="ar_' + cnt + '" name="Items" value="" class="narrow items" />'
            + '<input type="hidden" name="BasePrice" id="bp_' + cnt + '" value="' + getNodeVal(node, "BasePrice") + '" class="baseprice monetary comma" />'
            + '<input type="hidden" name="ConsumerPrice" id="cp_' + cnt + '" value="' + getNodeVal(node, "ConsumerPrice") + '" class="consumerprice monetary comma" />'
            + '<input type="hidden" name="Profit" id="prf_' + cnt + '" value="' + getNodeVal(node, "Profit") + '" class="monetary comma" />'
            + '<input type="hidden" name="PatientContribution" value="' + getNodeVal(node, "PatientContribution") + '" class="monetary comma" />'
            + '<input type="hidden" name="InsuranceContribution" value="' + getNodeVal(node, "InsuranceContribution") + '" class="monetary comma" />'
            + '</td>';
        var readonly = 'readonly="readonly"';
        if (modifySalesManCommission) {
            readonly = "";
        }
        row += '<td class="acc width-80" data-th="' + Lang.SalesManCommission + '">' // SalesManComission
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="smc_' + cnt + '" name="SalesManCommission" value="' + toFloat(getNodeVal(node, "SalesManCommission", 0), 0).toFixed(_Context.decimalPoints).replace('.0000', '').replace('.000', '').replace('.00', '').replace('.0', '') + '" class="salesmancommission validate[custom[number]] form-control align-center"' + readonly + ' />'
            + '<span class="input-group-addon">%</span>'
            + '</span>'
            + '</td>';

        row += '<td class="acc width-120" data-th="' + Lang.TotalPrice + '">' // TotalPrice
            + '<input type="text" id="t_' + cnt + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "DeliveredAmount", 0)).toFixed(_Context.decimalPoints) * getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
            + '<input type="text" id="bpt_' + cnt + '" name="BasePriceTotal" value="' + (getNodeVal(node, "BasePrice", 0) * getNodeVal(node, "DeliveredAmount", 0)).toFixed(_Context.decimalPoints) * getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="basepricetotal monetary validate[custom[integer]] form-control hidden input-sm align-center"/>'
            + '</td>';

        row += '<td class="acc width-90" data-th="' + Lang.Discount + '">' // Discount
            + '<input type="text" id="d_' + cnt + '" name="Discount" value="' + getNodeVal(node, "Discount", DiscountPercent) + '"' + (noAccessToDiscount ? ' readonly="readonly" ' : '') + ' class="discount percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="acc width-90" data-th="' + Lang.Tax + '">' // Tax
            + '<input type="text" id="tax_' + cnt + '" name="Tax" value="' + getNodeVal(node, "Tax", settingTax) + '" class="tax percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="acc width-90 hidden" data-th="' + Lang.VAT + '">' // VAT
            + '<input type="text" id="sv_' + cnt + '" name="SingleVAT" value="' + getNodeVal(node, "SingleVAT", settingVat) + '" class="svat monetary percent validate[custom[integer]] form-control input-sm align-center" />'
            + '<input type="hidden" class="source" id="s_' + cnt + '" name="Source" value="' + getNodeVal(node, "Source", 0) + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.label + '" class="acc labeltd width-100">'
            + '<input type="text" id="label_' + cnt + '" name="Label" value="'
            + getNodeVal(node, "Label") + '" class=" acc labell form-control input-sm" />'
            + '<input type="hidden" name="LabelID" value="' + getNodeVal(node, "LabelID") + '" class="labelid" />';

        row += '<td class="align-center width-100 action-remove">'
            + '<div class="row margin-0">'
            + '<div class="col-xs-3 padding-0"><input type="checkbox" class="tempaward" title="' + Lang.Award + '" id="ta_' + cnt + '" v="' + getNodeVal(node, "Source", 0) + '" /></div>'
            + '<div class="col-xs-3 padding-0 ' + formalStoredraftShow + '"><input type="checkbox" class="noprint" title="' + Lang.DeleteOnPrinting + '" id="np_' + cnt + '" v="' + getNodeVal(node, "NoPrint", 0) + '" /></div>'
            + '<input type="hidden" id="npe_' + cnt + '" name="NoPrint" value="' + getNodeVal(node, "NoPrint", 0) + '" />'
            + '<div class="col-xs-6"><a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a></div></div>'
            + '</td>';
        row += '</tr>';
        cnt++;
        return row;
    }
    function addPartner(node) {
        var row = '<tr>';
        row += '<td class="align-center row-number" data-th="' + Lang.Row + '">' + (cnt1 + 1) + '</td>';

        row += '<td data-th="' + Lang.PartnerName + '">'
            + '<input type="hidden" id=cti_' + cnt1 + ' name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="pn_' + cnt1 + '" name="PartnerName" value="' + getNodeVal(node, "PartnerName") + '" class="partnername form-control input-sm" />'
            + '<input type="hidden"  name="PartnerID" value="' + getNodeVal(node, "PartnerID") + '" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removepartner" id="rp_' + cnt1 + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt1++;
        return row;
    }

    function PayMethodChange(foreChangeDefault) {
        $('#CheckName').removeClass('validate[required]');
        var method = toInt($('#PayMethod').val(), SalesInvoicePayMethodEnum.Cash);
        if (method != SalesInvoicePayMethodEnum.Check && method != SalesInvoicePayMethodEnum.Check2 && method != SalesInvoicePayMethodEnum.Complex) {
            $('.newCheck').hide();
        }
        else {
            $('.newCheck').show();
        }
        if (method != SalesInvoicePayMethodEnum.Other && method != SalesInvoicePayMethodEnum.Complex) {
            $('.paydate').hide();
        }
        else {
            $('.paydate').show();
        }

        $('.sendToCardDiv').hide();
        if (method == SalesInvoicePayMethodEnum.Bank || method == SalesInvoicePayMethodEnum.Complex) {
            $('.sendToCardDiv').show();
        }//
        if (method == SalesInvoicePayMethodEnum.Complex) {
            $('#CheckPrice').blur(function () {
                if (toFloat($(this).val()) > 0) {
                    $('#CheckName').addClass('validate[required]');
                } else {
                    $('#CheckName').removeClass('validate[required]');
                }
            });
            //$('.newCheck').insertAfter('#CheckSel');
            $('.nocomplex').hide();
            $('.complex').show();
        }
        else {
            $('.nocomplex').show();
            $('.complex').hide();
            $('#OwedPrice').val(0);
            $('#CashPrice').val(0);
            $('#BankPrice').val(0);
            $('#CheckPrice').val(0);
        }

        if (!$('#OweTreePath').val() || foreChangeDefault) {
            // var method = $('#PayMethod').val();
            if (method == SalesInvoicePayMethodEnum.Cash)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'FundTreePath');
            else if (method == SalesInvoicePayMethodEnum.Check || method == SalesInvoicePayMethodEnum.Check2) {
                $('#CheckName').removeClass('validate[required]');
                $('#CheckName').addClass('validate[required]');
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'CheckTreePath');
            }
            else if (method == SalesInvoicePayMethodEnum.Other)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'OweTreePath');
            else if (method == SalesInvoicePayMethodEnum.Bank) {
                $('#OweTopicCode, #OweTopicTitle, #OweTreePath').val('');
                $('#OweTopicTitle').unautocomplete();
                $('#OweTopicCode').unautocomplete();

                var selectedPcPosId = $('#SelectedPosID').val();
                if (toInt(selectedPcPosId, 0) > 0) {
                    var _autourl = 'get.aspx?op=Auto&table=PcPos&qd=getpcpostreepath&PcPosID=' + selectedPcPosId + appendTime();
                    var row = getServerValues(_autourl);
                    if (row) {
                        $('#OweTopicCode').val(row[2]);
                        $('#OweTopicTitle').val(row[1]);
                        $('#OweTreePath').val(row[0]);
                    }
                }
                if ($('#OweTopicTitle').val() == '')
                    setDefaultByTitleTree('TreePath', 'laststoredraftduebyuser', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath'
                        , null, '&UserID=' + $('#UserID').val() + '&PayMethod=' + SalesInvoicePayMethodEnum.Bank);
                autoComplete('Trees', 'accesstreesbanksauto', '#OweTopicTitle', '#OweTreePath', function (event, data, formatted) {
                    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                    var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                    if (hasChild || canHaveSubTree) {
                        if (hasChild)
                            alert(Lang.HasChild);
                        else
                            alert(Lang.HasSubTreeBut);
                    }
                }, formatTreePath3, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=accesstreesbanksauto' + appendTime());
                if (!$('#OweTreePath').val()) {
                    setDefaultByTitleTree('TreePath',
                        'defaulttreesbanksauto',
                        '#OweTopicCode',
                        '#OweTopicTitle',
                        '#OweTreePath',
                        'OweTreePath');
                }
            }
        }

        if (method == SalesInvoicePayMethodEnum.Complex) {
            if (!$('#CashTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CashTopicCode', '#CashTopicTitle', '#CashTreePath', 'FundTreePath');
            if (!$('#CheckTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', 'CheckTreePath');
            if (!$('#OwedTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OwedTopicCode', '#OwedTopicTitle', '#OwedTreePath', 'OweTreePath');
            if (!$('#BankTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'defaulttreesbanksauto', '#BankTopicCode', '#BankTopicTitle', '#BankTreePath', 'BankTreePath');
            $('#CashPrice, #BankPrice, #CheckPrice, #OwedPrice').blur(function () {
                autoSumOnComplexPayMethod($(this));
            });
            autoSumOnComplexPayMethod();
        }
        if (!$('#DueTreePath').val() || foreChangeDefault) {
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'SaleTreePath');
        }
        updateSumDetail();
    }

    function autoSumOnComplexPayMethod(target) {
        if (toInt($('#PayMethod').val(), -1) == 3) {
            var fPrice = toFloat($('#Total').val(), 0);
            var cPrice = toFloat($('#CashPrice').val(), 0);
            var bPrice = toFloat($('#BankPrice').val(), 0);
            var chPrice = toFloat($('#CheckPrice').val(), 0);
            var oPrice = fPrice - (cPrice + bPrice + chPrice);
            if (oPrice >= 0) {
                $('#OwedPrice').val(numberWithCommas(oPrice));
            } else {
                if (target) {
                    Growl.Notice(Lang.autoSumOnComplexPayMethodMsg, 4000);
                    target.val(0);
                }
            }
        }
    }

    function checkAuto() {
        var more = '';
        var buyerID = $('#BuyerID').val();
        if (hasValuePositive(buyerID))
            more = "PersonnelID=" + buyerID;
        $('#CheckName').unautocomplete();
        autoCompleteFree('Checks', 'checksauto', '#CheckName', '#CheckID', null, null, null, more);
    }

    function setRequireds() {
        if (toFloat($('#CashPrice').val(), 0) > 0)
            addRequired('#CashTreePathName');
        else
            removeRequired('#CashTreePathName');
        if (toFloat($('#CheckPrice').val(), 0) > 0)
            addRequired('#CheckTreePathName');
        else
            removeRequired('#CheckTreePathName');
        if (toFloat($('#OwedPrice').val(), 0) > 0)
            addRequired('#OwedTreePathName');
        else
            removeRequired('#OwedTreePathName');
    }

    function bindSaleTypeInternal(rowiId, saleTypeId, storeServiceId) {
        var selectedPrice = getServerValue('getselectedprice', 'SaleTypeItem', '&SaleTypeID=' + saleTypeId + '&StoreServiceID=' + storeServiceId + '&FactorDate=' + $('#FactorDate').val());
        if (toInt(selectedPrice, 0) == 0 || !selectedPrice) {
            var buyerId = toInt($('#BuyerID').val(), -1);
            var more = '&StoreServiceID=' + storeServiceId + '&BuyerID=' + buyerId;
            selectedPrice = getServerValue('getdefaultprice', 'ServicePrice', more);
        }
        if (saleType == 1 || saleType == 2) {
            if (selectedPrice != '0.00' && selectedPrice) {
                $('#p_' + rowiId).val(numberWithCommas((toFloat(toMonetary(selectedPrice), 0.0)).toFixed(_Context.decimalPoints))); // price
            }
        }
    }

    function bindSaleType() {
        $('.saletype').unautocomplete();
        var autourl = '';
        if (saleType == 2) {
            autourl = 'get.aspx?op=Auto&table=SaleType&qd=saletypebasebuyerauto&BuyerID=' + $('#BuyerID').val() + appendTime();
        }
        autoCompleteNoBlur('SaleType', 'saletypeauto', "#tableItems .saletype", "#justfurfun"
            , function (event, data, formatted) {
                var id = $(event.target).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // stn_1 ==> 1
                $(event.target).next().val(data[0]); // ID
                lastSaleTypeName = data[1];
                lastSaleTypeId = data[0];
                $(event.target).next().next().val(data[3]); // saletypetype
                $(event.target).next().next().next().val(data[2]); // saletypetype

                bindSaleTypeInternal(id, data[0], $('#sid_' + id).val());

                // if (data[4] && data[4] > 0) {
                calcRowDiscountPercent(id);
                //}
                updatePrice('#p_' + id);
                //checkAvail('#p_' + id);
            }
            , null, null, null, autourl);
        $('.saletype').blur(function () {
            var elm = $(this);
            if (elm.val() == "" || toInt(getServerValue('checksaletypename', 'SaleType', '&Name=' + elm.val()), 0) == 0) {
                setDefault('SaleType', 'defaultsaletype', '#' + elm.attr('id'), '#' + elm.next().attr('id'));
                elm.next().next().val(3); // salttypetype
                elm.next().next().next().val(1); // isdefault
                //updatePrice(elm.attr('id'));
            }
        });
    }

    $('#NewPerson').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
                if (!_Context.success)
                    return false;
                $('#BuyerName').val(f.Name + ' ' + f.Surname);
                $('#BuyerID').val(_Context.resultID);
            }
            _Context.id = oldID;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=Personnel&qd=paycheck&id=-1&view=person' + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

    $('#FactorProfit').click(function () {
        $('#SumProfit').show();
    });

    function storedraftTypeChange(notChangeDefault) {
        updatePrice();
        var storeDraftType = toInt($('#StoreDraftType').val(), 0);
        if (storeDraftType == 0 || storeDraftType == 3 || storeDraftType == 4) {
            $('.notforinternal').show();
            $('.notguildtrust').show();
            $('.IsInternal').hide();
            if (notChangeDefault) {
                PayMethodChange(false);
            }
            else {
                PayMethodChange(true);
            }
        }
        else if (storeDraftType == 1 || storeDraftType == 6) {
            $('.IsInternal').show();
            $('.notguildtrust').show();
            $('.notforinternal').hide();
            $('#BuyerBalanceDiv').hide();
            if (notChangeDefault) {
                PayMethodChange(false);
            }
            else {
                PayMethodChange(true);
            }
        }
        else if (storeDraftType == 2 || storeDraftType == 5) {
            $('.IsInternal').hide();
            $('.notforinternal').show();
            $('.notguildtrust').hide();
        }
        if (storeMode) {
            $('.acc').hide();
        }
    }

    function labelCheckBox() {
        $('#LabelCheckBox').click(function () {
            if ($(this).is(":checked")) {
                $('.labeltd').show();
            } else {
                $('.labeltd').hide();
            }
        });

        if ($('#LabelCheckBox').is(":checked")) {
            $('.labeltd').show();
        } else {
            $('.labeltd').hide();
        }
    }

    function saleTypeShow() {
        if (saleType == 0) {
            $('.saletypetd').hide();
        } else {
            $('.saletypetd').show();
        }
    }

    function calcRowDiscountPercent(rowId) {
        var percent = 0;
        //$('#d_' + rowId).val(0);
        // calculate saletype discountpercent
        var saleType = toInt($('#stid_' + rowId).val(), -1);
        var storeServiceID = toInt($('#sid_' + rowId).val(), -1);
        var buyerID = toInt($('#BuyerID').val(), -1);
        if (saleType > 0) {
            var saletypeDiscountPercent = getServerValue('getsaletypeDiscountPercent', 'SaleType', 'SaleTypeID=' + saleType + '&StoreServiceID=' + storeServiceID + '&BuyerID=' + buyerID);
            saletypeDiscountPercent = toFloat(saletypeDiscountPercent, 0);
            if (saletypeDiscountPercent > 0) {
                percent += saletypeDiscountPercent;
            }
        }


        // calculate buyer discountpercent
        if (buyerDiscountPercent > 0) {
            percent += buyerDiscountPercent;
        }

        // calculate service discountpercent
        var storeserviceId = $('#sid_' + rowId).val();
        if (storeserviceId > 0) {
            var serviceDiscountPercent = getServerValue('getserviceDiscountPercent', 'SaleType', 'StoreServiceID=' + storeserviceId);
            serviceDiscountPercent = toFloat(serviceDiscountPercent, 0);
            if (serviceDiscountPercent < 0) {
                percent += (-1 * serviceDiscountPercent);
            } else {
                if (percent <= 0 && serviceDiscountPercent > 0) {
                    $('#d_' + rowId).val(serviceDiscountPercent.toFixed(2).replace('.00', ''));
                }
            }
        }
        if (percent > 0)
            $('#d_' + rowId).val(percent.toFixed(2).replace('.00', '') + '%');
    }

    function calcofferPrice() {
        if (saleType == 1 || saleType == 2) {
            var oldSaleTypeType = -1;
            var diferent = false;
            var offerCash = 0, offerbank = 0, offercheck1 = 0, offercheck2 = 0, offerOther = 0, sumRowDiscount = 0;
            $('.saletypetype').each(function (index, value) {
                var saleTypeType = toInt($(this).val(), -1);
                //if (saleTypeType <= 0) {
                //    return true;
                //}
                var rowid = $(value).attr('id');
                rowid = rowid.substring(rowid.indexOf('_', 0) + 1); // d_1  -->  1
                var discount = 0;
                var tax = 0;
                var vat = 0;

                var total = toFloat($('#t_' + rowid).val(), 0); // total

                if ($('#d_' + rowid).val().indexOf('%') >= 0) {
                    discount = toFloat($('#d_' + rowid).val().replace('%', ''), 0) * total / 100;
                } else {
                    discount = toFloat($('#d_' + rowid).val(), 0);
                }
                sumRowDiscount += discount;

                if ($('#tax_' + rowid).val().indexOf('%') >= 0) {
                    tax = toFloat($('#tax_' + rowid).val().replace('%', ''), 0) * (total - discount) / 100;
                }
                else {
                    tax = toFloat($('#tax_' + rowid).val(), 0);
                }

                if ($('#sv_' + rowid).val().indexOf('%') >= 0) {
                    vat = toFloat($('#sv_' + rowid).val().replace('%', ''), 0) * (total - discount) / 100;
                }
                else {
                    vat = toFloat($('#sv_' + rowid).val(), 0);
                }

                //var saleTypeType = toInt($(this).val(), -1);
                var def = toInt($(this).next().val(), 0);
                if (index == 0) {
                    oldSaleTypeType = saleTypeType;
                }
                if (saleTypeType == 0 && def == 0) { // cash
                    offerCash += (total + tax + vat) - discount;
                } else if (saleTypeType == 4 && def == 0) { // bank
                    offerbank += (total + tax + vat) - discount;
                } else if (saleTypeType == 1 && def == 0) { // check1
                    offercheck1 += (total + tax + vat) - discount;
                } else if (saleTypeType == 5 && def == 0) { // check2
                    offercheck2 += (total + tax + vat) - discount;
                } else {
                    offerOther += (total + tax + vat) - discount;
                }
                if (oldSaleTypeType != saleTypeType && !$(this).parent().parent().hasClass('reward')) {
                    diferent = true;
                }
                oldSaleTypeType = saleTypeType;
            });
            if (diferent) { //|| toInt($('#PayMethod').attr('v'), -1) == 3
                if (!$('#SellerShipment').is(":checked")) {
                    offerOther += toFloat($('#ShipmentPrice').val(), 0);
                }
                var totalDiscount = toFloat($('#TotalDiscount').val(), 0);
                if (totalDiscount >= sumRowDiscount) { //has factortotaldiscount OR rewardrow
                    if (offerOther >= (totalDiscount - sumRowDiscount))
                        offerOther -= (totalDiscount - sumRowDiscount);
                    else {
                        Growl.Error(Lang.TotalDiscount);
                        $('#PayMethod').attr('v', '2');
                        setValue('#PayMethod');
                        $('#OwedPrice').val(0);
                        $('#CashPrice').val(0);
                        $('#BankPrice').val(0);
                        $('#CheckPrice').val(0);
                        PayMethodChange(true);
                        return;
                    }
                }
                // if (diferent) {
                $('#PayMethod').attr('v', '3');
                setValue('#PayMethod');
                // }
                PayMethodChange(true);
                $('#CashPrice').val(numberWithCommas((toFloat(offerCash, 0.0)).toFixed(_Context.decimalPoints)));
                $('#CheckPrice').val(numberWithCommas((toFloat(offercheck1 + offercheck2, 0.0)).toFixed(_Context.decimalPoints)));
                $('#OwedPrice').val(numberWithCommas((toFloat(offerOther, 0.0)).toFixed(_Context.decimalPoints)));
                $('#BankPrice').val(numberWithCommas((toFloat(offerbank, 0.0)).toFixed(_Context.decimalPoints)));
            }
        }
    }

    function calcofferPriceOnPaymethodChange(defaultUlr, loaddefault) {
        if (saleType == 1 || saleType == 2) {
            var pMethod = toInt($('#PayMethod').val(), -1);
            if (pMethod == 3) {
                return false; // we don't have saletype for PayMethodComplex
            }
            var _autourl = 'get.aspx?op=Auto&table=SaleType&qd=selectedsaletype&Type=' + pMethod + appendTime();
            if (saleType == 2) {
                _autourl = 'get.aspx?op=Auto&table=SaleType&qd=selectedsaletypebaseonbuyer&Type=' + pMethod + '&BuyerID=' + $('#BuyerID').val() + appendTime();
            }
            if (defaultUlr) {
                _autourl = defaultUlr;
            }
            var saleTypeData = getServerValues(_autourl);
            if (saleTypeData) {
                if (loaddefault) {
                    $('#PayMethod').attr('v', saleTypeData[3]);
                    setValue('#PayMethod');
                }
                $('.storeserviceid').each(function (index, value) {
                    var rowid = $(value).attr('id');
                    rowid = rowid.substring(rowid.indexOf('_', 0) + 1); // d_1  -->  1
                    if (toInt($('#s_' + rowid).val(), 0) == 0) {
                        var selectedPrice = getServerValue('getselectedprice', 'SaleTypeItem', '&SaleTypeID=' + saleTypeData[0] + '&StoreServiceID=' + $(value).val() + '&FactorDate=' + $('#FactorDate').val());
                        if ((toInt(saleTypeData[2], 0) == 1) || (toInt(selectedPrice, 0) == 0 || !selectedPrice)) {
                            selectedPrice = getServerValue('getdefaultprice', 'ServicePrice', '&StoreServiceID=' + $(value).val() + '&BuyerID=' + $('#BuyerID').val());
                        }
                        if (selectedPrice != '0.00' && selectedPrice) {
                            $('#p_' + rowid).val(numberWithCommas((toFloat(toMonetary(selectedPrice), 0.0)).toFixed(_Context.decimalPoints)));
                            //updatePrice($('#p_' + rowid));
                        }

                        $('#stn_' + rowid).val(saleTypeData[1]);
                        $('#stn_' + rowid).next().val(saleTypeData[0]);
                        $('#stt_' + rowid).val(saleTypeData[3]);
                        $('#isD_' + rowid).val(saleTypeData[2]);
                        calcRowDiscountPercent(rowid);
                    }
                });
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    function commentsList() {
        $('.ac_results').hide();
        var _url = 'get.aspx?op=GetHtml&table=StoreDraft&view=storedraftcommentselect' + appendTime();
        _url += appendTime();
        var btns = {};
        btns[Lang.Cancel] = "_CANCEL_";
        showPopup(_url, function (v, m, f) {
            if (f.SComments != '') {
                $('#Comments').val(f.SComments);

            }
            $('#Comments').focus();
        }, btns);
    }

    function linkClick() {
        $('.link').click(function () {
            if (saleType == 1 || saleType == 2) {
                var id = $(this).attr('id').substring(2, $(this).attr('id').length);
                var storeServiceID = $('#sid_' + id).val();
                var saleTypeID = $('#stid_' + id).val();
                var saleTypeName = $('#stn_' + id).val();
                var serviceName = $('#se_' + id).val();
                var storeDraftItemId = $('#sdi_' + id).val();
                var _url = 'get.aspx?op=GetHtml&table=SaleTypeItem&view=servicepriceinformation&StoreServiceID=' + storeServiceID + '&STypeID=' + saleTypeID + '&ServiceName=' + serviceName + '&SaleTypeName=' + saleTypeName + '&TableID=' + mID + '&StoreDraftItemID=' + storeDraftItemId + appendTime();
                showPopup(_url, function (v, m, f) {
                    return true;
                }, getCloseButtons());
            }
        });
    }
    function showProfitTooltip() {
        var html = '<table class="pricetooltiptable"><td>' + Lang.CommodityName + '</td><td>' + Lang.BuyPrice + '</td><td>' + Lang.SalePrice + '</td><td>' + Lang.Num + '</td><td>' + Lang.Profit + '</td></tr>';
        var serviceName, buyPrice, salePrice, profit, num;
        $('.storeservicename').each(function (node) {
            var elem = $(this);
            var rowid = $(elem).attr('id');
            rowid = rowid.substring(rowid.indexOf('_', 0) + 1);
            serviceName = $('#se_' + rowid).val();
            buyPrice = numberWithCommas(toFloat($('#bp_' + rowid).val(), 0));
            salePrice = $('#p_' + rowid).val();
            num = toFloat($('#a_' + rowid).val(), 0) * toFloat($('#ucc_' + rowid).val(), 1);
            profit = numberWithCommas((toFloat((num * toFloat($('#p_' + rowid).val(), 0)) - (num * toFloat($('#bp_' + rowid).val(), 0)), 0)));
            if (serviceName !== "") {
                html += '<tr>';
                html += '<td>' + serviceName + '</td>';
                html += '<td>' + buyPrice + '</td>';
                html += '<td>' + salePrice + '</td>';
                html += '<td>' + num + '</td>';
                html += '<td>' + profit + '</td>';
                html += '</tr>';
            }
        });
        html += '</table>';
        $('#TolTipDiv').find('.alert').remove();
        $('<div class="alert alert-success alert-dismissable pricetooltiptablediv" style="position:absolute;z-index:1000">' + html +
            '<button type="button" class="close" ' +
            'data-dismiss="alert" aria-hidden="true">' +
            '&times;' +
            '</button>' +
            '</div>').appendTo($('#TolTipDiv'));
        //alert(html);
    };

    $('#DeleteDocument').click(function () {
        if (hasGeneralAccess("allowdeletepurchaseorstoredraftdoc", generalSettings)) {
            var ok = getServerValue('storedraftdocumentdelete', 'documentaccounting', '&StoreDraftID=' + mID);
            if (toInt(ok, 0) > 0) {
                Growl.Notice(Lang.Success, 3000);
            } else {
                Growl.Error(Lang.DeleteDocumentHasBeenDone, 3000);
            }
        } else {
            Growl.Error(Lang.AccessToThisPageIsProhibited, 3000);
        }
    });

    function temoAwardClick() {
        $('.tempaward')
            .click(function () {
                var checked = $(this).is(":checked");
                var id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var sourceElm = $('#s_' + id);
                if (checked) {
                    sourceElm.val(1);
                    sourceElm.parent().parent().addClass('orangbg');
                    $('#d_' + id).val(0);
                    $('#tax_' + id).val(0);
                    $('#sv_' + id).val(0);
                    $('#d_' + id).attr('readonly', true);
                    $('#tax_' + id).attr('readonly', true);
                    $('#sv_' + id).attr('readonly', true);
                } else {
                    sourceElm.val(0);
                    sourceElm.parent().parent().removeClass('orangbg');
                    $('#d_' + id).attr('readonly', false);
                    $('#tax_' + id).attr('readonly', false);
                    $('#sv_' + id).attr('readonly', false);
                }
                updateTotal();
            });
        setChecked('.tempaward');
    }

    function noPrintClick() {
        $('.noprint')
            .click(function () {
                var checked = $(this).is(":checked");
                var id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var noprintElm = $('#npe_' + id);
                if (checked) {
                    noprintElm.val(1);
                } else {
                    noprintElm.val(0);
                }
            });
        setChecked('.noprint');
    }

    function updatedDeliveredAmount(was) {
        var id = $(was).attr('id');
        if (id)
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        if (toInt(id, -1) >= 0) {
            var gua = toFloat($('#gua_' + id).val(), 0);
            var mua = toFloat($('#mua_' + id).val(), 0);
            var lua = toFloat($('#lua_' + id).val(), 0);
            var guc = toFloat($('#guc_' + id).val(), 0);
            var muc = toFloat($('#muc_' + id).val(), 0);
            var mucc = toFloat($('#mucc_' + id).val(), 0);
            if (mucc <= 0)
                mucc = 1;
            $('#a_' + id).val((gua * guc) + (mua * muc) + (lua * mucc));
            updateTotal();
        }
    }

    function itemCommentCheckBox() {
        $('#ItemCommentCheckBox').click(function () {
            if ($(this).is(":checked")) {
                $('.commenttd').show();
            } else {
                $('.commenttd').hide();
            }
        });

        if ($('#ItemCommentCheckBox').is(":checked")) {
            $('.commenttd').show();
        } else {
            $('.commenttd').hide();
        }
    }

    function showCodeCheckBox() {
        $('.servicecodediv').addClass("input-group");
        $('#ShowCode').click(function () {
            if ($(this).is(":checked")) {
                //$('.servicecodediv').addClass("input-group");
                $('.servicecode').removeClass('hidden');
            } else {
               // $('.servicecodediv').removeClass("input-group");
                $('.servicecode').addClass('hidden');
            }
        });

        if ($('#ShowCode').is(":checked")) {
           // $('.servicecodediv').addClass("input-group");
            $('.servicecode').removeClass('hidden');
        } else {
           // $('.servicecodediv').removeClass("input-group");
            $('.servicecode').addClass('hidden');
        }
    }

    function showBasketDetail(basketid) {
        var btns = {};
        btns[Lang.Close] = 'Cancel';
        var _url = 'get.aspx?op=GetHtml&table=Basket&view=basketdetail&BasketID=' + basketid + appendTime();
        showPopup(_url, null, btns, null, null);
    }

    $('.basketdetail').click(function () {
        showBasketDetail(toInt($('#BasketID').val()));
    });

    // ------------------------------
    // startup code
    // ------------------------------

    mID = toInt($('#MasterID').val(), -1);
    if (toInt($('#BasketID').val(), -1) > 0) {
        $('#BasketDetail').removeClass('hidden');
    }

    if (noAccessToDiscount)
        $('#FactorTotalDiscount').attr('readonly', 'readonly');

    var manualNoSerial = toInt(getSettings('ManualNoSerial'), 0);
    if (manualNoSerial <= 0) {
        $('#NOSerial').attr('readonly', 'readonly');
        $('#FormalNOSerial').attr('readonly', 'readonly');
        if (mID <= 0) {
            $('#BuyerName').blur(function () {
                $('#NOSerial').val('');
            });
        }
    }
    if (mID <= 0) {
        $('#NOSerial').attr('placeholder', getServerValue('newstoredraftno', 'storedraft', '&DesiredEntryTaskID=' + $('#DesiredEntryTaskID').val()));
        if ($(window).width() > 1024)
            $('#ShowCode').attr('v', 1);
        $('#CheckPriceBorder').attr('v', 1);

    }
    tabify("#detailForm");
    var serviceRemainMsg = getSettings('ServiceRemainMsg');
    var servicePriceMsg = getSettings('ServicePriceMsg');
    var saleType = toInt(getSettings('SaleTypeShow'), 0);
    var insertStoreDraftWithBuyerOutBalance = toInt(getSettings('InsertStoreDraftWithBuyerOutBalance'), 0);
    var insertStoreDraftWithNegitiveServiceRemain = toInt(getSettings('InsertStoreDraftWithNegitiveServiceRemain'), 0);
    if (saleType == 1 || saleType == 2) {
        $('#LoadDefaultPricing').show();
    }
    var sellerBuyerNameValidtion = toInt(getSettings('SellerBuyerNameValidation'), 0);
    var isWarehouseTransfer = getServerValue('iswarehousetransfer', 'storedraft', '&StoreDraftID=' + mID);
    if (sellerBuyerNameValidtion == 1 && !storeMode && isWarehouseTransfer != 1) {
        $("#BuyerName").addClass('validate[required]');
    }

    $('#LoadDefaultPricing').click(function () {
        var ok = calcofferPriceOnPaymethodChange('get.aspx?op=Auto&table=SaleType&qd=getdefaultsaletype' + appendTime(), true);
        PayMethodChange(true);
        if (ok) {
            $('.price').each(function () {
                updatePrice($(this));
            });
        }
    });
    $('#SumProfit').focus(showProfitTooltip);
    $('#SumProfit').blur(function () {
        updateSumProfit();
        $('.alert-dismissable').remove();
    });


    if (!hasGeneralAccess("storedraftprofit", generalSettings)) {
        $('#FactorProfitDiv').hide();
    }
    if (hasGeneralAccess("ModifySalesManCommission", generalSettings)) {
        modifySalesManCommission = true;
    }

    if (mID == -1) {
        $("#UserID").val(_Context.userID);
        setDefault('Personnel', 'defaultstoredraftperson', "#BuyerName", "#BuyerID");
    }
    if ($('#OweTopicTitle').val()) {
        mTreePathWasEmpty = false;
    }

    $('#Comments').keyup(function (e) {
        if (e.keyCode === 40) {
            commentsList();
        }
    });


    var currentBuyerId = $("#BuyerID").val();
    $("#BuyerName").blur(function () {
        var newBuyerId = $('#BuyerID').val();
        if (storeMode) {
            return;
        }
        _url = 'get.aspx?op=Auto&table=Personnel&qd=personneldetailauto&q=' + $('#BuyerID').val();
        detail = getServerValues(_url);
        if (detail && detail[3] > 0) {
            alert(Lang.StoreDraftJsM1 + ' ' + detail[3] + ' ' + Lang.StoreDraftJsM2);
            DiscountPercent = toFloat(detail[3], 0).toFixed(_Context.decimalPoints) + '%';
            buyerDiscountPercent = toFloat(detail[3], 0);
        }
        else
            DiscountPercent = 0;

        if (DiscountPercent !== 0) {
            $('.discount').val(DiscountPercent);
        }

        $('.storeserviceid').each(function (index, value) {
            var rowid = $(value).attr('id');
            calcRowDiscountPercent(rowid);
        });
        // for reduce calling
        if (currentBuyerId !== newBuyerId) {
            setServiceAutoComplete();
            if (saleType == 2)
                $('#LoadDefaultPricing').click();
            currentBuyerId = newBuyerId;
            $("#tableItems tr:last .storeservicename").blur(function () {
                // se_id, sid_id
                var me = $(this);
                var meID = me.attr('id'); // se_1
                var meSID = '#sid_' + meID.substring(meID.indexOf('_') + 1);

                var barcode = $(this).val();
                var stsID = $(meSID).val(); // StoreServiceID
                if ((barcode.length > 10 || (checkBarcodeLength = 0 && barcode.length > 0)) && stsID == '') {

                    if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
                        barcode = barcode.substring(3, 16);
                    }
                    // it is a barcode
                    barcode = fa2En(barcode);
                    if (!checkServiceBarCode(me, meID, meSID, barcode))
                        if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                            $(me).val('');
                            setTimeout(function () {
                                $(me).focus();
                            }, 10);
                        }
                }
            });
        }
    });


    function getBuyerBalance(buyerId) {
        var buyerBalance,
            LD = '';
        buyerBalance = getServerValue('personaccountbalance', null, '&PersonnelID=' + buyerId);
        buyerBalance = buyerBalance.split('|');
        if (toInt(buyerBalance[0], 0) < 0) {
            buyerBalance[0] = toInt(buyerBalance[0], 0) * -1;
            LD = Lang.Cr;
        } else if (toInt(buyerBalance[0], 0) > 0) {
            LD = Lang.Li;
        }
        $('#BuyerBalance').val(Lang.Remained + ' : ' + numberWithCommas(buyerBalance[0]) + ' ' + LD + ' // ' + Lang.ChecksNotpassed + ' : ' + numberWithCommas(buyerBalance[1]) + ' // ' + Lang.TheLastBuy + ' : ' + buyerBalance[2] + ' // ' + Lang.RefusedCheck + ' : ' + buyerBalance[3]);
        $('#BuyerBalanceDiv').show();
    }

    $("#VisitorName").blur(function () {
        _url = 'get.aspx?op=Auto&table=Checks&qd=visitornotfollowedchecks&VisitorID=' + $('#VisitorID').val();
        var notFollowedChecks = getServerRows(_url);
        var msg = Lang.StoreDraftJsM4;
        for (var i = 0; i < notFollowedChecks.length; i++) {
            if (i == notFollowedChecks.length - 1)
                msg += notFollowedChecks[i];
            else
                msg += notFollowedChecks[i] + ' :: ';
        }
        if ($('#VisitorID').val() && msg != Lang.StoreDraftJsM4)
            alert(msg);
    });
    setValue('#PayMethod');
    setChecked('#SellerShipment');
    setChecked('#CommentByBuyerName');
    setChecked('#AddToCommentList');
    setValue("#WorkflowStatus");
    setValue("#PayStatus");
    setValue('#StoreDraftType');
    setChecked('#LabelCheckBox');
    setChecked('#NoPrintFactorDate');
    setChecked('#NoPrintBuyerRemain');
    setChecked('#ItemCommentCheckBox');
    setChecked('#ShowCode');
    setChecked('#CheckPriceBorder');


    if ($('#WorkflowStatus').val() == 1) {
        $('.DesiredDocNo').hide();
    } else {
        $('.doformalstoredraft').hide();
        $('.sendtomoadian').hide();
    }

    $('#SellerShipment').click(updateFormTotal);

    if ($("#TotalAmount").val() == '')
        $("#TotalAmount").val(0);
    if ($("#TotalDiscount").val() == '')
        $("#TotalDiscount").val(0);
    if ($("#TotalPrice").val() == '')
        $("#TotalPrice").val(0);
    if ($("#VAT").val() == '')
        $("#VAT").val(0);
    if ($("#ShipmentPrice").val() == '')
        $("#ShipmentPrice").val(0);
    if ($("#TotalTax").val() == '')
        $("#TotalTax").val(0);
    if ($("#SaleDate").val() == '')
        $("#SaleDate").val(_Context.today);


    dateSelect('.dateSelect');

    accessAutoCompletes();

    autoCompleteTreePath2('#OweTopicCode', '#OweTopicTitle', '#OweTreePath', '#OweSel');
    autoCompleteTreePath2('#DueTopicCode', '#DueTopicTitle', '#DueTreePath', '#DueSel');
    //autoCompleteTreePath('#DueTreePathName', '#DueTreePath', '#DueSel');
    autoCompleteTreePath2('#CashTopicCode', '#CashTopicTitle', '#CashTreePath', '#CashSel');
    autoCompleteTreePath2('#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', '#CheckSel');
    autoCompleteTreePath2('#OwedTopicCode', '#OwedTopicTitle', '#OwedTreePath', '#OwedSel');

    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#DesiredDocNo', '#DesiredDocNo', null, formatDocumentAccounting, formatDocumentAccountingResultNew);

    function pcPosPostback(event, data) {
        if (data && toInt(data[0], 0) > 0) {
            $('#SelectedPosID').val(data[0]);
            $('#SelectedPosType').val(data[2]);
            if (data[3] && data[3] != '') {
                $('#OweTopicTitle').val(data[4]);
                $('#OweTreePath').val(data[3]);
            }
            //set cookies
            createCookie("SelectedPosName", data[1], 1500);
            createCookie("SelectedPosID", data[0], 1500);
            createCookie("SelectedPosType", data[2], 1500);
        }
    }
    autoComplete('PcPos', 'pcposauto', '#SelectedPosName', '#SelectedPosID', pcPosPostback);

    $('#SelectedPosName').val(getCookie("SelectedPosName"));
    $('#SelectedPosID').val(getCookie("SelectedPosID"));
    $('#SelectedPosType').val(getCookie("SelectedPosType"));


    autoComplete('Trees', 'treestypedauto', '#BankTopicTitle', null, function (event, data, formatted) {
        // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
        var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
        if (hasChild || canHaveSubTree) {
            $('#BankTopicCode').val('');
            $('#BankTopicTitle').val('');
            $('#BankTreePath').val('');
            if (hasChild)
                alert(Lang.HasChild);
            else
                alert(Lang.HasSubTreeBut);
        }
        else {
            $('#BankTopicCode').val(data[4]);
            $('#BankTopicTitle').val(data[9]);
            $('#BankTopicTitle').attr('title', data[1]);
            $('#BankTreePath').val(data[0]);
        }
    }, formatTreePath, function (data) { return data[9]; }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=0' + appendTime());


    autoComplete('Trees', 'treestypedauto', '#BankTopicCode', null, function (event, data, formatted) {
        // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
        var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
        if (hasChild || canHaveSubTree) {
            $('#BankTopicCode').val('');
            $('#BankTopicTitle').val('');
            $('#BankTreePath').val('');
            if (hasChild)
                alert(Lang.HasChild);
            else
                alert(Lang.HasSubTreeBut);
        }
        else {
            $('#BankTopicCode').val(data[4]);
            $('#BankTopicTitle').val(data[9]);
            $('#BankTopicTitle').attr('title', data[1]);
            $('#BankTreePath').val(data[0]);
        }
    }, formatTreePath, function (data) { return data[4]; }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=0' + appendTime());

    //autoCompleteTreePath2('#BankTopicCode', '#BankTopicTitle', '#BankTreePath', '#BankSel');
    autoCompleteTreePath2('#ShipmentTopicCode', '#ShipmentTopicTitle', '#ShipmentTreePath', '#ShipmentSel');
    autoCompleteTreePath2('#SaleOtherCostsDueTopicCode', '#SaleOtherCostsDueTopicTitle', '#SaleOtherCostsTreePathDue', '#Justforfun');

    if (mID == -1)
        setDefaultByTitleTree('TreePath', 'settingtreesnochildauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'SaleTreePath');

    //setDefault('StoreDraft', 'laststoredraftdue', "#DueTreePathName", "#DueTreePath");

    autoCompleteFree('Personnel', 'personnelselectauto', '#BuyerName', '#BuyerID',
        function (e, data) {
            $('#Address').val(data[7]);
            getBuyerBalance(toInt(data[0], -1));
        }, function (data, i, n, value) {
            //$('#BuyerID').val('');
            return formatPersonnelItem(data);
        });

    if (!storeMode) {
        showPersonBook('#BuyerID', true, true);
    }

    autoCompleteFree('Personnel', 'visitorauto', '#VisitorName', '#VisitorID', null
        , function (data, i, n, value) {
            //$('#VisitorID').val('');
            return formatPersonnelItem(data);
        });
    //checkAuto();

    autoComplete('Personnel', 'personnelauto', '#PersonnelName', '#PersonnelID');
    autoComplete('Ward', 'companyunitchildsauto', '#WardName', '#WardID');
    autoComplete('Personnel', 'personnelauto', '#AccepterName', '#AccepterID');
    autoComplete('Purchase', 'purchaseauto', '#PurchaseName', '#PurchaseID');


    if ($("#FactorDate").val() == '')
        $("#FactorDate").val(_Context.today);

    $("#FactorDate").blur(function () {
        $("#Date").val($("#FactorDate").val());
    });

    if ($("#Date").val() == '')
        $("#Date").val($("#FactorDate").val());

    if (storeMode) {
        $('.popupTitle').html(_Context.title);
        $('.acc').hide();
        if ($("#storekeepername").val() == '') {
            $("#storekeeperid").val(_context.personnelid);
            $("#storekeepername").val(_context.personnelname);
        }
    }
    else {
        if (mID > 0) {
            $('.popupTitle').html(title);
        }
        if ($("#AccountantName").val() == '') {
            $("#AccountantID").val(_Context.personnelID);
            $("#AccountantName").val(_Context.personnelName);
        }
    }


    // DetailForm
    $('.print').hide();
    fillTable("get.aspx?op=GetXml&qd=storedraftitem&StoreDraftID=" + mID, '#tableItems', addRow);
    $(`.comment, .unitname, .saletype,  .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .amount, .price, .salesmancommission, .total, .basepricetotal, .discount, .tax, .svat, .labell`).blur(function () {
            checkExistsItem(this, 'id', '#sid_');
    });
    $('.greaterunitamount, .littleunitamount, .middleunitamount, .manualunitcurrencyconverter').blur(function () { updatedDeliveredAmount(this); });
    itemCommentCheckBox();
    showCodeCheckBox();
    temoAwardClick();
    noPrintClick()
    labelCheckBox();
    saleTypeShow();
    autoPercentSign();
    $('.salesmancommission').blur(function () { updateTotal(); });

    $('#StoreDraftType').change(storedraftTypeChange);
    storedraftTypeChange(true);
    $('#PayMethod').chosen().change(function () {
        var ok = calcofferPriceOnPaymethodChange(null, false);
        PayMethodChange(true);
        if (ok) {
            $('.price').each(function () {
                updatePrice($(this));
            });
        }
        else {
            updateTotal();
        }

    });
    PayMethodChange(false);
    // colorRows();
    fillTable("get.aspx?op=GetXml&qd=storedraftperson&StoreDraftID=" + mID, '#tablePartners', addPartner);
    if (mID > 0 && toInt($('#OfferCalculate').val(), -1) >= 1 && $('#WorkflowStatus').val() != 1) {
        calculateRewardsInterval = setInterval(function () {
            $('#CalculateRewards').toggleClass('btn-primary');
        }, 500);
    }
    $('#tableItems .storeservicename').each(function () {
        var id = $(this).attr('id');
        id = id.substring(id.indexOf('_') + 1);
        var unitName = $('#u_' + id);
        var storeServiceId = $('#sid_' + id).val();
        if (storeServiceId > 0) {
            $(unitName).unautocomplete();
            var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + storeServiceId;
            autoComplete('Units', 'unitsauto', unitName, "#justfurfun",
                function (event, data, formatted) {
                    var id1 = $(event.target).attr('id');
                    id1 = id1.substring(id1.indexOf('_') + 1);
                    $(event.target).next().val(data[0]); // ID
                    //                    if (data[2] && data[2] != 0) {
                    //                        //$('#a_' + id1).next().text('x')
                    //                        $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                    //                    }
                    //                    else {
                    //$('#a_' + id1).next().text(' ')
                    $('#ucc_' + id1).val('1');
                    // }
                }
                , null, null, null, _autourl1);
        }
    });

    autoComplete('Personnel', 'personnelaccauto', "#tableItems .labell", "#justfurfun"
        , autoPostPack1
        , function (data, i, n, value) {
            return data[1];
        });

    bindSaleType();

    doMore();
    $('#TotalPrice, #TotalTax, #ShipmentPrice, #VAT').blur(function () { updateFormTotal(); });
    $('.price, .amount, .discount, .storeservicename, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount').blur(function () { updatePrice(this); });
    $('.price').blur(function () {
        checkgraterbuyprice($(this));
    });

    $('.amount, .littleunitamount, .greaterunitamount, .middleunitamount').blur(function () { checkAvail(this); });
    $('.amount, .littleunitamount, .greaterunitamount, .middleunitamount').focusin(function () {
        var id = $(this).attr("id");
        id = id.substring(id.indexOf('_', 0) + 1);
        var value = $('#a_' + id).val();
        if (toFloat($('#prevamount_' + id).val(), 0) <= 0 && toInt($('#WorkflowStatus').val(), 0) == 1)
            $('#prevamount_' + id).val(value);
    });

    $('.tax, .svat').blur(function () { updateTotal(); });

    $('#FactorTotalDiscount').blur(function () { updateTotal(); });
    $('#FactorTotalPursant').blur(function () { updateTotal(); });


    $('#CashPrice,#CheckPrice,#OwedPrice').blur(setRequireds);
    setRequireds();

    updateFormTotal();

    function setServiceData(serviceNameInput, data, weight, defaultValue) {
        serviceNameInput.next().val(data[0]); // ID
        serviceNameInput.attr('title', data[19]);
        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        var percent = 1 + toFloat(data[11], 0) / 100.0;
        $('#isv_' + id).val(data[21]);//IsVirtaul
        $('#prf_' + id).val(toMonetary(toFloat(data[11], 0)));
        $('#hrs_' + id).val(data[25]);
        $('#sc_' + id).text(data[13]);
        var price = 0;
        // has ProfitPercent from service declaration
        // Price priority:
        // 1- GroupingPrice: col10 | col14 = BuyPrice, col16 = SalePrice
        // 2- ProfitPercent: col10 = BasePrice, col2 = SalePrice
        // 3- Last Prices: col12 = LastSalePrice (TheLPSP), col14 = LastBuyPrice (TheLPBP)
        //price = data[2];
        if (data[24] != 4) {
            // ProfitPercent
            if (toFloat(data[11], 0) > 0 || toFloat(data[27], 0) == 0) {
                price = data[2];
            }
            else {
                price = data[27]; // PricingSalePrice
            }
            if (data[10])
                $('#bp_' + id).val(toMonetary(data[10]));
        } else {
            // Last Prices
            if (data[12])
                price = data[12];
            if (data[14])
                $('#bp_' + id).val(toMonetary(data[14]));
        }
        if (data[16]) {
            // GroupingPrice
            price = data[16];
            // BuyPrice is from Old method
        }
        $('#cp_' + id).val(toMonetary(data[26]));// ConsumerPrice

        $('#p_' + id).val(numberWithCommas((toFloat(toMonetary(price), 0.0)).toFixed(_Context.decimalPoints))); // price
        $('#smc_' + id).val(numberWithCommas(data[9])); // salesmancommission
        $('#u_' + id).next().val(data[6]); // unitid
        $('#u_' + id).val(data[7]); // unitname
        $('#avial_' + id).val(data[4] - data[5]); // available: income - outcome
        $("#tableItems tr:last .unitname").unautocomplete();
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + data[0];
        autoComplete('Units', 'unitsauto', "#tableItems tr:last .unitname", "#justfurfun",
            function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
                //                if (data[2] && data[2] != 0) {
                //                    //$('#a_' + id1).next().text('x')
                //                    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                //                }
                //  else {
                //$('#a_' + id1).next().text(' ')
                $('#ucc_' + id1).val('1');
                //  }
            }
            , null, null, null, _autourl1);
        bindSaleType();

        // ServiceVariate
        if (data[17] > 0) {
            $('#varid_' + id).val(data[17]);
        }
        //$('#a_' + id).val(1);
        //$('#a_' + id).blur();
        if (weight > 0) {
            $('#lua_' + id).val(weight);
            $('#a_' + id).val(weight);
        } else {
            $('#a_' + id).val(defaultValue);
            $('#lua_' + id).val(defaultValue);
        }
        if (toFloat(defaultValue, 0) > 0 || toFloat(defaultValue, 0) > 0)
            $('#lua_' + id).blur();
        //$('#p_' + id).blur();
        //ServicePrice DefaultDoscount
        //if (data[20]) {
        //    var val = toFloat(data[20], 0);
        //    if (val < 0) {
        // serviceDiscountPercent = -1 * val;

        bindSaleTypeInternal(id, $('#stid_' + id).val(), data[0]);

        calcRowDiscountPercent(id);
        // }
        //$('#d_' + id).val(numberWithCommas((val * -1.0).toFixed(_Context.decimalPoints)) + '%');
        //else
        //   $('#d_' + id).val(numberWithCommas((val * 1.0).toFixed(_Context.decimalPoints)));
        //}

        //GraterUnitContext
        if (toFloat(data[22], 0) > 1) {
            $('#guc_' + id).val(data[22]);
            $('#gua_' + id).attr('title', data[22]);
            $('#gua_' + id).removeAttr('readonly');
        } else {
            $('#guc_' + id).val(0);
            $('#gua_' + id).val(0);
            $('#gua_' + id).attr('title', '');
            $('#gua_' + id).attr("readonly", "readonly");
        }
        //MiddleUnitContext
        if (toFloat(data[23], 0) > 1 && toFloat(data[23], 0) != toFloat(data[22], 0)) {
            $('#muc_' + id).val(data[23]);
            $('#mua_' + id).attr('title', data[23]);
            $('#mua_' + id).removeAttr('readonly');
        } else {
            $('#muc_' + id).val(0);
            $('#mua_' + id).val(0);
            $('#mua_' + id).attr('title', '');
            $('#mua_' + id).attr("readonly", "readonly");
        }
        $('#svid_' + id).val(data[29]);
        $('#sbid_' + id).val(data[31] ? data[30] : "");
    }

    function setServiceAutoComplete() {
        //var more = encodeURIComponent("&StoreID=" + storeID);
        var storeID = toInt($("#StoreID").val(), -1);
        var buyerID = toInt($("#BuyerID").val(), -1);
        var table = $("#tableItems");
        if (mID < 0) {
            $(".storeservicename").unautocomplete();
            //if ($("#tableItems tr:last .storeservicename").val() != '') {
            //    return;
            //}
            var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=storeservicesauto&StoreID=' +
                storeID +
                '&BuyerID=' +
                buyerID +
                appendTime();
            autoCompleteFree('StoreServices', 'storeservicesauto', ".storeservicename", "#justfurfun",
                function (event, data, formatted) {
                    var clickedRowId = $(event.target).attr('id');
                    clickedRowId = clickedRowId.substring(clickedRowId.indexOf('_') + 1);
                    $('tr .storeserviceid', table)
                        .each(function () {
                            if ($(this).attr('id') != 'sid_' + clickedRowId) { //$('tr:last .storeserviceid', table).attr('id')
                                if ($(this).val() == data[0]) {
                                    Growl.Warn(Lang.StoreDraftJsM3, 3000);
                                    return false;
                                }
                            }
                        });
                    setServiceData($(event.target), data, 0, 0);
                },
                function (data, i, n, value) {
                    return formatService(data);
                },
                null,
                null,
                _autourl);
        } else {
            $("#tableItems tr:last .storeservicename").unautocomplete();
            if ($("#tableItems tr:last .storeservicename").val() != '') {
                return;
            }
            var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=storeservicesauto&StoreID=' + storeID + '&BuyerID=' + buyerID + appendTime();
            autoCompleteFree('StoreServices', 'storeservicesauto', "#tableItems tr:last .storeservicename", "#justfurfun"
                , function (event, data, formatted) {
                    var clickedRowId = $(event.target).attr('id');
                    clickedRowId = clickedRowId.substring(clickedRowId.indexOf('_') + 1);
                    $('tr .storeserviceid', table)
                        .each(function () {
                            if ($(this).attr('id') != 'sid_' + clickedRowId) { //$('tr:last .storeserviceid', table).attr('id')
                                if ($(this).val() == data[0]) {
                                    Growl.Warn(Lang.StoreDraftJsM3, 3000);
                                    return false;
                                }
                            }
                        });
                    setServiceData($(event.target), data, 0, 0);
                }
                , function (data, i, n, value) {
                    return formatService(data);
                }, null, null, _autourl);
        }

    }

    function checkServiceBarCode(me, meID, meSID, barcode) {
        var table = $("#tableItems");
        var buyerID = toInt($("#BuyerID").val(), -1);
        var StoreID = toInt($("#StoreID").val(), -1);
        var _autourl = 'get.aspx?op=Auto&table=StoreServices&qd=storeservicesbarcodeauto' + '&BuyerID=' + buyerID + '&StoreID=' + StoreID + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            return false;
        }
        if (row && row.length && row.length > 10) {
            var varID = -1;

            var beginingOfScaleBarCode = getSettings('BeginingOfScaleBarCode');
            var weight = 0;
            var weightStr = "";
            if (beginingOfScaleBarCode != '' && barcode.startsWith(beginingOfScaleBarCode)) {
                if (barcode.length > 7) {
                    weightStr = barcode.substring(7, 12);
                    weight = ((toInt(weightStr.substring(0, 2), 0) * 1000) + toInt(weightStr.substring(2, 5), 0)) / 1000
                }
            }

            // ServiceVariate
            if (row[17] > 0)
                varID = row[17];
            // -----------------------------------
            // check if the service is already used, just increase the number
            var already = false;
            $('tr .storeserviceid', table).each(function () {
                if ($(this).attr('id') != meSID) {
                    if ($(this).val() == row[0]) {
                        var v = toInt($(this).parent().find('.ServiceVariateID').val(), 0);
                        if (v == 0) {
                            already = true;
                            me.val('');
                            me.focus();
                            var aID = $(this).attr('id');
                            var _cnt = aID.substring(aID.indexOf('_') + 1);
                            //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
                            //$('#a_' + _cnt).blur();
                            if (weight > 0) {
                                $('#lua_' + _cnt).val(toFloat($('#lua_' + _cnt).val(), 0) + weight);
                            } else {
                                $('#lua_' + _cnt).val(toFloat($('#lua_' + _cnt).val(), 0) + 1);
                            }
                            $('#lua_' + _cnt).blur();
                            updatePrice($('#a_' + _cnt));
                            setTimeout(function () {
                                $(me).focus();
                            }, 1);
                        }
                    }
                }
            });
            if (!already) {
                setServiceData(me, row, weight, 1);
                me.val(row[1]);
                setTimeout(function () {
                    $('.add').first().click();
                }, 20);
            }
        }
        return true;
    }
    function checkServiceVariateBarCode(me, meID, meSID, barcode) {
        var table = $("#tableItems");
        var buyerID = toInt($("#BuyerID").val(), -1);
        var StoreID = toInt($("#StoreID").val(), -1);
        var _autourl = 'get.aspx?op=Auto&table=StoreServices&qd=storeservicesvariatebarcodeauto' + '&BuyerID=' + buyerID + '&StoreID=' + StoreID + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            $.ionSound.play("bell_ring");
            return false;
        }
        if (row && row.length && row.length > 10) {
            var varID = -1;

            var beginingOfScaleBarCode = getSettings('BeginingOfScaleBarCode');
            var weight = 0;
            var weightStr = "";
            if (beginingOfScaleBarCode != '' && barcode.startsWith(beginingOfScaleBarCode)) {
                if (barcode.length > 7) {
                    weightStr = barcode.substring(7, 12);
                    weight = ((toInt(weightStr.substring(0, 2), 0) * 1000) + toInt(weightStr.substring(2, 5), 0)) / 1000
                }
            }

            // ServiceVariate
            if (row[17] > 0)
                varID = row[17];
            // -----------------------------------
            // check if the service is already used, just increase the number
            var already = false;
            $('tr .storeserviceid', table).each(function () {
                if ($(this).attr('id') != meSID) {
                    if ($(this).val() == row[0]) {
                        // check variate
                        if (varID != -1 && toInt(varID) > 0) {
                            // parent = td
                            var v = $(this).parent().find('.ServiceVariateID').val();
                            if (v != varID)
                                return;
                        }
                        already = true;
                        me.val('');
                        me.focus();
                        var aID = $(this).attr('id');
                        var _cnt = aID.substring(aID.indexOf('_') + 1);
                        //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
                        //$('#a_' + _cnt).blur();
                        if (weight > 0) {
                            $('#lua_' + _cnt).val(toFloat($('#lua_' + _cnt).val(), 0) + weight);
                        } else {
                            $('#lua_' + _cnt).val(toFloat($('#lua_' + _cnt).val(), 0) + 1);
                        }
                        $('#lua_' + _cnt).blur();
                        updatePrice($('#a_' + _cnt));
                        setTimeout(function () {
                            $(me).focus();
                        }, 1);
                    }
                }
            });
            if (!already) {
                setServiceData(me, row, weight, 1);
                me.val(row[1]);  //  + ' - ' + row[18] row[18] = ServiceVariate.VarTitle 
                setTimeout(function () {
                    $('.add').first().click();
                }, 20)
            }
        }
        return true;
    }

    function addRowEvent(node) {
        if (_Context.pendingAddRowState == 1) return;
        var table = $("#tableItems");
        var lastRow = $('tr:last', table);
        if ($("#tableItems .amount").length > 0 && toInt($('.storedraftitemid', lastRow).val(), -1) === -1) {
            if (checkAvail($('.amount', lastRow), true) < 0 || checkgraterbuyprice($('.amount', lastRow)) < 0) {
                return false;
            };
        }
        if (saleType == 2 && toInt($('#BuyerID').val(), 0) <= 0) {
            Growl.Notice(Lang.SelectBuyerMsg, 3000);
            return false;
        }
        if (insertStoreDraftWithBuyerOutBalance != 1) {
            if (!checkCredit()) {
                Growl.Error(Lang.LowCredit, 3000);
                $('.amount, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).val(0);
                $('.amount, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur();
                return false;
            }
        }
        if (_Context.autoSave) {
            if (_Context.pendingAddRowState == 0) {
                if ($("#tableItems").find('tr').length > 2) {
                    _Context.pendingAddRowState = 2;
                    var focused = $(':focus');
                    focused.blur();
                    if ($(".jqibuttons").find(":button[value='OK']").length == 1)
                        $(".jqibuttons").find(":button[value='OK']").click();
                    else
                        $(".jqibuttons:last").find(":button[value='OK']").click();
                    return false;
                }
            }
            else
                _Context.pendingAddRowState = 1;
        }
        var storeID = toInt($("#StoreID").val(), -1);
        //if (!hasValuePositive(storeID)) {
        //    alert(Lang.ChooseStore);
        //    return;
        //}

        var labelId = 0;
        var labelName = '';
        if ($('#LabelCheckBox').is(":checked")) {
            labelId = $('tr:last .labelid', table).val();
            labelName = $('tr:last .labell', table).val();
        }
        $('tr:last', table).after(addRow(node));
        temoAwardClick();
        noPrintClick();
        Growl.Notice(Lang.RowAddedSuccessfully);
        if ($('#LabelCheckBox').is(":checked")) {
            $('tr:last .labelid', table).val(labelId);
            $('tr:last .labell', table).val(labelName);
        }
        labelCheckBox();
        saleTypeShow();
        itemCommentCheckBox();
        showCodeCheckBox();
        if (toInt(lastSaleTypeId, -1) == -1) {
            setDefault('SaleType', 'defaultsaletype', "#tableItems tr:last .saletype", "#tableItems tr:last .saletypeid");
            $("#tableItems tr:last .saletype").next().next().val(3); // salttypetype
            $("#tableItems tr:last .saletype").next().next().next().val(1); // isdefault
            lastSaleTypeName = $("#tableItems tr:last .saletype").val();
            lastSaleTypeId = $("#tableItems tr:last .saletype").next().val();
        } else {
            $("#tableItems tr:last .saletype").val(lastSaleTypeName);
            $("#tableItems tr:last .saletype").next().val(lastSaleTypeId);
            $("#tableItems tr:last .saletype").next().next().val(3); // salttypetype
            $("#tableItems tr:last .saletype").next().next().next().val(1); // isdefault
        }
        if ($('#LabelCheckBox').is(":checked")) {
            disableKeydownOnLastInputByName('Label');
        } else {
            disableKeydownOnLastInputByName('Tax');
        }
        lastRow = $('tr:last', table);
        if (storeMode) {
            $('.acc').hide();
            disableKeydownOnLastInputByName('DeliveredAmount');
        }

        $(`.comment, .unitname, .saletype,  .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter, .amount
        , .price, .salesmancommission, .total, .basepricetotal, .discount, .tax, .svat, .labell`, lastRow).blur(function () {
            checkExistsItem(this, 'id', '#sid_');
        });

        $('.remove', lastRow).click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRow(element);
            }, Lang.ConfirmDelete);
        });


        setServiceAutoComplete();

        autoComplete('Personnel', 'personnelaccauto', "#tableItems tr:last .labell", "#justfurfun"
            , autoPostPack1
            , function (data, i, n, value) {
                return data[1];
            });

        // Handle barcode reader
        $("#tableItems tr:last .storeservicename").blur(function () {
            // se_id, sid_id
            var me = $(this);
            var meID = me.attr('id'); // se_1
            var meSID = '#sid_' + meID.substring(meID.indexOf('_') + 1);

            var barcode = $(this).val();
            var stsID = $(meSID).val(); // StoreServiceID
            if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                // it is a barcode
                barcode = fa2En(barcode);
                if (!checkServiceBarCode(me, meID, meSID, barcode))
                    if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                        $(me).val('');
                        setTimeout(function () { $(me).focus(); }, 10);
                    }
            }
        });

        $('.neuS', lastRow).click(function () {
            if (!hasAccess("stores", "stores", "service")) {
                Growl.Error(Lang.AccessToThisPageIsProhibited);
                return false;
            }
            var oldID = _Context.id;
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // neuS_1  -->  1
            function showcallback2(v, m, f) {
                $('#tService').click();
                if (v == 'OK') {
                    //$('.StartDate').attr('name', 'StartDate');
                    //$('.EndDate').attr('name', 'EndDate');
                    //$('.StartDatesp').attr('name', 'StartDatesp');
                    var qry = (_Context.id == -1) ? 'serviceinsert' : 'serviceupdate';
                    masterscallbackScalar(v, m, f, 'Service', qry, 'Normal,ServiceRelation,PanelServices,ServiceItems,ServicePrice,ServiceSpeciality,ServiceUnits,GroupingMember,ServiceVariate,ServiceProperties,ServiceMeta'
                        , 'normalupdate,servicerelationupdate,panelserviceupdate,serviceitemupdate,servicepriceupdate,servicespecialityupdate,serviceunitsupdate,servicegroupingupdate,servicevariateupdate,servicepropertiesupdate,servicemetaupdate'
                        , 'normalinsert,servicerelationinsert,panelserviceinsert,serviceiteminsert,servicepriceinsert,servicespecialityinsert,serviceunitsinsert,servicegroupinginsert,servicevariateinsert,servicepropertiesinsert,servicemetainsert'
                        , 'normaldelete,servicerelationdelete,panelservicedelete,serviceitemdelete,servicepricedelete,servicespecialitydelete,serviceunitsdelete,servicegroupingdelete,servicevariatedelete,servicepropertiesdelete,servicemetadelete'
                        , 'KitID,RelatedID,SubServiceID,ItemName,ModelName,SpecialtyID,UnitsName,GroupingID,VarBarCode,Property1,MetaID'
                        , null, '#subDetailForm');

                    if (!_Context.success)
                        return false;
                    //$('#se_' + id).next().val(0);
                    var _autourl = 'get.aspx?op=Auto&table=Service&qd=servicefirstmodelandallunit&ServiceID=' + _Context.resultID + appendTime();
                    var data = getServerValues(_autourl);
                    $('#se_' + id).val(data[1]);//servicename
                    $('#u_' + id).val(data[3]);//unitname
                    $('#u_' + id).next().val(data[2]);//unitid
                    $('#svid_' + id).val(_Context.resultID);//serviceid
                    $('#guc_' + id).val(data[4]);//greaterunitcontext
                    $('#gua_' + id).attr('title', data[4]);
                    $('#muc_' + id).val(data[5]);//middleunitcontext
                    $('#mua_' + id).attr('title', data[5]);
                }
                _Context.id = oldID;
            }
            var serviceId = toInt($('#svid_' + id).val(), -1);
            if (serviceId <= 0) {
                alert(Lang.ItemIsNotSelectedForEditing);
                return false;
            }
            _Context.id = serviceId;
            var _url = 'get.aspx?op=GetHtml&table=service&qd=servicedetail&id=' + serviceId + '&ParentRelatedID=-1' + appendTime();
            showPopup(_url, showcallback2, getButtons());
        });

        autoComplete('Units', 'unitsauto', "#tableItems tr:last .unitname", "#justfurfun", tableAutoPostPack, formatItemNameCode, null, null, 'get.aspx?op=Auto&table=Units&qd=unitsauto&UnitID=' + 7 + '&StoreServiceID=' + 131 + appendTime());
        $('.price', lastRow).blur(function () {
            checkgraterbuyprice($(this));
        });
        $('.greaterunitamount, .littleunitamount, .middleunitamount, .manualunitcurrencyconverter', lastRow).blur(function () { updatedDeliveredAmount(this); });
        $('.price, .amount, .discount, .storeservicename, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
        $('.amount, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { checkAvail(this); });
        $('.tax, .svat', lastRow).blur(function () { updateTotal(); });
        commaInputs();
        monetaryKeys();
        setTimeout(function () {
            $("#tableItems tr:last .storeservicename").focus();
        }, 10);
        linkClick();
        autoPercentSign();
        $('.salesmancommission').blur(function () { updateTotal(); });


    }
    function removeRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        $('#a_' + id).val("");//DeliverAmount
        $('#p_' + id).val("");//price
        $('#bp_' + id).val(0); // basePrice
        $('#cp_' + id).val(0); // consumerPrice
        $('#se_' + id).val(""); // StoreServiceName
        $('#sid_' + id).val(-1); // StoreServiceID
        $('#prf_' + id).val(0); // Profit
        $('#smc_' + id).val(0); //salesmancomission
        $('#d_' + id).val(0);  // discount
        $('#tax_' + id).val(0);  //tax
        $('#sv_' + id).val(0);  //single vat
        $('#t_' + id).val(0); // totalPrice
        $('#bpt_' + id).val(0);// tbp
        $('#guc_' + id).val(0);// graterunitcontext
        $('#muc_' + id).val(0);// middleunitcontext
        // $who.parent().parent().parent().parent().find(':input').val("");
        updateTotal();
        $who.parent().parent().parent().parent().find(':input').removeClass();
        $who.parent().parent().parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    function doMore() {

        function removePartner($who) {
            var id = $who.attr('id'); // rc_1
            id = id.substring(3); // rc_1  -->  1
            $('#pn_' + id).val("");
            $('#pn_' + id).next().val(-1);
            $who.parent().parent().hide();
            $who.parent().parent().find(':input').removeClass();
        }
        $('.remove').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRow(element);
            }, Lang.ConfirmDelete);
        });
        $('.removepartner').click(function () {
            removePartner($(this));
        });


        $('.add').unbind().click(function () {
            addRowEvent(null)
        });
        $('.addPartner').click(function () {
            var table = $('#tablePartners');
            $('tr:last', table).after(addPartner(null));
            var lastRow = $('tr:last', table);
            $('.removepartner', lastRow).click(function () {
                removePartner($(this));
            });
            autoComplete('Personnel', 'personnelaccauto', "#tablePartners tr:last .partnername", "#justfurfun"
                , autoPostPack1
                , function (data, i, n, value) {
                    return data[1];
                });
        });
        insertValidation();
        monetaryInputsSet(null, '#FactorDate');
        commaInputs();
        percentInputsSet();
        $('#newCheck').click(function () {
            var oldID = _Context.id;
            function showcallback(v, m, f) {
                if (v == 'OK') {
                    generalOKScalar(v, m, f, 'checkupdate', 'checkinsert', 'Checks', '#subDetailForm');
                    if (!_Context.success)
                        return false;
                    $('#CheckName').val(f.Serial);
                    $('#CheckPrice').val(numberWithCommasOrNull(toFloat_New(f.Amount, 0)));
                    autoSumOnComplexPayMethod();
                    $('#CheckID').val(_Context.resultID);
                }
                _Context.id = oldID;
            }
            _Context.id = -1;
            var _url = 'get.aspx?op=GetHtml&table=Checks&qd=check&id=-1&PersonnelName=' + encodeURIComponent($('#BuyerName').val())
                + "&PersonnelID=" + $('#BuyerID').val()
                + "&VisitorName=" + encodeURIComponent($('#VisitorName').val()) + "&VisitorID=" + $('#VisitorID').val()
                + "&FromStoreDraft=1&Amount=" + fromMonetary($('#OwedPrice').val(), null) + appendTime();
            //alert(_url);
            showPopup(_url, showcallback, getButtons());
        });

        $('#CalculateRewards').click(function () {
            clearInterval(calculateRewardsInterval);
            var title = '', final = 0, totalPrice = 0;
            $('.source').each(function (index, value) {
                if ($(value).val() == 1) {
                    var id = $(this).attr('id'); // s_1
                    id = id.substring(2); // s_1  -->  1
                    var elem = $('#r_' + id);
                    removeRow(elem);
                }
            });
            offerDiscount = 0;
            payAllowDays = 0;
            offerCash = 0;
            offercheck1 = 0;
            offercheck2 = 0;
            offerbank = 0;

            fillTable("get.aspx?op=GetXml&qd=calculaterewards&StoreDraftID=" + mID, '#tableItems', addRow);
            disableKeydownOnLastInputByName('SingleVAT');
            bindSaleType();
            $('.saletype').each(function () {
                var elm = $(this);
                if (elm.val() == '') {
                    setDefault('SaleType', 'defaultsaletype', this, elm.next());
                    elm.next().next().val(3); // salttypetype
                    elm.next().next().next().val(1); // isdefault
                }
            });
            labelCheckBox();
            saleTypeShow();
            itemCommentCheckBox();
            showCodeCheckBox();

            $('.remove').click(function () {
                var element = $(this);
                doConfirm(function () {
                    removeRow(element);
                }, Lang.ConfirmDelete);
            });

            $('#OfferDiscount').val(numberWithCommas(offerDiscount));

            $('#OfferCashDiscount').val(offerCash);
            $('#OfferCheck1Discount').val(offercheck1);
            $('#OfferCheck2Discount').val(offercheck2);
            $('#OfferBankDiscount').val(offerbank);


            final = toFloat($('#Total').val(), 0);
            totalPrice = toFloat($('#TotalPrice').val(), 0);

            title = Lang.PayMethodCash + ': ' + numberWithCommas(final - toMonetary(offerCash)) + ' ' + Lang.PayMethodCheck1 + ': ' + numberWithCommas(final - toMonetary(offercheck1))
                + ' ' + Lang.PayMethodCheck2 + ': ' + numberWithCommas(final - toMonetary(offercheck2)) + ' ' + Lang.PayMethodBank + ': ' + numberWithCommas(final - toMonetary(offerbank));
            $('#CalculateRewards').attr('title', title);

            if (saleType != 1 && saleType != 2) {
                $('#OfferCashPrice').val(totalPrice - toMonetary(offerCash));
                $('#OfferCheck1Price').val(totalPrice - toMonetary(offercheck1));
                $('#OfferCheck2Price').val(totalPrice - toMonetary(offercheck2));
                $('#OfferBankPrice').val(totalPrice - toMonetary(offerbank));
            }
            commaInputs();
            updateTotal();
            $('#PayAllowedDays').val(payAllowDays);
            if (payAllowDays) {
                var PDate = getServerValue('calcstoredraftpaydate', 'StoreDraft', 'PayAllowDays=' + payAllowDays + '&StoreDraftID=' + mID);
                $('#PayDate').val(PDate);
            }

        });

        updateTotal();
        if (storeMode) {
            $('.acc').hide();
            disableKeydownOnLastInputByName('DeliveredAmount');
        }
        linkClick();
    }

    if (mID > 0) {
        //uploadify('#ChooseFile',
        //    '#FileName',
        //    '#StartUpload',
        //    'workflow/storedraft/' + mID,
        //    function(fileName) {
        //        $('#FileNameDisplay').html(fileName);
        //    });
        var path = "workflow/storedraft/" + mID;
        setFile("#FileName", path);
        var imageUpload = $('#ImageUpload');
        FileUploadEvents(imageUpload, path, false, false);
        $('#workflowtasks').html(showWorkflowTasks(mID, WorkflowTypeEnum.StoreDraft));
    } else {
        $('.transDiv').hide();
        $('.add').first().click();
        setTimeout(function () {
            $("#BuyerName").focus();
        }, 10);
    }

    $(".collapsbtn").click(function () {
        if ($(this).html().search('glyphicon-collapse-down') > -1) {
            $(this).find('span').remove();
            $(this).html('<span class="glyphicon glyphicon-collapse-up"></span> ' + $(this).html());
        }
        else {
            $(this).find('span').remove();
            $(this).html('<span class="glyphicon glyphicon-collapse-down"></span> ' + $(this).html());
        }
    });

    key.unbind("f10");
    key("f10", function () {
        var focused = $(':focus');
        focused.blur();
        if ($('#sendToCard').is(":visible") && !$('#sendToCard').attr('disabled')) {
            $('#sendToCard').attr('disabled', true);
            $('#sendToCard').click();
        }
        return false;
    });

    $('#sendToCard').click(function () {
        $('#sendToCard').attr('disabled', true)
        var posType = $('#SelectedPosType').val();
        var posId = $('#SelectedPosID').val();

        if (toInt(posId, 0) <= 0) {
            Growl.Error(Lang.ChoosePos, 3000);
            $('#SelectedPosName').focus();
            return false;
        }
        var payMethod = $("#PayMethod").val();
        var amount = 0;
        if (payMethod == '4') {
            amount = $('#Total').val().replace(/,/g, "");
        }
        else if (payMethod == '3') {
            amount = $("#BankPrice").val().replace(/,/g, "");
        }

        var pcPosCoefficient = toFloat(getSettings("PcPosCoefficient"), 0);
        if (pcPosCoefficient > 0)
            amount = amount * pcPosCoefficient;

        //  var pos = "topPos.htm";
        //if (posType == 1 || posType == 4 || posType == 5 || posType == 2 || posType == 6) { // parsian || irankish || pasargad || saman || sadad
            //pos = "pos.htm";
            handelPosRequest(posType, posId, amount, 0);
         //   return false;
        //}
        //if (posType == 2) {
        //    //pos = "pos.htm";
        //    handelPosRequest(posType, posId, amount);
        //    return false;
        //}
        //else if (posType == 3) {
        //    handelBehPardakht(amount);
        //    return false;
        //}
        //else if (posType == 4) {
        //    handelPosRequest(posType, posId, amount);
        //    return false;
        //}
        //else if (posType == 5) {
        //    handelPosRequest(posType, posId, amount);
        //    return false;
        //}

        //window.open("./views/" + pos, "popupWindow", "width=400, height=200, scrollbars=yes");
        return false;
    });
    // -----------------------------------


    function handelBehPardakht(amount) {

        var invocation = new XMLHttpRequest();
        var url = 'http://localhost:1024/bpmpospc/service';

        var body = '{"ServiceCode" :"1","Amount":"' + amount + '"}';

        if (invocation) {
            invocation.open('POST', url, true);
            invocation.setRequestHeader('X-PINGARUNER', 'pingpong');
            invocation.setRequestHeader('Content-Type', 'application/json');
            invocation.onreadystatechange = function () {
                if (invocation.readyState == "4") {
                    if (invocation.status == "200") {
                        $('#sendToCard').attr('disabled', false)
                        var response = $.parseJSON(invocation.responseText);
                        var rCode = toInt(response['ReasonCode'], 0);
                        var rnCode = toInt(response['ReturnCode'], 0);
                        switch (rCode) {
                            case 0: {
                                if (rnCode == 100)
                                    Growl.Notice(Lang.Success, 4000);
                                else
                                    Growl.Error(Lang.Failed + " (" + rCode + ")", 4000);
                                break;
                            }
                            case 55: {
                                Growl.Error(Lang.CardPassIncorrect, 4000);
                                break;
                            }
                            default: {
                                Growl.Error(Lang.Failed + " (" + rCode + ")", 4000);
                                break;
                            }
                        }

                    }
                    else {
                        Growl.Error("Invocation Errors Occured " + invocation.readyState + " and the status is " + invocation.status, 4000);
                    }
                }
                //else {
                //    Growl.Error("currently the application is at" + invocation.readyState, 30000);
                //}

            };
            invocation.send(body);
        }
        else {
            Growl.Error("No Invocation TookPlace At All", 3000);
        }

    }


    function updateSumDetail() {
        $('#SumDetail').text(Lang.TotalS + ": " + $('#Total').val() + " " + Lang.TotalDiscount + ": " + $('#TotalDiscount').val()
            + " " + Lang.PayMethod + ": " + $('#PayMethod option:selected').text());
    }

    // Check access for finalized factors:
    if ($('#WorkflowStatus').val() == 1) {
        if (hasAccess("sales", "storedraft", "price") && hasAccess("sales", "storedraft", "count")) {
            // it can do everything: add / delete / edit
        }
        else {
            // it can not do add or delete
            // it can not change price
            $('.add').remove();
            $('.remove').remove();
            if (!hasAccess("sales", "storedraft", "count")) {
                // it can change amount
                $('.amount').attr('readonly', true);
                $('.littleunitamount').attr('readonly', true);
                $('.middleunitamount').attr('readonly', true);
                $('.greaterunitamount').attr('readonly', true);
            }
            if (!hasAccess("sales", "storedraft", "price")) {
                // it can change amount
                $('.price').attr('readonly', true);
            }
            //else {
            //    // it can do nothing
            //    $('.add').remove();
            //    $('.remove').remove();
            //    $('.price').attr('readonly', true);
            //    $('.amount').attr('readonly', true);
            //    $('.unitname').attr('readonly', true);
            //}
        }
    }

    $('#VisitorName').focus();

    $("#ManualUnitCurrencyConverterEdit").click(function () {
        $('.manualunitcurrencyconvertertd').toggleClass('hidden');

        if ($('#ManualUnitCurrencyConverterTd').hasClass('hidden')) {
            $('.otherunits').removeClass('hidden');
        } else
        {
            $('.otherunits').addClass('hidden');
        }
    });

    if (_Context.autoSave && _Context.pendingAddRowState == 2) {
        $('.add').click();
        _Context.pendingAddRowState = 0;
    }
    //Growl.Notice(Lang.autoSumOnComplexPayMethodMsg, 4000);

    if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 2 || defaultUnit == 3)) {
        $('.greaterunitamountworth').blur(function () {
            updateSalePrice($(this));
        });
    }
    function updateSalePrice(was) {
        var id = $(was).attr('id');
        if (id)
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        if (toInt(id, -1) >= 0) {
            var guaworth = toFloat($('#guaworth_' + id).val(), 0);
            var guc = toFloat($('#guc_' + id).val(), 0);
            $('#p_' + id).val((guaworth / guc).toFixed(0));
            updatePrice(was);
        }
    }

    if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 1 || defaultUnit == 3)) {
        $('.middleunitamountworth').blur(function () {
            updateSalePrice2($(this));
        });
    }
    function updateSalePrice2(was) {
        var id = $(was).attr('id');
        if (id)
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        if (toInt(id, -1) >= 0) {
            var muaworth = toFloat($('#muaworth_' + id).val(), 0);
            var muc = toFloat($('#muc_' + id).val(), 0);
            $('#p_' + id).val((muaworth / muc).toFixed(0));
            updatePrice(was);
        }
    };

    $('#BarcodePrint').click(function () {
        if (mID > 0) {
            var ok = getServerValue('storedraftitembarcodeprint', 'BarCodePrint', '&StoreDraftID=' + mID);
            if (toInt(ok, 0) === 1) {
                alert(Lang.BarcodeSucces);
            } else {
                Growl.Error(Lang.Error);
            }
        } else {
            Growl.Error(Lang.PlaseSaveIt);
        }
    });

    if (_options.viewController == interfaceEnum.TaxPayer) //taxpayer
    {
        $('.not_taxpayer').hide();
    }

}