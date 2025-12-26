/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-11: combined with salesinvoice
    92-10-30: file created
*/
function view_goldstoredraft() {
    var showWorthBasedOnGreaterUnit = toInt(getSettings("WorthBasedOnGreaterUnit"), 0);
    var noAccessToDiscount = hasAccess("sales", "storedraft", "no_access_to_discount") && !_Context.isAdmin;
    var defaultUnit = toInt(getSettings("DefaultUnit"), 0);
    // var storeMode = $.urlParam('menu') != 'accountinga';
    var storeMode = false;
    storeMode = storeMode || $.urlParam('menu') == 'storea';

    $('.restaurant').addClass('hidden');
    makeChosen();
    // Give the grid more vertical space in popup to show more rows
    $('#detailForm .yscroll.compact.detail').css({'max-height': '54vh', 'min-height': '15vh' });

    $("#tableItems").smartTable();
    $("#tablePartners").smartTable();
    var pagetitle = 'SalesInvoice';
    if (!$('#WorkflowStatus').attr('v')) {
        pagetitle = 'PerSalesInvoice';
    };
    replacePrintButton({
        primary: {
            text: Lang.Print + '-' + Lang.CateringFormat + ' F8',
            href: '',//Router.Generate("print-storedraft",
            //{ params: { ids: _Context.id, title: pagetitle }, query: { print: "true", report: 'catering' } }),
            type: -1,
            mode: -1,
            id: -1,
            class: 'pos80c'
        },
        other: [
            {
                text: Lang.OfficialFormat,
                href: Router.Generate("print-storedraft", { params: { ids: _Context.id, title: pagetitle }, query: { print: "true" } }),
                type: 6,
                mode: 2,
                id: _Context.id
            },
            {
                text: Lang.SimpleFormat + '_' + Lang.Horizontal,
                href: Router.Generate("print-storedraft", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'simple_h', print: "true" } })
                , type: 6, mode: 0, id: _Context.id
            },
            {
                text: Lang.SimpleFormat,
                href: Router.Generate("print-storedraft", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'simple', print: "true" } })
                , type: 6, mode: 2, id: _Context.id
            },
            {
                text: Lang.SimpleFormat2,
                href: Router.Generate("print-storedraft", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'simple2', print: "true" } })
                , type: 6, mode: 0, id: _Context.id
            },
            {
                text: Lang.SimpleFormat3,
                href: Router.Generate("print-storedraft", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'simple3', print: "true" } })
                , type: 6, mode: 0, id: _Context.id
            },

            {
                text: Lang.PayCode,
                href: Router.Generate("print-storedraft", { params: { ids: _Context.id, title: Lang.PayCode }, query: { report: 'PayCode', print: "true" } })
                , type: 6, mode: 1, id: _Context.id
            }
            //,{
            //    text: Lang.DrugStoreCateringFormatWithRemain,
            //    href: ''//Router.Generate("print-storedraft", { params: { ids: _Context.id, title: Lang.DrugStoreCateringFormatWithRemain }, query: { report: 'DrugStoreCateringFormatWithRemain', print: "true" } })
            //    , type: -1
            //    , mode: -1
            //    , id: -1
            //    , class: 'pos80c_withremain'
            //}
        ]
    });

    key.unbind("f8")
    key("f8", function () {
        var focused = $(':focus');
        focused.blur();
        sendPrintRequest();
        return false;
    });
    $('.pos80c').click(function () {
        event.preventDefault();
        var focused = $(':focus');
        focused.blur();
        sendPrintRequest();
    })

    var cnt = 0, cnt1 = 0, mID = -1, mTreePathWasEmpty = true, DiscountPercent = offerDiscount = payAllowDays = '', fromTempBtn = false, isTemp = false
        , defaultSaleTypeId = 0, checkBarcodeLength = 1;

    checkBarcodeLength = toInt(getSettings('CheckBarcodeLength'), 1);

    defaultSaleTypeId = toInt(getServerValue('getdefaultsaletypeid', 'SaleType'), 0);
    var printerIP = getSettings('PrinterIP') === null ? 'localhost' : getSettings('PrinterIP').trim().length > 0 ? getSettings('PrinterIP').trim() : 'localhost';
    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumDiscount = 0, sumWage = 0, sumWorkPermit = 0, sumSellerProfit = 0, sumTax = 0;
        $('.total').each(function (index, value) {
            sumPrice += toFloat_New($(value).val(), 0);
        });
        $('.wage').each(function (index, value) {
            sumWage += toFloat_New($(value).val(), 0);
        });
        $('.workpermit').each(function (index, value) {
            sumWorkPermit += toFloat_New($(value).val(), 0);
        });
        $('.sellerprofit').each(function (index, value) {
            sumSellerProfit += toFloat_New($(value).val(), 0);
        });
        $('.taxamount').each(function (index, value) {
            sumTax += toFloat_New($(value).val(), 0);
        });
        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });
        $('.discount').each(function (index, value) {
            if ($(value).val().indexOf('%') >= 0) {
                var id = $(value).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var total = toFloat_New($('#t_' + id).val(), 0); // total
                sumDiscount += Math.round(toFloat_New(toFloat_New($(value).val().replace('%', ''), 0) * total / 100, 0));
            }
            else
                sumDiscount += toFloat_New($(value).val(), 0);
        });
        //$('.salesmancommission').each(function (index, value) {
        //    var id = $(value).attr('id');
        //    id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        //    var total = toFloat($('#t_' + id).val(), 0); // total
        //});
        $('#TotalPrice').val(sumPrice.toFixed(_Context.decimalPoints));
        $('#TotalWage').val(sumWage.toFixed(_Context.decimalPoints));
        $('#TotalWorkPermit').val(sumWorkPermit.toFixed(_Context.decimalPoints));
        $('#TotalSellerProfit').val(sumSellerProfit.toFixed(_Context.decimalPoints));
        $('#TotalTax').val(sumTax.toFixed(_Context.decimalPoints));
        $('#TotalAmount').val(sumAmount);
        var factorTotalDiscount = $('#FactorTotalDiscount').val();
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = Math.round(toFloat_New(toFloat_New(factorTotalDiscount.replace('%', ''), 0) * (toFloat($('#TotalPrice').val(), 0) - sumDiscount) / 100, 0)); // factortotaldiscount
        }
        factorTotalDiscount = toFloat_New(factorTotalDiscount, 0);
        $('#TotalDiscount').val((sumDiscount + factorTotalDiscount).toFixed(_Context.decimalPoints));
        updateFormTotal();
        updateSumProfit();
    }
    function updateFormTotal() {
        var total = toFloat_New($('#TotalPrice').val(), 0) + toFloat_New($('#TotalWage').val(), 0) + toFloat_New($('#TotalWorkPermit').val(), 0)
            + toFloat_New($('#TotalSellerProfit').val(), 0) + toFloat_New($('#TotalTax').val(), 0) - toFloat_New($('#TotalDiscount').val(), 0);

        $('#Total').val(total.toFixed(_Context.decimalPoints));
        autoSumOnComplexPayMethod();
        commaInputsSet();
        checkCredit();
    }
    function updateSumProfit() {
        var table = $("#tableItems");
        var profit = 0;
        var discount = toFloat($('#TotalDiscount').val(), 0);
        // var pursant = toFloat($('#Pursant').val(), 0);
        $('tr .storeserviceid', table).each(function () {
            var id = $(this).attr('id');
            id = id.substring(4);
            var num = toFloat($('#a_' + id).val(), 0) * toFloat($('#ucc_' + id).val(), 1);
            profit += ((num * toFloat($('#p_' + id).val(), 0)) - (num * toFloat($('#bp_' + id).val(), 0)));
        });
        profit = profit - discount;//+ pursant);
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
    function updatePrice(was) {
        var id = $(was).attr('id');
        var price = 0;
        var amount = 0;
        var unitCarrency = 1;

        var totalPrice = 0;
        var wagePercent = 0;
        var wage = 0;
        var sellerProfitPercent = 0;
        var sellerProfit = 0;
        var discount = 0;
        var workPermit = 0;
        var tax = 0;
        var othertax = 0;
        var settingTax = toFloat(getSettingTax(), 0);

        if (id) {
            id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
            price = $('#p_' + id).val();
            amount = $('#a_' + id).val();
            unitCarrency = toFloat($('#ucc_' + id).val(), 1);

            price = toFloat_New($('#p_' + id).val(), 0);
            amount = toFloat($('#a_' + id).val(), 0);
            unitCarrency = toFloat($('#ucc_' + id).val(), 1);
            totalPrice = price * amount * unitCarrency;
            $('#t_' + id).val(totalPrice.toFixed(_Context.decimalPoints)); // total
            wagePercent = toFloat($('#wp_' + id).val(), 0);
            wage = totalPrice * wagePercent / 100;
            $('#w_' + id).val(numberWithCommas(wage.toFixed(_Context.decimalPoints))); // wage
            sellerProfitPercent = toFloat($('#spp_' + id).val(), 0);
            sellerProfit = (wage + totalPrice) * sellerProfitPercent / 100;
            $('#sp_' + id).val(numberWithCommas(sellerProfit.toFixed(_Context.decimalPoints))); // sellerProfit
            workPermit = toFloat($('#wpt_' + id).val(), 0); //WorkPermit

            if ($('#d_' + id).val().indexOf('%') >= 0) {
                discount += toFloat_New(toFloat_New($('#d_' + id).val().replace('%', ''), 0) * (totalPrice + wage + sellerProfit + workPermit) / 100, 0);
            }
            else
                discount += toFloat_New($('#d_' + id).val(), 0);

            $('#ad_' + id).val(((totalPrice + wage + sellerProfit + workPermit) - discount).toFixed(_Context.decimalPoints)); // sellerProfit

            othertax = toInt((wage + sellerProfit + workPermit) * settingTax / 100, 0);
            tax = toInt(toFloat($('#ta_' + id).val(), 0) / 100 * totalPrice, 0);
            $('#taa_' + id).val(numberWithCommas(tax + othertax)); //tax

            $('#ifp_' + id).val(((totalPrice + wage + sellerProfit + workPermit + (tax + othertax)) - discount).toFixed(_Context.decimalPoints)); // sellerProfit


            if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 2 || defaultUnit == 3)) {
                $('#guaworth_' + id).val((toFloat_New($('#p_' + id).val(), 0) * toFloat_New($('#guc_' + id).val(), 0)).toFixed(_Context.decimalPoints));
            }
            if (showWorthBasedOnGreaterUnit == 1 && (defaultUnit == 1 || defaultUnit == 3)) {
                $('#muaworth_' + id).val((toFloat_New($('#p_' + id).val(), 0) * toFloat_New($('#muc_' + id).val(), 0)).toFixed(_Context.decimalPoints));
            }
        } else {
            $('.total').each(function () {
                id = -1;
                price = 0;
                amount = 0;
                unitCarrency = 1;
                totalPrice = 0;
                wagePercent = 0;
                wage = 0
                sellerProfitPercent = 0;
                sellerProfit = 0;
                discount = 0;
                workPermit = 0;
                tax = 0;
                othertax = 0;

                id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                if (id >= 0) {
                    price = toFloat_New($('#p_' + id).val(), 0);
                    amount = toFloat($('#a_' + id).val(), 0);
                    unitCarrency = toFloat($('#ucc_' + id).val(), 1);
                    totalPrice = price * amount * unitCarrency;
                    $('#t_' + id).val(totalPrice.toFixed(_Context.decimalPoints)); // total
                    wagePercent = toFloat($('#wp_' + id).val(), 0);
                    wage = totalPrice * wagePercent / 100;
                    $('#w_' + id).val(numberWithCommas(wage.toFixed(_Context.decimalPoints))); // wage
                    sellerProfitPercent = toFloat($('#spp_' + id).val(), 0);
                    sellerProfit = (wage + totalPrice) * sellerProfitPercent / 100;
                    $('#sp_' + id).val(numberWithCommas(sellerProfit.toFixed(_Context.decimalPoints))); // sellerProfit
                    workPermit = toFloat($('#wpt_' + id).val(), 0); //WorkPermit

                    if ($('#d_' + id).val().indexOf('%') >= 0) {
                        discount += toFloat_New(toFloat_New($('#d_' + id).val().replace('%', ''), 0) * (totalPrice + wage + sellerProfit + workPermit) / 100, 0);
                    }
                    else
                        discount += toFloat_New($('#d_' + id).val(), 0);

                    $('#ad_' + id).val(((totalPrice + wage + sellerProfit + workPermit) - discount).toFixed(_Context.decimalPoints)); // sellerProfit

                    othertax = toInt((wage + sellerProfit + workPermit) * settingTax / 100, 0);
                    tax = toInt(toFloat($('#ta_' + id).val(), 0) / 100 * totalPrice, 0);
                    $('#taa_' + id).val(numberWithCommas(tax + othertax)); //tax

                    $('#ifp_' + id).val(((totalPrice + wage + sellerProfit + workPermit + (tax + othertax)) - discount).toFixed(_Context.decimalPoints)); // sellerProfit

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
                            // Growl.Error(Lang.NoEnoughSupply + '     ' + Lang.ServiceAllowedAmount + avail, 2000);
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
                            addClick(node);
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
                    // Growl.Error(Lang.buyPriceIsGreaterThanSalePrice, 2000);
                    //alert(Lang.buyPriceIsGreaterThanSalePrice);
                } else if (servicePriceMsg == 2) {
                    // $('#se_' + id).focus();
                    $('#p_' + id).attr('style', 'background-color:red');
                    //Growl.Error(Lang.buyPriceIsGreaterThanSalePrice, 2000);
                    // $('#p_' + id).val(0);
                    $('#a_' + id).val(0);
                    $('#se_' + id).val('');
                    $('#sid_' + id).val('');
                    $.ionSound.play("bell_ring");
                    //$('#a_' + id).blur();
                    updatePrice(was);
                    setTimeout(function () {
                        $('#se_' + id).focus();
                    },
                        20);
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
                        setTimeout(function () {
                            $(me).focus();
                        }, 10);
                    }
            }
        });
    }

    function accessAutoCompletes() {
        autoCompleteNew({
            table: 'Stores',
            qd: 'storeauto',
            textInput: "#StoreName",
            hiddenInput: "#StoreID",
            postback: storeSelectPosback,
            allowNull: true
        });
        if (mID == -1) {
            if (!hasValuePositive($("#StoreID").val()))
                setDefault('Stores', 'firststoreornull', "#StoreName", "#StoreID", null
                    , 'get.aspx?op=Auto&table=Stores&qd=firststoreornull&DesiredEntryTaskID=' + toInt($('#DesiredEntryTaskID').val(), 0) + appendTime());
            $('#CheckPriceBorder').attr('value', 1);
        }
        else {
            if (!hasValuePositive($("#StoreID").val())) {
                $("#StoreID").val(0);
                $("#StoreName").val(Lang.Null);
            }
            // else {
            // if (toInt($('#WorkflowStatus').attr('v'), 0) == 1) {
            //$("#StoreName").unautocomplete();
            //$("#StoreName").attr('readonly', true);
            // }
            // }
        }
        if (!hasGeneralAccess("selectstore", generalSettings)) {
            $('#StoreName').unautocomplete();
            $('#StoreName').attr('readonly', 'readonly');
        }
    }
    var guaReadonly = "", muaReadonly, unitsAmount, saleTypeId;
    function addRow(node) {
        guaReadonly = "";
        muaReadonly = "";
        unitsAmount = "0-0-0";
        saleTypeId = defaultSaleTypeId;
        var row = '<tr>';
        if (node != null) {
            if (getNodeVal(node, "StoreServiceID") == '') {
                offerDiscount += toFloat(getNodeVal(node, "OfferDiscount", 0), 0);
                payAllowDays += toInt(getNodeVal(node, "PayAllowedDays", 0));
                return
            }
            else if (getNodeVal(node, "StoreServiceID") != '' && getNodeVal(node, "Source") == 1) {
                row = '<tr  style="background-color:orange">';
                //alert(getNodeVal(node, "Source"));
                // settingTax = 0;
                //settingVat = 0;
                //DiscountPercent = 0;
            }
            else if (getNodeVal(node, "Amount") < 0 && getNodeVal(node, "Source") != 1) {
                row = '<tr  style="background-color:red">';
            }
            if (getNodeVal(node, "UnitsAmount", 0) != '')
                unitsAmount = getNodeVal(node, "UnitsAmount", 0);
            if (toFloat(getNodeVal(node, "GreaterUnitContext", 0), 0) <= 1) {
                guaReadonly = 'readonly="readonly"';
            }

            if (toFloat(getNodeVal(node, "MiddleUnitContext", 0), 0) <= 1) {
                muaReadonly = 'readonly="readonly"';
            }
            if (toInt(getNodeVal(node, "SaleTypeID"), 0) > 0)
                saleTypeId = toInt(getNodeVal(node, "SaleTypeID"), 0);
        }


        row += '<td class="align-center row-number" data-th="' + Lang.Row + '">' + (cnt + 1) + '</td>'; // Row

        row += '<td data-th="' + Lang.CommodityName + '">' // CommodityName
            + '<div class="input-group input-group-sm">'
            + '<input type="hidden" class="storedraftitemid" id=sdi_' + cnt + ' name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="se_' + cnt + '" title="' + getNodeVal(node, "StoreServiceName") + '  ----->  ' + getNodeVal(node, "StoreName") + '" name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="storeservicename full-width   min-width-300 form-control input-sm minif' + cnt + '" />'
            + '<input type="hidden" id="sid_' + cnt + '"  name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceid" />'
            + '<input type="hidden" id="svid_' + cnt + '"  name="ServiceID" value="' + getNodeVal(node, "ServiceID") + '" class="serviceid" />'
            + '<input type="hidden" id="varid_' + cnt + '" name="ServiceVariateID" value="' + getNodeVal(node, "ServiceVariateID", 0) + '" class="ServiceVariateID" />'
            + '<input type="hidden" id="avial_' + cnt + '" name="Avail" value="' + getNodeVal(node, "Available", 0) + '" class="Avail" />';
        + '<span class="input-group-btn">'
            + '<input type="button" id="neuS_' + cnt + '" value="..."' + ((node !== null) ? 'disabled="disabled"' : '') + ' class="neuS btn btn-dark-grey input-sm" />'
            + '</span>'
            + '</div>'
            + '</td>'
            + '<input type="hidden" id="prevamount_' + cnt + '" name="PreviousAmount" value="' + getNodeVal(node, "PreviousAmount", 0) + '" class="previousamount" />'
            + '<input type="hidden" id="stid_' + cnt + '" name="SaleTypeID" value="' + saleTypeId + '" class="saletypeid" />'
            + '<input type="hidden" id="hrs_' + cnt + '" name="HasRelatedService" class="hasrelatedservice" />';

        row += '<td class="align-center" data-th="' + Lang.Units + '">' // Units
            + '<input type="text" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname min-width-30 form-control input-sm" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.Value + '" class="align-center">'// NumOrValue
            // + '<div class="input-group input-group-sm">'
            + '<input type="text" id="a_' + cnt + '" name="DeliveredAmount" value="' + getNodeVal(node, "DeliveredAmount", "0")
            + '" class="amount min-width-40  validate[custom[number],minif[0.0001]]  form-control input-sm align-center" />'
            //+ '<span class="input-group-addon no-left-border no-right-border">X</span>'
            + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="'
            + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="hidden form-control width-100-percent min-width-60 align-center" />'
            + '<input type="hidden" id="isv_' + cnt + '" name="IsVirtual" value="' + getNodeVal(node, "IsVirtual", 0) + '" class="isvirtual" />'
            //+ '</div>'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.Worth + '">' // Price
            + '<input type="text" id="p_' + cnt + '" name="Price" value="' + getNodeVal(node, "Price", 0) + '" class="price min-width-90 monetary validate[custom[integer]] form-control align-center input-sm" />'
            + '<input type="hidden" id="ar_' + cnt + '" name="Items" value="" class="narrow items" />'
            + '<input type="hidden" name="BasePrice" id="bp_' + cnt + '" value="' + getNodeVal(node, "BasePrice") + '" class="baseprice monetary comma" />'
            + '<input type="hidden" name="ConsumerPrice" id="cp_' + cnt + '" value="' + getNodeVal(node, "ConsumerPrice") + '" class="consumerprice monetary comma" />'
            + '<input type="hidden" name="Profit" id="prf_' + cnt + '" value="' + getNodeVal(node, "Profit") + '" class="monetary comma" />'
            + '<input type="hidden" name="PatientContribution" value="' + getNodeVal(node, "PatientContribution") + '" class="monetary comma" />'
            + '<input type="hidden" name="InsuranceContribution" value="' + getNodeVal(node, "InsuranceContribution") + '" class="monetary comma" />'
            + '</td>';

        //row += '<td class="acc" data-th="' + Lang.SalesManCommission + '">' // SalesManComission
        //+ '<div class="input-group input-group-sm">'
        //+ '<input type="text" id="smc_' + cnt + '" name="SalesManCommission" value="' + getNodeVal(node, "SalesManCommission", 0) + '" class=" salesmancommission form-control align-center" readonly="readonly" />'
        //+ '<span class="input-group-addon">%</span>'
        //+ '</span>'
        //+ '</td>';

        //row += '<td class="acc" data-th="' + Lang.BuyPrice + '">' // BuyPrice
        //+ '<input type="text" id="byp_' + cnt + '" name="BuyPrice" value="' + (getNodeVal(node, "BuyPrice", 0)) + '" class="buyprice monetary validate[custom[integer]] form-control input-sm align-center"  />'
        //+ '</td>';

        row += '<td class="acc" data-th="' + Lang.TotalPrice + '">' // TotalPrice
            + '<input type="text" id="t_' + cnt + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "DeliveredAmount", 0)).toFixed(_Context.decimalPoints) * getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="total monetary validate[custom[integer]] form-control input-sm align-center min-width-90" readonly="readonly" />'
            + '</td>';

        row += '<td data-th="' + Lang.Hire + '">' // Wage
            + '<div class="input-group input-group-sm">'
            + '<input type="text" name="WagePercent" id="wp_' + cnt + '"  value="' + getNodeVal(node, "WagePercent", 0) + '" class="wagepercent full-width  min-width-10 form-control input-sm" />'
            + '<span class="input-group-btn">'
            + '<input type="text" name="Wage" id="w_' + cnt + '" value="' + getNodeVal(node, "Wage", 0) + '" class="wage monetary full-width  min-width-90 form-control input-sm auto-calc-skip" readonly="readonly" tabindex="-1"/>'
            + '</span>'
            + '</div>'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.WorkPermit + '">' // WorkPermit
            + '<input type="text" id="wpt_' + cnt + '" name="WorkPermit" value="' + getNodeVal(node, "WorkPermit", 0) + '" class="workpermit monetary validate[custom[integer]] form-control input-sm align-center min-width-90" />'
            + '</td>';

        row += '<td data-th="' + Lang.SellerProfit + '">' // SellerProfit
            + '<div class="input-group input-group-sm">'
            + '<input type="text" name="SellerProfit" id="sp_' + cnt + '" value="' + getNodeVal(node, "SellerProfit", 0) + '" class="sellerprofit monetary full-width  min-width-90 form-control input-sm auto-calc-skip" readonly="readonly" tabindex="-1" /> '
            + '<span class="input-group-btn">'
            + '<input type="text" name="SellerProfit" id="sp_' + cnt + '" value="' + getNodeVal(node, "SellerProfit", 0) + '" class="sellerprofit monetary full-width  min-width-90 form-control input-sm"/>'
            + '</span>'
            + '</div>'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.Discount + '">' // Discount
            + '<input type="text" id="d_' + cnt + '" name="Discount" value="' + getNodeVal(node, "Discount", 0) + '"' + (noAccessToDiscount ? ' readonly="readonly" ' : '') + ' class="discount percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '<input type="hidden" class="source" id="s_' + cnt + '" name="Source" value="' + getNodeVal(node, "Source", 0) + '" />'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.AfterDiscount + '">' // AfterDiscount
            + '<input type="text" id="ad_' + cnt + '" value="' + getNodeVal(node, "AfterDiscount", 0) + '" class="afterdiscount monetary validate[custom[integer]] form-control input-sm align-center min-width-90" />'
            + '</td>';

        //row += '<td class="acc" data-th="' + Lang.Tax + '">' // Tax
        //    + '<input type="text" id="ta_' + cnt + '" name="Tax" value="' + getNodeVal(node, "Tax", 0) + '" class="tax percent monetary validate[custom[integer]] form-control input-sm align-center" />'
        //    + '</td>';

        row += '<td data-th="' + Lang.Tax + '">' // Tax
            + '<div class="input-group input-group-sm">'
            + '<input type="text" name="Tax"" id="ta_' + cnt + '"  value="' + (-1 * toFloat(getNodeVal(node, "Tax", 0), 0)) + '" class="tax monetary full-width  min-width-10 form-control input-sm" />'
            + '<span class="input-group-btn">'
            + '<input type="text" name="TaxAmount" id="taa_' + cnt + '" value="' + getNodeVal(node, "TaxAmount", 0) + '" class="taxamount monetary full-width  min-width-90 form-control input-sm"/>'
            + '</span>'
            + '</div>'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.FinalPrice + '">' // FinalPrice
            + '<input type="text" id="ifp_' + cnt + '" value="0" class="itemfinalprice monetary validate[custom[integer]] form-control input-sm align-center min-width-90" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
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
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removepartner">'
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
        $('.topics').hide();
        var method = toInt($('#PayMethod').val(), SalesInvoicePayMethodEnum.Cash);
        if (method != SalesInvoicePayMethodEnum.Check && method != SalesInvoicePayMethodEnum.Complex) {
            $('.newCheck').hide();
        }
        else {
            $('.newCheck').show();
        }

        $('.sendToCardDiv').hide();
        if (method == SalesInvoicePayMethodEnum.Bank || method == SalesInvoicePayMethodEnum.Complex) {
            $('.sendToCardDiv').show();
        }

        if (method == SalesInvoicePayMethodEnum.Complex) {
            $('#CheckPrice')
                .blur(function () {
                    if (toFloat($(this).val()) > 0) {
                        $('#CheckName').addClass('validate[required]');
                    } else {
                        $('#CheckName').removeClass('validate[required]');
                    }
                });

            //$('.newCheck').insertAfter('#CheckSel');
            $('.nocomplex').hide();
            $('.complex').show();
            $('.topics').show();
            $('#OweTopicTitle').removeClass('validate[required]');
            $("label[for = OweTopicTitle]").text(Lang.Bank);
            $('.complextemp').hide();
            $('.duetopic').hide();
            if (fromTempBtn) {
                $('#IsTemp').val('');
            }
            $('.complextemp').show();
            $('#CashPrice, #BankPrice, #CheckPrice, #OwedPrice').blur(function () {
                autoSumOnComplexPayMethod($(this));
            });
            autoSumOnComplexPayMethod();
        }
        else {
            $('.nocomplex').show();
            $('.complex').hide();
            $('.complextemp').hide();
            $('#OwedPrice').val(0);
            $('#CashPrice').val(0);
            $('#BankPrice').val(0);
            $('#CheckPrice').val(0);
        }
        if (method == SalesInvoicePayMethodEnum.Bank) {
            $('.topics').show();
            $("label[for = OweTopicTitle]").text(Lang.Bank);
            $('.duetopic').hide();
            if (fromTempBtn) {
                if (mID > 0)
                    $('#IsTemp').val('checked');
            }
        }
        if (method == SalesInvoicePayMethodEnum.Cash) {
            $('.topics').show();
            if (mID > 0 && fromTempBtn)
                $('#IsTemp').val('checked');
            $("label[for = OweTopicTitle]").text(Lang.Fund);
            $('.duetopic').hide();
        }
        if ((method == SalesInvoicePayMethodEnum.Other || method == SalesInvoicePayMethodEnum.Check) && fromTempBtn) {
            $('#IsTemp').val('');
        }
        // auto selected for shop mode
        setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'SaleTreePath');
        if (!storeMode && (foreChangeDefault || mID == -1 || mTreePathWasEmpty)) {
            // var method = $('#PayMethod').val();
            if (method == SalesInvoicePayMethodEnum.Cash) {
                // if (fromTempBtn) {
                $('#OweTopicCode,#OweTopicTitle').val('');
                $('#OweTopicTitle').unautocomplete();
                $('#OweTopicCode').unautocomplete();
                setDefaultByTitleTree('TreePath', 'laststoredraftduebyuser', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath'
                    , null, '&UserID=' + _Context.userID + '&PayMethod=' + SalesInvoicePayMethodEnum.Cash);
                autoComplete('Trees', 'treestypedauto', '#OweTopicTitle', '#OweTreePath', function (event, data, formatted) {
                    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                    var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                    if (hasChild || canHaveSubTree) {
                        if (hasChild)
                            alert(Lang.HasChild);
                        else
                            alert(Lang.HasSubTreeBut);
                    }
                }, formatTreePath, null, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=1' + appendTime());
                if (!$('#OweTreePath').val()) {
                    setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'FundTreePath');
                }
                // }
            }
            else if (method == SalesInvoicePayMethodEnum.Check) {
                $('#CheckName').removeClass('validate[required]');
                $('#CheckName').addClass('validate[required]');
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'CheckTreePath');
            }
            else if (method == SalesInvoicePayMethodEnum.Other)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'OweTreePath');
            else if (method == SalesInvoicePayMethodEnum.Bank || method == SalesInvoicePayMethodEnum.Complex) {
                $('#OweTopicCode,#OweTopicTitle').val('');
                //if (fromTempBtn) {
                $('#OweTopicTitle').unautocomplete();
                $('#OweTopicCode').unautocomplete();
                var selectedPcPosId = $('#SelectedPosID').val();
                if (toInt(selectedPcPosId, 0) > 0) {
                    var _autourl = 'get.aspx?op=Auto&table=PcPos&qd=getpcpostreepath&PcPosID=' + selectedPcPosId + appendTime();
                    var row = getServerValues(_autourl);
                    if (row) {
                        $('#OweTopicTitle').val(row[1]);
                        $('#OweTreePath').val(row[0]);
                    }
                }
                if ($('#OweTopicTitle').val() == '')
                    setDefaultByTitleTree('TreePath', 'laststoredraftduebyuser', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath'
                        , null, '&UserID=' + _Context.userID + '&PayMethod=' + SalesInvoicePayMethodEnum.Bank);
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

                $('#CashTopicCode,#CashTopicTitle').val('');
                $('#CashTopicTitle').unautocomplete();
                $('#CashTopicCode').unautocomplete();
                setDefaultByTitleTree('TreePath', 'laststoredraftduebyuser', '#CashTopicCode', '#CashTopicTitle', '#CashTreePath'
                    , null, '&UserID=' + _Context.userID + '&PayMethod=' + SalesInvoicePayMethodEnum.Cash);
                autoComplete('Trees', 'treestypedauto', '#CashTopicTitle', '#CashTreePath', function (event, data, formatted) {
                    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                    var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                    if (hasChild || canHaveSubTree) {
                        if (hasChild)
                            alert(Lang.HasChild);
                        else
                            alert(Lang.HasSubTreeBut);
                    }
                }, formatTreePath, null, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=1' + appendTime());

                if (!$('#OweTreePath').val()) {
                    setDefaultByTitleTree('TreePath', 'defaulttreesbanksauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'OweTreePath');
                }
                //  }
            }
        }

        if ((foreChangeDefault || mID == -1) && method == SalesInvoicePayMethodEnum.Complex) {
            if (!fromTempBtn) {
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CashTopicCode', '#CashTopicTitle', '#CashTreePath', 'FundTreePath');
            }
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', 'CheckTreePath');
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OwedTopicCode', '#OwedTopicTitle', '#OwedTreePath', 'OweTreePath');
        }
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
            var beginingOfScaleBarCode = getSettings('BeginingOfScaleBarCode');
            var weight = 0;
            var weightStr = "";
            if (beginingOfScaleBarCode != '' && barcode.startsWith(beginingOfScaleBarCode)) {
                if (barcode.length > 7) {
                    weightStr = barcode.substring(7, 12);
                    weight = ((toInt(weightStr.substring(0, 2), 0) * 1000) + toInt(weightStr.substring(2, 5), 0)) / 1000
                }
            }
            var varID = -1;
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
                }, 20)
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
            // $.ionSound.play("bell_ring");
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
                me.val(row[1]);  // + ' - ' + row[18] row[18] = ServiceVariate.VarTitle 
                setTimeout(function () {
                    $('.add').first().click();
                }, 20)
            }
        }
        return true;
    }

    function addClick(node) {
        var storeID = toInt($("#StoreID").val(), -1);
        //if (!hasValuePositive(storeID)) {
        //    alert(Lang.ChooseStore);
        //    return;
        //}

        var table = $("#tableItems");
        var lastRow = $('tr:last', table);
        if ($("#tableItems .amount").length > 0 && toInt($('.storedraftitemid', lastRow).val(), -1) === -1) {
            if (checkAvail($('.amount', lastRow), true) < 0 || checkgraterbuyprice($('.amount', lastRow)) < 0) {
                return false;
            };
        }
        if (insertStoreDraftWithBuyerOutBalance != 1) {
            if (!checkCredit()) {
                Growl.Error(Lang.LowCredit, 3000);
                $('.amount', lastRow).val(0);
                $('.amount', lastRow).blur();
                return false;
            }
        }
        $('tr:last', table).after(addRow(node));
        disableKeydownOnLastInputByName('Discount');
        Growl.Notice(Lang.RowAddedSuccessfully);
        lastRow = $('tr:last', table);
        if (storeMode)
            $('.acc').hide();

        $('.remove', lastRow).click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRow(element);
            }, Lang.ConfirmDelete);
        });

        setServiceAutoComplete();

        $(`.comment, .unitname, .saletype, .manualunitcurrencyconverter, .amount
        , .price, .salesmancommission, .total, .basepricetotal, .discount, .tax, .svat`, lastRow).blur(function () {
            checkExistsItem(this, 'id', '#sid_');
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


        //autoComplete('Units', 'unitsauto', "#tableItems tr:last .unitname", "#justfurfun", tableAutoPostPack, formatItemNameCode, null, null, 'get.aspx?op=Auto&table=Units&qd=unitsauto&UnitID=' + 7 + '&StoreServiceID=' + 131 + appendTime());
        $('.price', lastRow).blur(function () {
            checkgraterbuyprice($(this));
        });
        $('.price, .amount, .discount, .storeservicename, .unitname,.wage, .wagepercent, .workpermit, .sellerprofit, .sellerprofitpercent, .tax', lastRow).blur(function () { updatePrice(this); });
        $('.amount', lastRow).blur(function () { checkAvail(this); });

        // Prevent user interaction with auto-calculated (second) inputs: Wage and SellerProfit.
        // - No click focus
        // - No tab/enter focus (tabindex=-1)
        // - If focused programmatically, immediately jump to the next logical input.
        (function preventAutoCalcFocus() {
            const rowId = cnt - 1;
            const wage = $('#w_' + rowId);
            const sellerProfit = $('#sp_' + rowId);

            function disableFocus($el, getNextSelector) {
                $el.attr('readonly', 'readonly');
                $el.attr('tabindex', '-1');
                $el.addClass('auto-calc-skip');
                $el.css('pointer-events', 'none');
                $el.on('focus', function () {
                    const $next = $(getNextSelector());
                    if ($next.length) {
                        setTimeout(function () { $next.focus(); }, 0);
                    } else {
                        $(this).blur();
                    }
                });
            }

            // Wage (second field) -> jump to WorkPermit
            disableFocus(wage, function () { return '#wpt_' + rowId; });
            // SellerProfit (second field) -> jump to Discount
            disableFocus(sellerProfit, function () { return '#d_' + rowId; });
        })();

        commaInputs();
        monetaryKeys();
        //  alert($("#tableItems tr:last .storeservicename").attr('id'));
        setTimeout(function () {
            $("#tableItems tr:last .storeservicename").focus();
        }, 10);
    }


    function removeRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        $('#se_' + id).val(""); // StoreServiceName
        $('#sid_' + id).val(-1); // StoreServiceID
        $('#p_' + id).val("");
        $('#p_' + id).val(0);
        $('#bp_' + id).val(0); // basePrice
        $('#a_' + id).val("");//DeliverAmount
        $('#prf_' + id).val(0); // Profit
        // $('#smc_' + id).val(0); //salesmancomission
        $('#d_' + id).val(0);  // discount
        // $('#tax_' + id).val(0);  //tax
        //  $('#sv_' + id).val(0);  //single vat
        $('#t_' + id).val(0); // totalPrice
        $('#bpt_' + id).val(0);// tbp
        $('#guc_' + id).val(0);// graterunitcontext
        $('#muc_' + id).val(0);// middleunitcontext
        updateTotal();
        $who.parent().parent().hide();
        $who.parent().parent().find(':input').removeClass();
        Growl.Notice(Lang.DeletedSuccessfully);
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
        var buyerId = toInt($('#BuyerID').val(), -1);
        _Context.id = buyerId;
        var _url = 'get.aspx?op=GetHtml&table=Personnel&qd=person&id=' + buyerId + '&view=person' + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

    $('#FactorProfit').click(function () {
        $('#SumProfit').show();
    });

    function storedraftTypeChange(notChangeDefault) {
        updatePrice();
        var storeDraftType = toInt($('#StoreDraftType').val(), 0);
        if (storeDraftType == 0) {
            $('.notguildtrust').show();
            if (notChangeDefault) {
                PayMethodChange(false);
            }
            else {
                PayMethodChange(true);
            }

        }
        else if (storeDraftType == 2) {
            $('.notguildtrust').hide();
        }
        if (storeMode) {
            $('.acc').hide();
        }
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
            profit = numberWithCommas(toFloat((num * toFloat($('#p_' + rowid).val(), 0)) - (num * toFloat($('#bp_' + rowid).val(), 0)), 0));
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
            $('#a_' + id).val((gua * guc) + (mua * muc) + lua);
            updateTotal();
        }
    }

    function showBasketDetail(basketid) {
        var btns = {};
        btns[Lang.Close] = 'Cancel';
        var _url = 'get.aspx?op=GetHtml&table=Basket&view=basketdetail&BasketID=' + basketid + appendTime();
        showPopup(_url, null, btns, null, null);
    }

    function getSaleTypeDiscount(onStartUp) {
        var method = toInt($('#PayMethod').val(), SalesInvoicePayMethodEnum.Cash);
        var discount = 0;
        if (method == SalesInvoicePayMethodEnum.Bank) {
            discount = getServerValue('getsaletypediscountforshopstoredraft', 'SaleTypeDiscount', '&Type=4');
        } else if (method == SalesInvoicePayMethodEnum.Cash) {
            discount = getServerValue('getsaletypediscountforshopstoredraft', 'SaleTypeDiscount', '&Type=0');
        } else if (method == SalesInvoicePayMethodEnum.Check) {
            discount = getServerValue('getsaletypediscountforshopstoredraft', 'SaleTypeDiscount', '&Type=1');
        } else if (method == SalesInvoicePayMethodEnum.Check2) {
            discount = getServerValue('getsaletypediscountforshopstoredraft', 'SaleTypeDiscount', '&Type=5');
        }
        if (toFloat(discount) > 0) {
            if (onStartUp)
                $('#FactorTotalDiscount').val(-1 * discount);
            else
                $('#FactorTotalDiscount').val(discount + '%');
        }
        else {
            discount = getServerValue('getsaletypediscountforshopstoredraft', 'SaleTypeDiscount', '&Type=-1'); // if exists any discount because, is possible the user has entered discount manually
            if (toFloat(discount, 0) != 0)
                $('#FactorTotalDiscount').val(0);
        }
        updateTotal();
    }

    $('.basketdetail').click(function () {
        showBasketDetail(toInt($('#BasketID').val()));
    });

    //function colorRows() {
    //    // Avail
    //    $('#tableItems tr').each(function () {
    //        if ($('.Avail', this).length > 0) {
    //            var avail = toInt($('.Avail', this).val(), 0);
    //            if (avail <= 0)
    //                $('td', this).removeClass('invalid').addClass('invalid');
    //        }
    //    });
    //}
    // ------------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#MasterID').val(), -1);
    if (toInt($('#BasketID').val(), -1) > 0) {
        $('#BasketDetail').removeClass('hidden');
    }

    if (noAccessToDiscount)
        $('#FactorTotalDiscount').attr('readonly', 'readonly');

    var useCashR = toInt(getSettings("UseCashRegisters"), 0);
    if (useCashR >= 1) {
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
        key.unbind("f9")
        key("f9", function () {
            var focused = $(':focus');
            focused.blur();
            if ($(".jqibuttons .workflowbtn").length > 0)
                $(".jqibuttons .workflowbtn").first().click();
            return false;
        });

        document.getElementById("MainDiv").removeEventListener('keyup', doc_keyUp);
        document.getElementById("MainDiv").addEventListener('keyup', doc_keyUp);
        function doc_keyUp(e) {
            var key = e.key;
            if (key == "+") {
                //var focused = $(':focus');
                //focused.blur();
                runQuery('printloginsert', 'PrintLog', 'Mode=0&Type=6&OtherID=' + mID + '&ReadyToPrint=1');
                Growl.Notice(Lang.Success);
                if ($(".jqibuttons .workflowbtn").length > 0)
                    $(".jqibuttons .workflowbtn").first().click();
                return false;
            }
            //$('.printlog').first().parent().click();
        };
    }

    $('#Comments').focus();
    if ($('#FromTempBtn').val() == 'checked') {
        fromTempBtn = true;
    }
    if ($('#IsTemp').val() == 'checked') {
        isTemp = true;
    }
    var manualNoSerial = toInt(getSettings('ManualNoSerial'), 0);
    if (manualNoSerial <= 0) {
        $('#NOSerial').attr('readonly', 'readonly');
        if (mID <= 0) {
            $('#Comments').blur(function () {
                $('#NOSerial').val('');
            });
        }
    }
    tabify();
    if ($('#FromTempBtn').val() == 'checked' || $('#FromTempBtn').val() == 'checked') {
        $('#FactorTotalDiscount').attr('readonly', 'readonly');
    }
    if (fromTempBtn) {
        $('#IsTemp').val('checked');
        $('.personforprint').removeClass('hidden');
    }

    $('#SumProfit').focus(showProfitTooltip);
    $('#SumProfit').blur(function () {
        updateSumProfit();
        $('.alert-dismissable').remove();
    });

    var serviceRemainMsg = getSettings('ServiceRemainMsg');
    var servicePriceMsg = getSettings('ServicePriceMsg');
    var sellerBuyerNameValidtion = toInt(getSettings('SellerBuyerNameValidation'), 0);
    var insertStoreDraftWithBuyerOutBalance = toInt(getSettings('InsertStoreDraftWithBuyerOutBalance'), 0);
    var insertStoreDraftWithNegitiveServiceRemain = toInt(getSettings('InsertStoreDraftWithNegitiveServiceRemain'), 0);
    var isWarehouseTransfer = getServerValue('iswarehousetransfer', 'storedraft', '&StoreDraftID=' + mID);
    if (sellerBuyerNameValidtion == 1 && !storeMode && isWarehouseTransfer != 1) {
        $("#BuyerName").addClass('validate[required]');
    }
    // show factoreprofit just for admin
    //if (!hasGeneralAccess("storedraftprofit", generalSettings)) {
    //    $('#FactorProfitDiv').hide();
    //}

    var shopStoreDraftDefaultPayMethod = toInt(getSettings('ShopStoreDraftDefaultPayMethod'), 4);
    var cashOption = ' <option id="PayMethodShopCash" value="0">' + Lang.PayMethodCash + '</option>';
    var bankOption = ' <option id="PayMethodBank" value="4">' + Lang.PayMethodBank + '</option>';
    var checkOption = '<option value="1">' + Lang.Check + '</option>';
    var oweOption = '<option value="2">' + Lang.PayMethodOwe + '</option>';
    var complex = '<option value="3">' + Lang.PayMethodComplex + '</option>';

    var defaultPaymethod = cashOption;// + bankOption + checkOption + oweOption + complex;
    //if (shopStoreDraftDefaultPayMethod == 0)
    //    defaultPaymethod = cashOption + bankOption + checkOption + oweOption + complex;
    //else if (shopStoreDraftDefaultPayMethod == 1)
    //    defaultPaymethod = checkOption + bankOption + cashOption + oweOption + complex;
    //else if (shopStoreDraftDefaultPayMethod == 2)
    //    defaultPaymethod = oweOption + bankOption + cashOption + checkOption + complex;
    //else if (shopStoreDraftDefaultPayMethod == 3)
    //    defaultPaymethod = complex + bankOption + cashOption + checkOption + oweOption;
    $('#PayMethod').append(defaultPaymethod);

    setValue('#PayMethod');
    setValue('#StoreDraftType');

    if ($('#OweTopicTitle').val() != "") {
        mTreePathWasEmpty = false;
    }



    if (mID == -1) {
        $("#UserID").val(_Context.userID);
        setDefault('Personnel', 'defaultstoredraftperson', "#BuyerName", "#BuyerID");
        getSaleTypeDiscount(true);
    }

    var currentBuyerId = $("#BuyerID").val();
    $("#BuyerName").blur(function () {
        var newBuyerId = $('#BuyerID').val();
        _url = 'get.aspx?op=Auto&table=Personnel&qd=personneldetailauto&q=' + $('#BuyerID').val();
        detail = getServerValues(_url);
        if (detail && detail[3] > 0) {
            var percent = toFloat(detail[3], 0).toFixed(_Context.decimalPoints);
            alert(Lang.StoreDraftJsM1 + ' ' + percent + ' ' + Lang.StoreDraftJsM2);
            DiscountPercent = percent + '%';
        }
        else
            DiscountPercent = 0;
        if (DiscountPercent !== 0) {
            $('.discount').val(DiscountPercent);
        }

        // for reduce calling
        if (currentBuyerId !== newBuyerId) {
            setServiceAutoComplete();
            currentBuyerId = newBuyerId;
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
                            setTimeout(function () {
                                $(me).focus();
                            }, 10);
                        }
                }
            });
        }
    });

    key.unbind("ctrl+enter");
    $('#Comments').focus(function () {
        key("ctrl+enter", function () {
            $("#tableItems tr:last .storeservicename").focus();
            return false;
        });
    });


    setChecked('#CommentByBuyerName');
    setChecked('#NoPrintFactorDate');
    setValue("#WorkflowStatus");
    var workflow = toInt($('#WorkflowStatus').val(), 0);
    if (workflow === 1)
        $('.DesiredDocNo').hide();

    // do not allow common to temp

    var method = toInt($('#PayMethod').val(), SalesInvoicePayMethodEnum.Cash);

    if (mID > 0 &&
        fromTempBtn &&
        (SalesInvoicePayMethodEnum.Check === method ||
            SalesInvoicePayMethodEnum.Check2 === method ||
            SalesInvoicePayMethodEnum.Other === method ||
            SalesInvoicePayMethodEnum.Complex === method) &&
        workflow === 1 && !isTemp) {
        $('#PayMethodShopCash').attr('disabled', 'disabled');
        $('#PayMethodBank').attr('disabled', 'disabled');
    }

    if ($("#TotalAmount").val() == '')
        $("#TotalAmount").val(0);
    if ($("#TotalDiscount").val() == '')
        $("#TotalDiscount").val(0);
    if ($("#TotalPrice").val() == '')
        $("#TotalPrice").val(0);
    if ($("#FactorDate").val() == '')
        $("#FactorDate").val(_Context.today);


    dateSelect('.dateSelect');

    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#DesiredDocNo', '#DesiredDocNo', null, formatDocumentAccounting, formatDocumentAccountingResultNew);

    autoCompleteTreePath2('#OweTopicCode', '#OweTopicTitle', '#OweTreePath', '#OweSel');
    autoCompleteTreePath2('#DueTopicCode', '#DueTopicTitle', '#DueTreePath', '#DueSel');
    //autoCompleteTreePath('#DueTreePathName', '#DueTreePath', '#DueSel');
    autoCompleteTreePath2('#CashTopicCode', '#CashTopicTitle', '#CashTreePath', '#CashSel');
    autoCompleteTreePath2('#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', '#CheckSel');
    autoCompleteTreePath2('#OwedTopicCode', '#OwedTopicTitle', '#OwedTreePath', '#OwedSel');


    accessAutoCompletes();

    setDefault('StoreDraft', 'laststoredraftdue', "#DueTreePathName", "#DueTreePath");
    //if (!storeMode) {
    //    showPersonBook('#BuyerID', true, true);
    //}
    autoComplete('Personnel', 'visitorauto', '#VisitorName', '#VisitorID', null
        , function (data, i, n, value) {
            //$('#SellerID').val('');
            return formatPersonnelItem(data);
        });
    // -------------- +++++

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


    // checkAuto();
    // DetailForm
    $('.print').hide();
    fillTable("get.aspx?op=GetXml&qd=storedraftitem&StoreDraftID=" + mID, '#tableItems', addRow);
    $(`.comment, .unitname, .saletype, .manualunitcurrencyconverter
        , .amount, .price, .salesmancommission, .total, .basepricetotal, .discount, .tax, .svat`).blur(function () {
        checkExistsItem(this, 'id', '#sid_');
    });
    $('#StoreDraftType').change(storedraftTypeChange);
    storedraftTypeChange(true);
    $('#PayMethod').change(function () {
        updateTotal();
        PayMethodChange(true);
        getSaleTypeDiscount(false);
    });
    PayMethodChange(false);
    // colorRows();
    fillTable("get.aspx?op=GetXml&qd=storedraftperson&StoreDraftID=" + mID, '#tablePartners', addPartner);
    //autoComplete('Units', 'enumauto', "#tableItems .unitname", "#justfurfun", tableAutoPostPack, null);

    $('#tableItems .storeservicename').each(function () {
        var id = $(this).attr('id');
        id = id.substring(id.indexOf('_') + 1);
        var unitName = $('#u_' + id);
        var storeServiceId = $('#sid_' + id).val();
        if (storeServiceId > 0) {
            $(unitName).unautocomplete();
            var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=unitsauto';
            autoComplete('Units', 'unitsauto', unitName, "#justfurfun",
                function (event, data, formatted) {
                    var id1 = $(event.target).attr('id');
                    id1 = id1.substring(id1.indexOf('_') + 1);
                    $(event.target).next().val(data[0]); // ID
                    if (data[2] && data[2] != 0) {
                        //$('#a_' + id1).next().text('x')
                        $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                    }
                    else {
                        //$('#a_' + id1).next().text(' ')
                        $('#ucc_' + id1).val('1');
                    }
                }
                , null, null, null, _autourl1);
        }
    });

    doMore();
    if (mID == -1)
        addClick(null);

    $('#TotalPrice').blur(function () { updateFormTotal(); });
    $('.price, .amount, .discount, .storeservicename, .unitname,.wage, .wagepercent, .workpermit, .sellerprofit, .sellerprofitpercent, .tax').blur(function () { updatePrice(this); });
    $('.price').blur(function () {
        checkgraterbuyprice($(this));
    });
    $('.amount').blur(function () { checkAvail(this); });
    $('.amount').focusin(function () {
        var id = $(this).attr("id");
        id = id.substring(id.indexOf('_', 0) + 1);
        var value = $('#a_' + id).val();
        if (toFloat($('#prevamount_' + id).val(), 0) <= 0 && toInt($('#WorkflowStatus').val(), 0) == 1)
            $('#prevamount_' + id).val(value);
    });
    autoComplete('Purchase', 'purchaseauto', '#PurchaseName', '#PurchaseID');

    $('#CashPrice,#CheckPrice,#OwedPrice').blur(setRequireds);
    $('#FactorTotalDiscount').blur(function () { updateTotal(); });
    setRequireds();

    updateFormTotal();

    function setServiceData(serviceNameInput, data, weight, defaultValue) {
        serviceNameInput.next().val(data[0]); // ID
        serviceNameInput.attr('title', data[19]); // StoreName
        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        var percent = 1 + toFloat(data[11], 0) / 100.0;
        var price = 0;
        // has ProfitPercent from service declaration
        // Price priority:
        // 1- GroupingPrice: col10 | col2 = BuyPrice, col17 = SalePrice
        // 2- ProfitPercent: col10 = BasePrice, col2 = SalePrice
        // 3- Last Prices: col12 = LastSalePrice (TheLPSP), col14 = LastBuyPrice (TheLPBP)
        //price = data[2];
        if (toFloat(data[32], 0) > 0) //ServiceTaxVat
            $('#ta_' + id).val(data[32]);

        $('#hrs_' + id).val(data[25]);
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
            price = data[16];
            // BuyPrice is from Old method
        }
        $('#cp_' + id).val(toMonetary(data[26]));// ConsumerPrice
        // $('#byp_' + id).val(numberWithCommas((toFloat(toMonetary(data[14]), 0.0)).toFixed(_Context.decimalPoints))); // buy price
        $('#p_' + id).val(numberWithCommas((toFloat(toMonetary(price), 0.0)).toFixed(_Context.decimalPoints))); // price
        $('#isv_' + id).val(data[21]);//IsVirtaul
        $('#prf_' + id).val(toFloat(data[11], 0));
        //$('#smc_' + id).val(numberWithCommas(data[9])); // salesmancommission
        //$('#u_' + id).next().val(data[6]); // unitid
        //$('#u_' + id).val(data[7]); // unitname
        $('#avial_' + id).val(data[4] - data[5]); // available: income - outcome
        $("#tableItems tr:last .unitname").unautocomplete();
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=unitsauto&StoreServiceID=' + data[0];
        autoComplete('Units', 'unitsauto', "#tableItems tr:last .unitname", "#justfurfun",
            function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
                if (data[2] && data[2] != 0) {
                    //$('#a_' + id1).next().text('x')
                    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                }
                else {
                    //$('#a_' + id1).next().text(' ')
                    $('#ucc_' + id1).val('1');
                }
            }
            , null, null, null, _autourl1);
        // bindSaleType();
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
            $('#lua_' + id).val(defaultValue);
            $('#a_' + id).val(defaultValue);
        }
        if (toFloat(defaultValue, 0) > 0 || toFloat(defaultValue, 0) > 0)
            $('#lua_' + id).blur();
        $('#p_' + id).blur();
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
        if (data[20]) {
            var val = toFloat(data[20], 0);
            if (val < 0)
                $('#d_' + id).val(numberWithCommas((val * -1.0).toFixed(_Context.decimalPoints)) + '%');
            else
                $('#d_' + id).val(numberWithCommas((val * 1.0).toFixed(_Context.decimalPoints)));
        }
        $('#svid_' + id).val(data[29]);
    }
    function setServiceAutoComplete() {
        //var more = encodeURIComponent("&StoreID=" + storeID);
        var storeID = toInt($("#StoreID").val(), -1);
        var buyerID = toInt($("#BuyerID").val(), -1);
        var table = $("#tableItems");
        if (_options.viewController == interfaceEnum.TaxPayer) //taxpayer
        {
            var serviceFormat = null;
        } else {
            var serviceFormat = function (data, i, n, value) {
                return formatService(data);
            }
        }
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
                    setServiceData($(event.target), data, 0, 1);
                }, serviceFormat,
                null,
                null,
                _autourl);
        } else {
            // $("#tableItems tr:last .storeservicename").unautocomplete();
            if ($("#tableItems tr:last .storeservicename").val() != '') {
                return;
            }
            var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=storeservicesauto&StoreID=' + storeID + '&BuyerID=' + buyerID + appendTime();
            autoCompleteFree('StoreServices', 'storeservicesauto', "#tableItems tr:last .storeservicename", "#tableItems tr:last .storeserviceid"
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
                    setServiceData($(event.target), data, 0, 1);
                }
                , serviceFormat, null, null, _autourl);
        }

    }

    function doMore() {

        function removePartner($who) {
            var id = $who.attr('id'); // rc_1
            id = id.substring(3); // rc_1  -->  1
            $('#pn_' + id).val("");
            $('#pn_' + id).next().val(-1);
            $who.parent().parent().hide();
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
        $('.add').click(function () {
            addClick(null);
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
            var _url = 'get.aspx?op=GetHtml&table=Checks&view=checksshop&qd=checkshop&id=-1&PersonnelName=' + encodeURIComponent($('#BuyerName').val()) + "&PersonnelID=" + $('#BuyerID').val()
                + "&FromStoreDraft=1&Amount=" + fromMonetary($('#OwedPrice').val(), null) + appendTime();
            //alert(_url);
            showPopup(_url, showcallback, getButtons());
        });
        $('#CalculateRewards').click(function () {
            $('.source').each(function (index, value) {
                if ($(value).val() == 1) {
                    var element = $(this);
                    doConfirm(function () {
                        removeRow(element);
                    }, Lang.ConfirmDelete);
                }
            });
            // offerDiscount = 0;
            // payAllowDays = 0;

            fillTable("get.aspx?op=GetXml&qd=calculaterewards&StoreDraftID=" + mID, '#tableItems', addRow);
            disableKeydownOnLastInputByName('Discount');

            $('.remove').click(function () {
                var element = $(this);
                doConfirm(function () {
                    removeRow(element);
                }, Lang.ConfirmDelete);
            });

            $('#OfferDiscount').val(offerDiscount);
            $('#PayAllowedDays').val(payAllowDays);
            commaInputs();
        });

        updateTotal();
        if (storeMode)
            $('.acc').hide();

    }

    if (mID > 0) {
        //uploadify('#ChooseFile', '#FileName', '#StartUpload', 'workflow/storedraft/' + mID
        //           , function (fileName) {
        //               $('#FileNameDisplay').html(fileName);
        //           });
        var path = "workflow/storedraft/" + mID;
        setFile("#FileName", path);
        var imageUpload = $('#ImageUpload');
        FileUploadEvents(imageUpload, path, false, false);
        $('#workflowtasks').html(showWorkflowTasks(mID, WorkflowTypeEnum.StoreDraft));
    }
    else
        $('.transDiv').hide();

    key.unbind("f10");
    key("f10", function () {
        var focused = $(':focus');
        focused.blur();
        if ($('#sendToCard').is(":visible"))
            $('#sendToCard').click();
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
        //    return false;
        // }
        //if (posType == 2) {
        //    //pos = "pos.htm";
        //    handelPosRequest(posType, posId, amount);
        //    return false;
        //}
        //  else if (posType == 3) {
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

    function handelBehPardakht() {

        var invocation = new XMLHttpRequest();
        var url = 'http://localhost:1024/bpmpospc/service';


        var payMethod = $("#PayMethod").val();
        var amount = 0;
        if (payMethod == '4') {
            amount = $('#Total').val().replace(/,/g, "");
        }
        else if (payMethod == '3') {
            amount = $("#BankPrice").val().replace(/,/g, "");
        }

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

    function sendPrintRequest() {
        var factorTotalDiscount = $('#FactorTotalDiscount').val().replace(/\,/g, '');
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = -1 * toFloat(factorTotalDiscount.replace('%', ''), 0);
        }
        var OwedPrice = 0;
        var CashPrice = 0;
        var BankPrice = 0;
        var storeDraftBuyerId = 0;

        storeDraftBuyerId = toInt(getSettings("StoreDraftBuyerID"), 0);

        var PayMethod = toInt($('#PayMethod').val(), -1);
        if (PayMethod == 2) {
            OwedPrice = toFloat($('#Total').val().replace(/\,/g, ''), 0);
        }
        else if (PayMethod == 0) {
            CashPrice = toFloat($('#Total').val().replace(/\,/g, ''), 0);
        }
        else if (PayMethod == 4) {
            BankPrice = toFloat($('#Total').val().replace(/\,/g, ''), 0);
        }
        else if (PayMethod == 3) {
            OwedPrice = toFloat($('#OwedPrice').val().replace(/\,/g, ''), 0);
            CashPrice = toFloat($('#CashPrice').val().replace(/\,/g, ''), 0);
            BankPrice = toFloat($('#BankPrice').val().replace(/\,/g, ''), 0);
        }

        var buyerRemain = getServerValue('getshopstoredraftbuyerremain', 'DocumentAccounting', '&StoreDraftID=' + mID)
        var StoredrafItems = '['
        var elem, rowid, serviceName, buyPrice, salePrice, num, patientContribution, insuranceContribution, itemDiscount, count, pureInsuranceContribution, prefExchangePrice, comment = '',
            count = 0;
        $('.storeservicename').each(function () {
            elem = $(this);
            rowid = $(elem).attr('id');
            rowid = rowid.substring(rowid.indexOf('_', 0) + 1);
            serviceName = $('#se_' + rowid).val();
            buyPrice = toFloat($('#bp_' + rowid).val(), 0);
            consumerPrice = toFloat($('#cp_' + rowid).val(), 0);
            salePrice = $('#p_' + rowid).val().replace(/\,/g, '');
            num = toFloat($('#a_' + rowid).val(), 0) * toFloat($('#ucc_' + rowid).val(), 1);
            itemDiscount = $('#d_' + rowid).val().replace(/\,/g, '');
            if (itemDiscount.indexOf('%') >= 0) {
                itemDiscount = -1 * toFloat(itemDiscount.replace('%', ''), 0);
            }
            if (num > 0 && serviceName != '') {
                if (count == 0) {
                    StoredrafItems += '{ '
                    count = 1;
                } else {
                    StoredrafItems += ', { '
                }
                StoredrafItems += '"ServiceName": "' + serviceName + '",'
                    + '"Amount": ' + num + ','
                    + '"Price": ' + salePrice + ','
                    + '"BuyPrice": ' + buyPrice + ','
                    + '"ConsumerPrice": ' + consumerPrice + ','
                    + '"ItemDiscount": ' + itemDiscount
                    + ' }'
            }
        });

        StoredrafItems += ']';
        var _autourl = 'get.aspx?op=Auto&table=Config&qd=getcompanyinfo' + appendTime();
        var companyInfo = getServerValues(_autourl);
        if (companyInfo == null || typeof companyInfo == 'undefined') {
            companyInfo = ['', '', ''];
        }


        var buyerName = $('#BuyerName').val();
        if (storeDraftBuyerId == toInt($('#BuyerID').val()))
            buyerName = "";
        var storeDraft =
        {
            "StoreDraftId": mID,
            "CompanyName": companyInfo[2],
            "CompanyPhone": companyInfo[1],
            "CompanyComment": companyInfo[0],
            "NoSerial": $('#NOSerial').val(),
            "FactorDate": $('#DateTime').val(),
            "BuyerName": buyerName,
            "FactorTotalDiscount": factorTotalDiscount,
            "FactorAndItemsTotalDiscount": $('#TotalDiscount').val().replace(/\,/g, ''),
            "FactorTotalPrice": $('#TotalPrice').val().replace(/\,/g, ''),
            "OwedPrice": OwedPrice,
            "CashPrice": CashPrice,
            "BankPrice": BankPrice,
            "BuyerRemain": buyerRemain,
            "StoredraftItems": JSON.parse(StoredrafItems)
        }
        var address = `http://${printerIP}:9091/api/Printer/ShopStoredraft`;
        //if (toFloat($('#TotalInsuranceContribution').val(), 0) <= 0) {
        //    address = `http://${printerIP}:9091/api/Printer/DrugStoredraft_Otc`;
        //}
        $.ajax({
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            type: "POST",
            data: storeDraft,
            url: address,
            success: function (data) {
                var obj = JSON.stringify(data);
                //print log
                if (mID > 0)
                    runQuery('printloginsert', 'PrintLog', 'Mode=2&Type=6&ReadyToPrint=0&OtherID=' + mID);
                // alert(obj.resault);
            }
        });
    }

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
    }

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
        autoCompleteFree('Personnel', 'personnelselectauto', '#BuyerName', '#BuyerID', null, null);
    } else {
        autoCompleteFree('Personnel', 'personnelselectauto', '#BuyerName', '#BuyerID', null,
            function (data, i, n, value) {
                //$('#BuyerID').val('');
                return formatPersonnelItem(data);
            }
        );
    }
}