/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-11-10:
    - combined with purchaseinvoice
92-10-29: 
    - file created
*/
function view_purchase() {
    var cnt = 0, cntIgnore = 0, mID = -1, mTreePathWasEmpty = true, applyTheOfferInServicePrice = 0, checkBarcodeLength = 1;
    checkBarcodeLength = toInt(getSettings('CheckBarcodeLength'), 1);
    var salePriceDecimalPoint = toInt(getSettings('SalePriceDecimalRound'), 0);
    var showPredefinedUnitsInPurchaseForm = toInt(getDrugStoreSettings('ShowPredefinedUnitsInPurchaseForm'), 0);
    var noAccessToDiscount = hasAccess("sales", "purchase", "no_access_to_discount") && !_Context.isAdmin;
    //storeMode = $.urlParam('menu') != 'accountinga';
    var isDrugStore = 0;
    if (_options.viewController == interfaceEnum.DrugStore || _options.viewController == interfaceEnum.DrugStoreKu) // isdrugstore
        var isDrugStore = 1;

    var storeMode = $.urlParam('menu') == 'storea';
    makeChosen();
    $("#tableItems").smartTable();
    $("#tableItemsIgnore").smartTable();
    if (storeMode) {
        replacePrintButton({
            primary: {
                text: Lang.SimpleFormat,
                href: Router.Generate("print-purchase", { params: { id: _Context.id }, query: { print: "true", report: "receipt" } })
                , type: 2, mode: 3, id: _Context.id
            }
        });
    } else {
        replacePrintButton({
            primary: {
                text: Lang.SimpleFormat,
                href: Router.Generate("print-purchase", { params: { id: _Context.id }, query: { print: "true", report: "simple" } })
                , type: 2, mode: 0, id: _Context.id
            },
            other: [
                {
                    text: Lang.OfficialFormat,
                    href: Router.Generate("print-purchase", { params: { id: _Context.id }, query: { print: "true" } })
                    , type: 2, mode: 1, id: _Context.id
                },
                {
                    text: Lang.OfficialFormat + ' _ ' + Lang.Horizontal,
                    href: Router.Generate("print-purchase", { params: { id: _Context.id }, query: { print: "true", report: "report_horizontal" } })
                    , type: 2, mode: 1, id: _Context.id
                }
            ]
        });
    }

    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumDiscount = 0, sumTax = 0, sumVat = 0, sumSalePrice = 0;
        $('.total').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (!$('#excluded_' + id).prop('checked')) {
                sumPrice += toFloat_New($(value).val(), 0);
            }
        });
        $('.saleworth').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (!$('#excluded_' + id).prop('checked')) {
                var amount = toFloat_New($('#a_' + id).val(), 0); // Amount
                sumSalePrice += toFloat_New((toFloat_New($(value).val(), 0) * amount).toFixed(_Context.decimalPoints), 0);
            }
        });
        $('.amount').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (!$('#excluded_' + id).prop('checked')) {
                sumAmount += toFloat($(value).val(), 0);
            }
        });
        $('.discount').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (!$('#excluded_' + id).prop('checked')) {
                if ($(value).val().indexOf('%') >= 0) {
                    var total = toFloat_New($('#t_' + id).val(), 0); // total
                    sumDiscount += toFloat_New((toFloat_New($(value).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0);
                }
                else {
                    sumDiscount += toFloat_New($(value).val(), 0);
                }
            }
        });
        var discount = 0;
        $('.tax').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (!$('#excluded_' + id).prop('checked')) {
                if ($(value).val().indexOf('%') >= 0) {
                    var total = toFloat($('#t_' + id).val(), 0); // total
                    if ($('#d_' + id).val().indexOf('%') >= 0) {
                        discount = toFloat_New((toFloat_New($('#d_' + id).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0); // discount
                    } else {
                        discount = toFloat_New($('#d_' + id).val(), 0);
                    }
                    sumTax += toFloat_New((toFloat_New($(value).val().replace('%', ''), 0) * (total - discount) / 100).toFixed(_Context.decimalPoints), 0);
                }
                else {
                    sumTax += toFloat($(value).val(), 0);
                }
            }
        });
        $('.svat').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if (!$('#excluded_' + id).prop('checked')) {
                if ($(value).val().indexOf('%') >= 0) {
                    var total = toFloat_New($('#t_' + id).val(), 0); // total
                    if ($('#d_' + id).val().indexOf('%') >= 0) {
                        discount = toFloat_New((toFloat_New($('#d_' + id).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0); // discount
                    } else {
                        discount = toFloat_New($('#d_' + id).val(), 0);
                    }
                    sumVat += toFloat_New((toFloat_New($(value).val().replace('%', ''), 0) * (total - discount) / 100).toFixed(_Context.decimalPoints), 0);
                }
                else {
                    sumVat += toFloat_New($(value).val(), 0);
                }
            }
        });
        $('#TotalPrice').val(sumPrice.toFixed(_Context.decimalPoints));
        $('#SumSalePrice').val(sumSalePrice.toFixed(_Context.decimalPoints));
        $('#SumSalePrice').attr('title', numberWithCommas(sumSalePrice - sumPrice + ' ----> ' + (((sumSalePrice / sumPrice) * 100) - 100).toFixed(2) + ' %'));

        //$('#TotalAmount').val(sumAmount);
        var factorTotalDiscount = $('#FactorTotalDiscount').val();
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = Math.round(toFloat_New(toFloat_New(factorTotalDiscount.replace('%', ''), 0) * (toFloat_New($('#TotalPrice').val(), 0) - sumDiscount) / 100, 0)); // factortotaldiscount
        }
        factorTotalDiscount = toFloat_New(factorTotalDiscount, 0);

        $('#TotalAmount').val(sumAmount);
        distributionShipmentPriceClick();
        distributionOtherCostsClick();
        $('#TotalDiscount').val((sumDiscount + factorTotalDiscount).toFixed(_Context.decimalPoints));
        $('#TotalTax').val(sumTax.toFixed(_Context.decimalPoints));
        $('#VAT').val(sumVat.toFixed(_Context.decimalPoints));

        updateFormTotal();
    }
    function updateFormTotal() {
        var vat = toFloat_New($('#VAT').val(), 0);
        var shipment = toFloat($('#ShipmentPrice').val(), 0) + toFloat($('#HiddenShipmentPrice').val(), 0);
        var otherCosts = toFloat($('#OtherCosts').val(), 0);

        if ($('#BuyerShipment').is(":checked")) {
            shipment = 0;
            $('.buyer-shipment-controls').show();
        }
        else {
            $('.buyer-shipment-controls').hide();
        }

        if ($('#BuyerOtherCosts').is(":checked")) {
            otherCosts = 0;
            $('.buyer-othercosts-controls').show();
        }
        else {
            $('.buyer-othercosts-controls').hide();
        }

        var total = toFloat_New($('#TotalPrice').val(), 0) - toFloat_New($('#TotalDiscount').val(), 0) + toFloat_New($('#TotalTax').val(), 0) + vat + shipment + otherCosts;
        $('#FinalPrice').val(total.toFixed(_Context.decimalPoints));
        autoSumOnComplexPayMethod();
        commaInputsSet();
    }
    function updatePrice(was) {
        var id = $(was).attr('id');
        var price = 0;
        var amount = 0;
        var salePrice = 0;
        var unitCarrency = 1;
        if (id) {
            id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
            price = $('#pr_' + id).val();
            amount = $('#a_' + id).val();
            salePrice = $('#sw_' + id).val();
            unitCarrency = toFloat($('#ucc_' + id).val(), 1);
            var total = toFloat_New(price, 0) * toFloat(amount, 0) * unitCarrency;
            $('#t_' + id).val(total.toFixed(_Context.decimalPoints));
            var totalSalePrice = toFloat_New(salePrice, 0) * toFloat(amount, 0) * unitCarrency;
            $('#ts_' + id).val(totalSalePrice.toFixed(_Context.decimalPoints));
            var discount = 0;
            if ($('#d_' + id).val().indexOf('%') >= 0) {
                discount = Math.round(toFloat_New(toFloat_New($('#d_' + id).val().replace('%', ''), 0) * total / 100, 0));
            }
            else
                discount = toFloat_New($('#d_' + id).val(), 0);

            var tax = 0;
            if ($('#ta_' + id).val().indexOf('%') >= 0) {
                tax = toFloat_New(toFloat_New($('#ta_' + id).val().replace('%', ''), 0) * (total - discount) / 100, 0);
            }
            else
                tax = toFloat_New($('#ta_' + id).val(), 0);

            var vat = 0;
            if ($('#sv_' + id).val().indexOf('%') >= 0) {
                vat = toFloat_New(toFloat_New($('#sv_' + id).val().replace('%', ''), 0) * (total - discount) / 100, 0);
            }
            else
                vat = toFloat_New($('#sv_' + id).val(), 0);

            $('#r_' + id).attr('title', numberWithCommas((((total - discount) + tax + vat).toFixed(_Context.decimalPoints))));

        } else {
            $('.total').each(function () {
                id = -1;
                price = 0;
                amount = 0;
                unitCarrency = 1;

                id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                if (id >= 0) {
                    price = toFloat_New($('#pr_' + id).val(), 0);
                    amount = toFloat($('#a_' + id).val(), 0);
                    unitCarrency = toFloat($('#ucc_' + id).val(), 1);
                    $('#t_' + id).val((price * amount * unitCarrency).toFixed(_Context.decimalPoints)); // total
                }

            });

        }
        updateTotal();
    }
    function updatePriceIgnore(was) {
        var id = $(was).attr('id');
        var price = 0;
        var amount = 0;
        var salePrice = 0;
        var unitCarrency = 1;
        if (id) {
            id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
            price = $('#prignore_' + id).val();
            amount = $('#aignore_' + id).val()

        } else {
            $('.totalignore').each(function () {
                id = -1;
                price = 0;
                amount = 0;
                unitCarrency = 1;

                id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                if (id >= 0) {
                    price = toFloat_New($('#prignore_' + id).val(), 0);
                    amount = toFloat($('#aignore_' + id).val(), 0);
                    unitCarrency = toFloat($('#uccignore_' + id).val(), 1);
                }
            });
        }
    }
    function setServiceData(serviceNameInput, data, defaultValue) {
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=purchaseunitsauto&ServicePriceID=' + data[0];
        autoComplete('Units', 'purchaseunitsauto', "#tableItems tr:last .unitname", "#justfurfun",
            function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
                //if (data[2] && data[2] != 0) {
                //    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                //}
                //else {
                $('#ucc_' + id1).val('1');
                // }
            }
            , null, null, null, _autourl1);
        serviceNameInput.next().val(0); // StoreServicesID
        serviceNameInput.next().next().val(data[0]); // ServicePriceID
        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        $('#sc_' + id).text(data[2]);// Price
        if (data[21] != 4) {
            if (toFloat(data[14], 0) > 0 || toFloat(data[22], 0) == 0) {
                $('#sw_' + id).val(toMonetary(data[8]));
            }
            else {
                $('#sw_' + id).val(toMonetary(data[22]));
            }
            if (data[11]) {
                $('#pr_' + id).val(toMonetary(data[4]));//data[11]; always show the last Purchase Buy Price
            }
        } else {
            if (data[13]) {
                $('#sw_' + id).val(toMonetary(data[13]));
            }
            if (data[4]) {
                $('#pr_' + id).val(toMonetary(data[4]));
            }
        }

        if (data[17]) {
            $('#cp_' + id).val(toMonetary(data[17]));// ConsumerPrice
        }
        $('#u_' + id).next().val(data[5]); // unitid
        $('#u_' + id).val(data[6]); // unitname
        $('#lua_' + id).val(defaultValue);
        $('#lua_' + id).blur();

        //GraterUnitContext
        if (toFloat(data[16], 0) > 1) {
            $('#guc_' + id).val(data[16]);
            $('#gua_' + id).attr('title', data[16]);
            $('#gua_' + id).removeAttr('readonly');
        } else {
            $('#guc_' + id).val(0);
            $('#gua_' + id).val(0);
            $('#gua_' + id).attr('title', '');
            $('#gua_' + id).attr("readonly", "readonly");
        }
        //MiddleUnitContext
        if (toFloat(data[20], 0) > 1 && toFloat(data[20], 0) != toFloat(data[16], 0)) {
            $('#muc_' + id).val(data[20]);
            $('#mua_' + id).attr('title', data[20]);
            $('#mua_' + id).removeAttr('readonly');
        } else {
            $('#muc_' + id).val(0);
            $('#mua_' + id).val(0);
            $('#mua_' + id).attr('title', '');
            $('#mua_' + id).attr("readonly", "readonly");
        }
        // ServiceVariate
        if (data[18] > 0) {
            $('#varid_' + id).val(data[18]);
        }
        $('#serviceid_' + id).val(data[24]);
        updateTotal();
    }
    function setServiceDataIgnore(serviceNameInput, data, defaultValue) {
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=purchaseunitsauto&ServicePriceID=' + data[0];
        autoComplete('Units', 'purchaseunitsauto', "#tableItemsIgnore tr:last .unitnameignore", "#justfurfun",
            function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
                //if (data[2] && data[2] != 0) {
                //    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                //}
                //else {
                $('#uccignore_' + id1).val('1');
                // }
            }
            , null, null, null, _autourl1);
        serviceNameInput.next().val(0); // StoreServicesID
        serviceNameInput.next().next().val(data[0]); // ServicePriceID
        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        $('#scignore_' + id).text(data[2]);// Price
        if (data[21] != 4) {
            if (toFloat(data[14], 0) > 0 || toFloat(data[22], 0) == 0) {
                $('#swignore_' + id).val(toMonetary(data[8]));
            }
            else {
                $('#swignore_' + id).val(toMonetary(data[22]));
            }
            if (data[11]) {
                $('#prignore_' + id).val(toMonetary(data[4]));//data[11]; always show the last Purchase Buy Price
            }
        } else {
            if (data[13]) {
                $('#swignore_' + id).val(toMonetary(data[13]));
            }
            if (data[4]) {
                $('#prignore_' + id).val(toMonetary(data[4]));
            }
        }

        if (data[17]) {
            $('#cpignore_' + id).val(toMonetary(data[17]));// ConsumerPrice
        }
        $('#uignore_' + id).next().val(data[5]); // unitid
        $('#uignore_' + id).val(data[6]); // unitname
        $('#luaignore_' + id).val(defaultValue);
        $('#luaignore_' + id).blur();

        //GraterUnitContext
        if (toFloat(data[16], 0) > 1) {
            $('#gucignore_' + id).val(data[16]);
            $('#guaignore_' + id).attr('title', data[16]);
            $('#guaignore_' + id).removeAttr('readonly');
        } else {
            $('#gucignore_' + id).val(0);
            $('#guaignore_' + id).val(0);
            $('#guaignore_' + id).attr('title', '');
            $('#guaignore_' + id).attr("readonly", "readonly");
        }
        //MiddleUnitContext
        if (toFloat(data[20], 0) > 1 && toFloat(data[20], 0) != toFloat(data[16], 0)) {
            $('#mucignore_' + id).val(data[20]);
            $('#muaignore_' + id).attr('title', data[20]);
            $('#muaignore_' + id).removeAttr('readonly');
        } else {
            $('#mucignore_' + id).val(0);
            $('#muaignore_' + id).val(0);
            $('#muaignore_' + id).attr('title', '');
            $('#muaignore_' + id).attr("readonly", "readonly");
        }
        // ServiceVariate
        if (data[18] > 0) {
            $('#varidignore_' + id).val(data[18]);
        }
        $('#serviceidignore_' + id).val(data[24]);
    }
    function setServicePrices(serviceNameInput, data) {
        //storeservicename
        var servicePriceID = data[0];
        //alert(storeServiceID + " = " + serviceNameInput.next().val());
        var prices = '';
        iterateRows("get.aspx?op=GetXml&qd=servicepricepurchases&ID=" + servicePriceID, function (node) {
            prices += numberWithCommas(toMonetary(getNodeVal(node, 'Price', ''))) + '\r\n';
        });
        serviceNameInput.attr('title', prices);
    }
    function autoPostPackServicePrice(event, data, formatted) {
        $('#tableItems tr .servicepriceid').each(function () {
            if ($(this).attr('id') != $('#tableItems tr:last .servicepriceid').attr('id')) {
                if ($(this).val() == data[0]) {
                    alert(Lang.StoreDraftJsM3);
                    return false;
                }
            }
        });
        setServiceData($(event.target), data, 0);
        setServicePrices($(event.target), data);
    }
    function autoPostPackServicePriceIgnore(event, data, formatted) {
        $('#tableItemsIgnore tr .servicepriceidignore').each(function () {
            if ($(this).attr('id') != $('#tableItemsIgnore tr:last .servicepriceidignore').attr('id')) {
                if ($(this).val() == data[0]) {
                    alert(Lang.StoreDraftJsM3);
                    return false;
                }
            }
        });
        setServiceDataIgnore($(event.target), data, 0);
        setServicePrices($(event.target), data);
    }

    var guaReadonly = "", muaReadonly, unitsAmount;
    function addRow(node, fromExcel) {
        guaReadonly = "";
        muaReadonly = "";
        unitsAmount = "0-0-0";
        var profitPercent = 0;
        var saleWorth = 0;
        // id="x" --> the validationEngine requires ID
        var readonly = (node != null && !fromExcel) ? ' readonly="readonly" ' : '';
        var settingTax = "", settingVat = "";
        if (node == null) {
            settingTax = getSettingTax();
            settingVat = getSettingVat();
        }

        if (node != null) {
            if (getNodeVal(node, "UnitsAmount", 0) != '')
                unitsAmount = getNodeVal(node, "UnitsAmount", 0);
            if (toFloat(getNodeVal(node, "GreaterUnitContext", 0), 0) <= 1) {
                guaReadonly = 'readonly="readonly"';
            }

            if (toFloat(getNodeVal(node, "MiddleUnitContext", 0), 0) <= 1) {
                muaReadonly = 'readonly="readonly"';
            }

            var distShipmentPriceOnSaleWorth = toInt(getSettings('DistShipmentPriceOnSaleWorth'), 0);
            saleWorth = (getNodeVal(node, "SaleWorth") - getNodeVal(node, "ShipmentPriceAdded", 0)).toFixed(_Context.decimalPoints);
            if (distShipmentPriceOnSaleWorth <= 0) {
                saleWorth = (toFloat(getNodeVal(node, "SaleWorth"), 0)).toFixed(_Context.decimalPoints);
            }

            profitPercent = (((saleWorth / (getNodeVal(node, "Price", 1) <= 0 ? 1 : getNodeVal(node, "Price", 1))) * 100) - 100);
            if (profitPercent < 0)
                profitPercent = 0;
        }


        var row = '<tr>';
        if (toBool(getNodeVal(node, "UnusualBuyPriceChange"), false)) {
            row = '<tr class="orangbg">';
        }


        row += '<td class="align-center width-30">'
            + '<div><input type="checkbox" id="excluded_' + cnt + '" class="excluded" name="Excluded' + cnt + '" title="' + Lang.TransferToDeficit + '" v="0" /></div>'
            + '</td>';

        row += '<td data-th="' + Lang.Row + '" class="align-center  width-30">' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.Service + '">'
            + '<input type="hidden" class="id" id="id_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<div class="input-group input-group-sm">'
            + '<span  class="input-group-addon servicecode" id="sc_' + cnt + '">' + getNodeVal(node, "Code", "") + '</span>'
            + '<input type="text" id="se_' + cnt + '" title="' + getNodeVal(node, "StoreServiceName") + '" name="StoreServiceName" value="'
            + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control min-width-120 minif' + cnt + '"' + readonly + ' />'
            + '<input type="hidden" id="sid_' + cnt + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceid" />'
            + '<input type="hidden" name="ServicePriceID" value="' + getNodeVal(node, "ServicePriceID") + '" id="seid_' + cnt + '" class="servicepriceid" />'
            + '<input type="hidden" id="varid_' + cnt + '" name="ServiceVariateID" value="' + getNodeVal(node, "ServiceVariateID", 0) + '" class="ServiceVariateID" />'
            + '<input type="hidden" id="serviceid_' + cnt + '" name="ServiceID" value="' + getNodeVal(node, "ServiceID", 0) + '" class="serviceid" />'
            + '<span class="input-group-btn">'
            + '<input type="button" id="neuS_' + cnt + '" value="..."' + ((node !== null && !fromExcel) ? 'disabled="disabled"' : '') + ' class="neuS btn btn-dark-grey" />'
            + '</span>'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '" class="width-70 align-center hidden">'
            + '<input type="text" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname form-control input-sm" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        row += '<td class="align-center width-60 notdraugstore" data-th="' + Lang.Catrton + '">' // Carton
            + '<input ' + guaReadonly + ' type="text" id="gua_' + cnt + '" name="GreaterUnitAmount" autocomplete="off" value="' + unitsAmount.substring(0, unitsAmount.indexOf('-')) + '" title="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="validate[custom[number]] greaterunitamount changenumaccess form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-60 notdraugstore" data-th="' + Lang.Pack + '">' // Pack
            + '<input ' + muaReadonly + ' type="text" id="mua_' + cnt + '" name="MiddleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.indexOf('-') + 1, unitsAmount.lastIndexOf('-')) + '" title="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="validate[custom[number]] middleunitamount changenumaccess form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-60" data-th="' + Lang.Portion + '">' // Portion
            + '<input type="text" id="lua_' + cnt + '" name="LittleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.lastIndexOf('-') + 1, unitsAmount.length) + '" class="littleunitamount changenumaccess form-control input-sm align-center min-width-50" />'
            + '</td>';

        row += '<td class="align-center hidden" data-th="' + Lang.Content + '">' // Context
            + '<input type="text" readonly="readonly" id="guc_' + cnt + '" name="GreaterUnitContext" value="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="greaterunitcontext form-control input-sm align-center" />'
            + '<input type="text" readonly="readonly" id="muc_' + cnt + '" name="MiddleUnitContext" value="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="middleunitcontext form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Num + '" class="align-center width-90 notdraugstore">'
            //  + '<div class="input-group input-group-sm">'
            + '<input type="text" readonly="readonly" id="a_' + cnt + '" name="Amount" value="' + getNodeVal(node, "Amount")
            + '" class="amount form-control input-sm align-center changenumaccess" />'
            //  + '<span class="input-group-addon no-left-border no-right-border">X</span>'
            + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="'
            + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control align-center hidden" />'
            //  + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '" class="align-center acc width-100">'
            + '<input type="text" id="pr_' + cnt + '" name="Price" value="'
            + (getNodeVal(node, "Price") - getNodeVal(node, "ShipmentPriceAdded", 0) - getNodeVal(node, "OtherCostsAdded", 0)).toFixed(_Context.decimalPoints) + '" class="acc price monetary validate[custom[integer]] form-control input-sm align-center  min-width-70 changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.ShipmentPriceAdded + '" class="align-center acc width-50 spacolumn hidden">'
            + '<input type="text" id="spa_' + cnt + '" name="ShipmentPriceAdded" readonly = "readonly" value="'
            + getNodeVal(node, "ShipmentPriceAdded", 0) + '", title= "' + getNodeVal(node, "ShipmentPriceAdded", 0) + '" class="acc shipmentpriceadded monetary validate[custom[integer]] form-control input-sm align-center changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.OtherCostsAdded + '" class="align-center acc width-50 ocacolumn hidden">'
            + '<input type="text" id="oca_' + cnt + '" name="OtherCostsAdded" readonly = "readonly" value="'
            + getNodeVal(node, "OtherCostsAdded", 0) + '", title= "' + getNodeVal(node, "OtherCostsAdded", 0) + '" class="acc othercostsadded monetary validate[custom[integer]] form-control input-sm align-center changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.ConsumerPrice + '" class="consumerpricetd align-center acc width-100 changeamountaccess">'
            + '<input type="text" id="cp_' + cnt + '" name="ConsumerPrice" value="'
            + getNodeVal(node, "ConsumerPrice", 0) + '" class="acc consumerprice monetary validate[custom[integer]] form-control input-sm align-center min-width-70" />'
            + '</td>';

        row += '<td data-th="' + Lang.SalePrice + '" class="align-center acc width-100">'
            + '<input type="text" id="sw_' + cnt + '" name="SaleWorth" value="'
            + saleWorth + '" title="' + profitPercent.toFixed(2).replace('.00', '') + ' %" class="acc saleworth monetary validate[custom[integer]] form-control input-sm align-center  min-width-70 changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.ProfitPercent + '" class="align-center acc width-60 profitpercent">'
            + '<input type="text" id="pp_' + cnt + '" name="ProfitPercent" value="' + profitPercent.toFixed(2).replace('.00', '') + '" class="acc ppercent form-control input-sm align-center  min-width-60" readonly="readonly"/>'
            + '</td>';

        row += '<td data-th="' + Lang.ExpirationDate + '" class="align-center expiredatetd width-110">'
            + '<div class="input-group">'
            + '<input type="text" id="e_' + cnt + '" name="ExpireDate' + cnt + '" value="'
            + getNodeVal(node, "ExpireDate") + '" class="dateSelect ExpireDate form-control input-sm" ' + readonly + ' />'
            + '<a id="ds_' + cnt + '" class="dateexchange input-group-addon input-sm"  title="' + Lang.DateExchange + '" ><span class="fa fa-exchange"></span></a>'
            + '</div>'
            + '</td>';

        row += '<td class="align-center width-60 drugstoreoffer" data-th="' + Lang.DrugStoreOffer + '">' // Portion
            + '<input type="text" id="dso_' + cnt + '" name="DrugStoreOffer" autocomplete="off" value="' + getNodeVal(node, "DrugStoreOffer") + '" class="validate[custom[number]] drugstoreofferitem form-control input-sm align-center min-width-50 changenumaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.PeriodBuy + '" class="align-center acc width-120">'
            + '<input type="text" id="t_' + cnt + '" name="Total" value="'
            + ((getNodeVal(node, "Price", 0) - getNodeVal(node, "ShipmentPriceAdded", 0) - getNodeVal(node, "OtherCostsAdded", 0)) * getNodeVal(node, "Amount", 0) * getNodeVal(node, "UnitCurrencyConverter", 1)).toFixed(_Context.decimalPoints)
            + '" class="acc total monetary validate[custom[integer]] form-control input-sm align-center itemtotalprice changeamountaccess" />'
            + tdEnd();

        row += '<td data-th="' + Lang.TotalSalePrice + '" class="align-center acc width-120">'
            + '<input type="text" id="ts_' + cnt + '" name="TotalSale" value="'
            + ((getNodeVal(node, "SaleWorth", 0) - getNodeVal(node, "ShipmentPriceAdded", 0) - getNodeVal(node, "OtherCostsAdded", 0)) * getNodeVal(node, "Amount", 0) * getNodeVal(node, "UnitCurrencyConverter", 1)).toFixed(_Context.decimalPoints)
            + '" class="acc totalsale monetary validate[custom[integer]] form-control input-sm align-center itemsaleprice changeamountaccess" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Discount + '" class="align-center acc width-100">'
            + '<input type="text" id="d_' + cnt + '" name="Discount" value="'
            + getNodeVal(node, "Discount") + '"' + (noAccessToDiscount ? ' disabled="disabled" ' : '') + ' class="acc discount monetary percent validate[custom[integer]] form-control input-sm align-center changeamountaccess" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Tax + '" class=" width-100 align-center acc taxtd">'
            + '<input type="text" id="ta_' + cnt + '" name="Tax" value="'
            + getNodeVal(node, "Tax", settingTax) + '" class="acc tax monetary percent validate[custom[integer]] form-control input-sm align-center changeamountaccess" />'
            + tdEnd();

        row += '<td data-th="' + Lang.VAT + '" class="width-60 align-center acc vattd hidden">'
            + '<input type="text" id="sv_' + cnt + '" name="SingleVAT" value="'
            + getNodeVal(node, "SingleVAT", settingVat) + '" class="acc svat monetary percent validate[custom[integer]] form-control input-sm align-center changeamountaccess" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Comments + '" class="commenttd width-70">'
            + '<input type="text" id="cmt_' + cnt + '" name="Comment" value="'
            + getNodeVal(node, "Comment") + '" class=" comment form-control input-sm" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Project + '" class="labeltd width-100">'
            + '<input type="text" id="Projectlabel_' + cnt + '" name="ProjectLabel" value="'
            + getNodeVal(node, "ProjectLabel") + '" class=" projectlabel form-control input-sm" />'
            + '<input type="hidden" name="ProjectLabelID" value="' + getNodeVal(node, "ProjectLabelID") + '" class="projectlabelid" />'
            + tdEnd();

        row += '<td data-th="' + Lang.EquipmentShort + '" class="labeltd width-100">'
            + '<input type="text" id="EquipmentLabel_' + cnt + '" name="EquipmentLabel" value="'
            + getNodeVal(node, "EquipmentLabel") + '" class=" equipmentlabel form-control input-sm" />'
            + '<input type="hidden" name="EquipmentLabelID" value="' + getNodeVal(node, "EquipmentLabelID") + '" class="equipmentlabelid" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Person + '" class="labeltd width-100">'
            + '<input type="text" id="PersonLabel_' + cnt + '" name="PersonLabel" value="'
            + getNodeVal(node, "PersonLabel") + '" class=" personlabel form-control input-sm" />'
            + '<input type="hidden" name="PersonLabelID" value="' + getNodeVal(node, "PersonLabelID") + '" class="personlabelid" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Series + '" class="seriestd width-100">'
            + '<input type="text" id="series_' + cnt + '" name="Series" value="'
            + getNodeVal(node, "Series") + '" class="series form-control input-sm" />'
            + tdEnd();

        //row += '<td class="align-center action-remove width-20">'
        //    + '<a id="r_' + cnt + '" class="btn btn-danger btn-xs btn-block btn-remove remove changeamountaccess changenumaccess">'
        //    + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
        //    + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
        //    + '</a>'
        //    + '</td>';

        row += '<td class="align-center width-100 action-remove">'
            + '<div class="row margin-0">'
            + '<div class="col-xs-3 padding-0"><input type="checkbox" id="dcp_'+ cnt +'" class="donotchangeprice" name="DoNotChangePrice' + cnt + '" title="' + Lang.DoNotChangePrice + '" id="dncp_' + cnt + '" v="' + getNodeVal(node, "DoNotChangePrice", 0) + '" /></div>'
            + '<div class="col-xs-9"><a class="btn btn-danger btn-xs btn-block btn-remove remove changeamountaccess changenumaccess" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a></div></div>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    function addRowIgnore(node, fromExcel) {
        var x = typeof node;
        guaReadonly = "";
        muaReadonly = "";
        unitsAmount = "0-0-0";
        var profitPercent = 0;
        var saleWorth = 0;
        // id="x" --> the validationEngine requires ID
        var readonly = (node != null && !fromExcel) ? ' readonly="readonly" ' : '';
        var settingTax = "", settingVat = "";
        if (node == null) {
            settingTax = getSettingTax();
            settingVat = getSettingVat();
        }

        if (node != null) {
            if (getNodeVal(node, "UnitsAmount", 0) != '')
                unitsAmount = getNodeVal(node, "UnitsAmount", 0);
            if (toFloat(getNodeVal(node, "GreaterUnitContext", 0), 0) <= 1) {
                guaReadonly = 'readonly="readonly"';
            }

            if (toFloat(getNodeVal(node, "MiddleUnitContext", 0), 0) <= 1) {
                muaReadonly = 'readonly="readonly"';
            }

            var distShipmentPriceOnSaleWorth = toInt(getSettings('DistShipmentPriceOnSaleWorth'), 0);
            saleWorth = (getNodeVal(node, "SaleWorth") - getNodeVal(node, "ShipmentPriceAdded", 0)).toFixed(_Context.decimalPoints);
            if (distShipmentPriceOnSaleWorth <= 0) {
                saleWorth = (toFloat(getNodeVal(node, "SaleWorth"), 0)).toFixed(_Context.decimalPoints);
            }

            profitPercent = (((saleWorth / (getNodeVal(node, "Price", 1) <= 0 ? 1 : getNodeVal(node, "Price", 1))) * 100) - 100);
            if (profitPercent < 0)
                profitPercent = 0;
        }


        var row = '<tr>';

        row += '<td class="align-center width-30">'
            + '<div><input type="checkbox" id="included_' + cntIgnore + '" class="included" name="Ignore' + cntIgnore + '" title="' + Lang.TransferToMainInvoice + '" v="0" /></div>'
            + '</td>';

        row += '<td data-th="' + Lang.Row + '" class="align-center  width-30">' + (cntIgnore + 1) + '</td>';

        row += '<td data-th="' + Lang.Service + '">'
            + '<input type="hidden" class="id" id="idignore_' + cntIgnore + '" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<div class="input-group input-group-sm">'
            + '<span  class="input-group-addon servicecode" id="scignore_' + cntIgnore + '">' + getNodeVal(node, "Code", "") + '</span>'
            + '<input type="text" id="seignore_' + cntIgnore + '" title="' + getNodeVal(node, "StoreServiceName") + '" name="StoreServiceNameIgnore" value="'
            + getNodeVal(node, "StoreServiceName") + '" class="storeservicenameignore form-control min-width-120 minif' + cntIgnore + '"' + readonly + ' />'
            + '<input type="hidden" id="sidignore_' + cntIgnore + '" name="StoreServiceIDIgnore" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceidignore" />'
            + '<input type="hidden" name="ServicePriceIDIgnore" value="' + getNodeVal(node, "ServicePriceID") + '" id="seidignore_' + cntIgnore + '" class="servicepriceidignore" />'
            + '<input type="hidden" id="varidignore_' + cntIgnore + '" name="ServiceVariateIDIgnore" value="' + getNodeVal(node, "ServiceVariateIDIgnore", 0) + '" class="ServiceVariateIDIgnore" />'
            + '<input type="hidden" id="serviceidignore_' + cntIgnore + '" name="ServiceIDIgnore" value="' + getNodeVal(node, "ServiceID", 0) + '" class="serviceidignore" />'
            + '<span class="input-group-btn">'
            + '<input type="button" id="neuSignore_' + cntIgnore + '" value=""' + ' disabled="disabled" ' + ' class="neuSignore btn btn-dark-grey" />'
            + '</span>'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '" class="width-70 align-center hidden">'
            + '<input type="text" id="uignore_' + cntIgnore + '" name="UnitNameIgnore" value="' + getNodeVal(node, "UnitName") + '" class="unitnameignore form-control input-sm" />'
            + '<input type="hidden" name="UnitIDIgnore" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        row += '<td class="align-center width-60 notdraugstore" data-th="' + Lang.Catrton + '">' // Carton
            + '<input ' + guaReadonly + ' type="text" id="guaignore_' + cntIgnore + '" name="GreaterUnitAmountIgnore" autocomplete="off" value="' + unitsAmount.substring(0, unitsAmount.indexOf('-')) + '" title="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="validate[custom[number]] greaterunitamountignore changenumaccess form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-60 notdraugstore" data-th="' + Lang.Pack + '">' // Pack
            + '<input ' + muaReadonly + ' type="text" id="muaignore_' + cntIgnore + '" name="MiddleUnitAmountIgnore" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.indexOf('-') + 1, unitsAmount.lastIndexOf('-')) + '" title="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="validate[custom[number]] middleunitamountignore changenumaccess form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-60" data-th="' + Lang.Portion + '">' // Portion
            + '<input type="text" id="luaignore_' + cntIgnore + '" name="LittleUnitAmountIgnore" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.lastIndexOf('-') + 1, unitsAmount.length) + '" class="littleunitamountignore changenumaccess form-control input-sm align-center min-width-50" />'
            + '</td>';

        row += '<td class="align-center hidden" data-th="' + Lang.Content + '">' // Context
            + '<input type="text" readonly="readonly" id="gucignore_' + cntIgnore + '" name="GreaterUnitContextIgnore" value="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="greaterunitcontextignore form-control input-sm align-center" />'
            + '<input type="text" readonly="readonly" id="mucignore_' + cntIgnore + '" name="MiddleUnitContextIgnore" value="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="middleunitcontextignore form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Num + '" class="align-center width-90 notdraugstore">'
            //  + '<div class="input-group input-group-sm">'
            + '<input type="text" readonly="readonly" id="aignore_' + cntIgnore + '" name="AmountIgnore" value="' + getNodeVal(node, "Amount")
            + '" class="amountignore form-control input-sm align-center changenumaccess" />'
            //  + '<span class="input-group-addon no-left-border no-right-border">X</span>'
            + '<input readonly="readonly" size="1" id="uccignore_' + cntIgnore + '" name="UnitCurrencyConverterIgnore" value="'
            + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control align-center hidden" />'
            //  + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '" class="align-center acc width-100">'
            + '<input type="text" id="prignore_' + cntIgnore + '" name="PriceIgnore" value="'
            + (getNodeVal(node, "Price") - getNodeVal(node, "ShipmentPriceAdded", 0) - getNodeVal(node, "OtherCostsAdded", 0)).toFixed(_Context.decimalPoints) + '" class="acc priceignore monetary validate[custom[integer]] form-control input-sm align-center  min-width-70 changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.SaleWorth + '" class="align-center acc width-100">'
            + '<input type="text" id="swignore_' + cntIgnore + '" name="SaleWorthIgnore" value="'
            + toFloat(getNodeVal(node, "SaleWorth"), 0).toFixed(_Context.decimalPoints) + '" class="acc saleworthignore monetary validate[custom[integer]] form-control input-sm align-center  min-width-70 changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.Discount + '" class="align-center acc width-100">'
            + '<input type="text" id="dignore_' + cntIgnore + '" name="DiscountIgnore" value="'
            + toFloat(getNodeVal(node, "Discount"), 0).toFixed(_Context.decimalPoints) + '" class="acc discountignore monetary percent validate[custom[integer]] form-control input-sm align-center  min-width-70 changeamountaccess" />'
            + '</td>';

        row += '<td data-th="' + Lang.Tax + '" class="align-center acc width-100">'
            + '<input type="text" id="taignore_' + cntIgnore + '" name="TaxIgnore" value="'
            + toFloat(getNodeVal(node, "Tax"), 0).toFixed(_Context.decimalPoints) + '" class="acc taxignore monetary percent validate[custom[integer]] form-control input-sm align-center  min-width-70 changeamountaccess" />'
            + '</td>';

        row += '<td class="align-center width-100 action-remove">'
            + '<div class="row margin-0">'
            //+ '<div class="col-xs-3 padding-0"><input type="checkbox" id="dcp_' + cntIgnore + '" class="donotchangeprice" name="DoNotChangePriceIgnore' + cntIgnore + '" title="' + Lang.DoNotChangePrice + '" id="dncp_' + cntIgnore + '" v="' + getNodeVal(node, "DoNotChangePrice", 0) + '" /></div>'
            + '<div class="col-xs-9"><a class="btn btn-danger btn-xs btn-block btn-remove removeignore changeamountaccess changenumaccess" id="rignore_' + cntIgnore + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a></div></div>'
            + '</td>';

        row += '</tr>';
        cntIgnore++;
        return row;
    }

    function selectRow() {
        $('.row-number').unbind('click')
        $('.row-number').each(function () {
            $(this).click(function () {
                $(this).parent().toggleClass('selectedfordistribution');
            });
        });
    }

    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]); // ID
    }
    function PayMethodChange(foreChangeDefault) {
        $('#PayCheckName').removeClass('validate[required]');
        var method = toInt($('#PayMethod').val(), SalesInvoicePayMethodEnum.Cash);
        if (method != SalesInvoicePayMethodEnum.Check && method != SalesInvoicePayMethodEnum.Complex) {
            $('.newCheck').hide();
        }
        else {
            $('.newCheck').show();
        }
        if (method == SalesInvoicePayMethodEnum.Check) {
            //$('.newCheck').insertAfter('#PayMethod');
        }
        if (method == SalesInvoicePayMethodEnum.Complex) {
            $('#CheckPrice').blur(function () {
                if (toFloat($(this).val()) > 0) {
                    $('#PayCheckName').addClass('validate[required]');
                } else {
                    $('#PayCheckName').removeClass('validate[required]');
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

        if (method != SalesInvoicePayMethodEnum.Other && method != SalesInvoicePayMethodEnum.Complex) {
            $('.paydate').hide();
        }
        else {
            $('.paydate').show();
        }

        if (!$('#DueTreePath').val() || foreChangeDefault) {
            // var method = $('#PayMethod').val();
            if (method == SalesInvoicePayMethodEnum.Cash)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'FundTreePath');
            else if (method == SalesInvoicePayMethodEnum.Check) {
                $('#PayCheckName').removeClass('validate[required]');
                $('#PayCheckName').addClass('validate[required]');
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'PayCheckTreePath');
            }
            else if (method == SalesInvoicePayMethodEnum.Other)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'DueTreePath');
            else if (method == SalesInvoicePayMethodEnum.Bank) {
                $('#DueTopicCode, #DueTopicTitle, #DueTreePath').val('');
                setDefaultByTitleTree('TreePath', 'defaulttreesbanksauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'DueTreePath');
            }
        }
        if (method == SalesInvoicePayMethodEnum.Complex) {
            if (!$('#CashTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CashTopicCode', '#CashTopicTitle', '#CashTreePath', 'FundTreePath');
            if (!$('#CheckTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', 'PayCheckTreePath');
            if (!$('#DuedTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DuedTopicCode', '#DuedTopicTitle', '#DuedTreePath', 'DueTreePath');
            if (!$('#BankTreePath').val() || foreChangeDefault)
                setDefaultByTitleTree('TreePath', 'defaulttreesbanksauto', '#BankTopicCode', '#BankTopicTitle', '#BankTreePath', 'BankTreePath');
            $('#CashPrice, #CheckPrice, #DuedPrice, #BankPrice').blur(function () {
                autoSumOnComplexPayMethod($(this));
            });
            autoSumOnComplexPayMethod();
        }
        var purchaseType = toInt($('#PurchaseType').val(), 0);
        if (!$('#OweTreePath').val() || foreChangeDefault || purchaseType === 4) {
            if (purchaseType === 4) {
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'StoreAssetConnectorTreePath');
            } else {
                setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'BuyTreePath');
            }
        }
    }

    function autoSumOnComplexPayMethod(target) {
        if (toInt($('#PayMethod').val(), -1) == 3) {
            var fPrice = toFloat($('#FinalPrice').val(), 0);
            var cPrice = toFloat($('#CashPrice').val(), 0);
            var bPrice = toFloat($('#BankPrice').val(), 0);
            var chPrice = toFloat($('#CheckPrice').val(), 0);
            var oPrice = fPrice - (cPrice + chPrice + bPrice);
            if (oPrice >= 0) {
                $('#DuedPrice').val(numberWithCommas(oPrice));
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
        //var buyerID = $('#BuyerID').val();
        //if (hasValuePositive(buyerID))
        //    more = "PersonnelID=" + buyerID;
        // $('#CheckName').unautocomplete();
        //  autoCompleteFree('PayCheck', 'paycheckauto', '#PayCheckName', '#PayCheckID', null, null, null, more);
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

    $('#NewPerson').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
                if (!_Context.success)
                    return false;
                $('#SellerName').val(f.Name + ' ' + f.Surname);
                $('#SellerID').val(_Context.resultID);
            }
            _Context.id = oldID;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=Personnel&qd=paycheck&id=-1&view=person' + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

    function distributionShipmentPriceClick() {
        var table = $("#tableItems");
        var hiddenShipmentPrice = 0;
        var amount = 0;

        if ($('#DistributionShipmentPrice').is(":checked")) {
            var totalAmount = toFloat($('#TotalAmount').val(), 0);
            var mainShipmentPrice = toFloat($('#ShipmentPrice').val(), 0) + toFloat($('#HiddenShipmentPrice').val(), 0);
            var totalPrice = toFloat($('#TotalPrice').val(), 0);
            $('#HiddenShipmentPrice').val(0);

/*            if (mainShipmentPrice >= totalAmount) {*/
                var shipmentPrice = mainShipmentPrice;
                totalAmount = Math.round(toFloat($('#TotalAmount').val(), 0));
                //shipmentPrice = Math.round(shipmentPrice);

                if (shipmentPrice > 0 && totalAmount > 0) {
                    //while (shipmentPrice % totalAmount !== 0) {
                    //    shipmentPrice = shipmentPrice - 1;
                    //}

                    //amount = toInt(shipmentPrice / totalAmount, 0);
                    //var portion = shipmentPrice / totalPrice;
                    var sum = 0;
                    $('.shipmentpriceadded').each(function () {
                        let total = toFloat($(this).parents("tr").find(".total").val());
                        let amt = toFloat($(this).parents("tr").find(".amount").val());
                        //let ship = (portion * total / amt).toFixed(salePriceDecimalPoint);
                        //let ship = Math.floor(portion * total / amt);
                        let ship = Math.floor(shipmentPrice * total / totalPrice);
                        $(this).val(ship);
                        $(this).attr('title', ship);
                        sum += ship;
                        //$(this).val(amount);
                        //$(this).attr('title', amount);
                    });
                    $('#HiddenShipmentPrice').val(sum);
                    if (mainShipmentPrice > sum);
                    $('#ShipmentPrice').val(numberWithCommas((mainShipmentPrice - sum).toFixed(2)));
                    $('.spacolumn').removeClass('hidden');

                } else {
                    Growl.Error(Lang.DistributionShipmentPriceMsg, 4000);
                }
            //} else {
            //    if (totalAmount > 0 && mainShipmentPrice > 0) {
            //        amount = toFloat(mainShipmentPrice / totalAmount, 0);
            //        $('.shipmentpriceadded').each(function () {
            //            $(this).val(amount.toFixed(2));
            //            $(this).attr('title', amount.toFixed(2));
            //        });
            //        if (mainShipmentPrice - (totalAmount * amount) > 0)
            //            $('#ShipmentPrice').val((mainShipmentPrice - totalAmount * toFloat(amount.toFixed(2))));
            //        else
            //            $('#ShipmentPrice').val(0);

            //        $('#HiddenShipmentPrice').val(totalAmount * toFloat(amount.toFixed(2)));
            //        $('.spacolumn').removeClass('hidden');
            //    } else {
            //        Growl.Error(Lang.DistributionShipmentPriceMsg, 4000);
            //    }
            //}
        } else {
            $('.shipmentpriceadded').val(0);
            $('#ShipmentPrice').val(numberWithCommas((toFloat($('#ShipmentPrice').val(), 0) + toFloat($('#HiddenShipmentPrice').val(), 0)).toFixed(2)));
            $('#HiddenShipmentPrice').val(0);
            $('.spacolumn').addClass('hidden');
        }
    };

    function distributionOtherCostsClick() {
        var table = $("#tableItems");
        var hiddenOtherCosts = 0;
        var amount = 0;

        if ($('#OtherCostDistribute').is(":checked")) {
            var totalAmount = toFloat($('#TotalAmount').val(), 0);
            var mainOtherCosts = toFloat($('#OtherCosts').val(), 0) + toFloat($('#HiddenOtherCosts').val(), 0);
            $('#HiddenOtherCosts').val(0);

            if (mainOtherCosts >= totalAmount) {
                var otherCosts = mainOtherCosts;
               // totalAmount = Math.round(toFloat($('#TotalAmount').val(), 0));
               // otherCosts = Math.round(otherCosts);

                if (otherCosts > 0 && totalAmount > 0) {
                    //while (otherCosts % totalAmount !== 0) {
                    //    otherCosts = otherCosts - 1;
                    //}

                    amount = (otherCosts / totalAmount).toFixed(salePriceDecimalPoint);
                    $('.othercostsadded').each(function () {
                        $(this).val(amount);
                        $(this).attr('title', amount);
                    });
                    $('#HiddenOtherCosts').val(otherCosts);
                    if (otherCosts > (totalAmount * amount))
                        $('#OtherCosts').val(numberWithCommas((otherCosts - (totalAmount * amount)).toFixed(salePriceDecimalPoint)));
                    else
                        $('#OtherCosts').val(0);
                    $('.ocacolumn').removeClass('hidden');

                } else {
                    Growl.Error(Lang.DistributionShipmentPriceMsg, 4000);
                }
            } else {
                if (totalAmount > 0 && mainOtherCosts > 0) {
                    amount = (mainOtherCosts / totalAmount).toFixed(salePriceDecimalPoint);
                    $('.othercostsadded').each(function () {
                        $(this).val(amount);
                        $(this).attr('title', amount);
                    });
                    if (mainOtherCosts - (totalAmount * amount) > 0)
                        $('#OtherCosts').val((mainOtherCosts - (totalAmount * amount)).toFixed(salePriceDecimalPoint));
                    else
                        $('#OtherCosts').val(0);

                    $('#HiddenOtherCosts').val(totalAmount * amount);
                    $('.ocacolumn').removeClass('hidden');
                } else {
                    Growl.Error(Lang.DistributionShipmentPriceMsg, 4000);
                }
            }
        } else {
            $('.othercostsadded').val(0);
            $('#OtherCosts').val(numberWithCommas((toFloat($('#OtherCosts').val(), 0) + toFloat($('#HiddenOtherCosts').val(), 0)).toFixed(2)));
            $('#HiddenOtherCosts').val(0);
            $('.ocacolumn').addClass('hidden');
        }
    };

    function purchaseTypeChange(notChangeDefault) {
        updatePrice();
        var purchaseType = toInt($('#PurchaseType').val(), 0);
        if (purchaseType == 0 || purchaseType == 3 || purchaseType == 4) {
            $('.notguildtrustfrom').show();
            $('.notstartingamount').show();
            if (notChangeDefault) {
                PayMethodChange(false);
            }
            else {
                PayMethodChange(true);
            }
        }
        else if (purchaseType == 2 || purchaseType == 1) {
            if (purchaseType == 1) {
                $('.notstartingamount').hide();
            } else {
                $('.notstartingamount').show();
            }
            $('.notguildtrustfrom').hide();
        }
        if (storeMode) {
            $('.acc').hide();
        }
    }

    $('#selectItems').click(function () {
        var _url = 'get.aspx?op=GetHtml&table=PurchaseRequest&view=purchaserequestselect' + appendTime();
        var btns = {};
        btns[Lang.Cancel] = "_CANCEL_";
        btns[Lang.OK] = "OK";
        showPopup(_url, function (v, m, f) {
            if (v == "OK") {
                $('#PurchaseRequestID').val(f.PurchaseRequestID);
                $('#StoreName').val(f.SStoreName);
                $('#StoreID').val(f.SStoreID);
                for (var i = 0; i < _Context.selectResult.length; i++) {
                    var x = $(_Context.selectResult[i]);
                    var row = addRow($(_Context.selectResult[i]));
                    $('#tableItems').append(row);
                    viewControl();
                    consumerPriceCheckBox();
                    seriesCheckBox();
                    labelCheckBox();
                    showCodeCheckBox();
                    distributionShipmentPriceClick();
                    distributionOtherCostsClick();
                    var lastRow = $('tr:last', '#tableItems');
                    $('.price, .saleworth, .amount, .discount, .tax, .svat, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
                    $('.remove', lastRow).click(function () {
                        var element = $(this);
                        doConfirm(function () {
                            removeRow(element);
                        }, Lang.ConfirmDelete);
                    });
                    if (storeMode) {
                        $('.acc').hide();
                        disableKeydownOnLastInputByName('Amount');//ExpireDate--->bug
                    }
                }
                commaInputs();
                updateTotal();
            }
        }, btns);
    });

    function consumerPriceCheckBox() {
        $('#ConsumerPriceCheckBox').click(function () {
            if ($(this).is(":checked")) {
                $('.consumerpricetd').show();
            } else {
                $('.consumerpricetd').hide();
            }
        });

        if ($('#ConsumerPriceCheckBox').is(":checked")) {
            $('.consumerpricetd').show();
        } else {
            $('.consumerpricetd').hide();
        }
    }

    function seriesCheckBox() {
        $('#SeriesCheckBox').click(function () {
            if ($(this).is(":checked")) {
                $('.seriestd').show();
            } else {
                $('.seriestd').hide();
            }
        });

        if ($('#SeriesCheckBox').is(":checked")) {
            $('.seriestd').show();
        } else {
            $('.seriestd').hide();
        }
    }

    function labelCheckBox() {
        $('#LabelCheckBox').click(function () {
            if ($(this).is(":checked")) {
                $('.labeltd, .commenttd').show();
                $('.expiredatetd, .taxtd, .vattd').hide();
            } else {
                $('.labeltd, .commenttd').hide();
                $('.expiredatetd, .taxtd, .vattd').show();
            }
        });

        if ($('#LabelCheckBox').is(":checked")) {
            $('.labeltd, .commenttd').show();
            $('.expiredatetd, .taxtd, .vattd').hide();
        } else {
            $('.labeltd, .commenttd').hide();
            $('.expiredatetd, .taxtd, .vattd').show();
        }
    }
    $('#DeleteDocument').click(function () {
        if (hasGeneralAccess("allowdeletepurchaseorstoredraftdoc", generalSettings)) {
            var ok = getServerValue('purchasedocumentdelete', 'documentaccounting', '&PurchaseID=' + mID);
            if (toInt(ok, 0) > 0) {
                Growl.Notice(Lang.Success, 3000);
            } else {
                Growl.Error(Lang.DeleteDocumentHasBeenDone, 3000);
            }
        } else {
            Growl.Error(Lang.AccessToThisPageIsProhibited, 3000);
        }
    });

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
    function updatedDeliveredAmountIgnore(was) {
        var id = $(was).attr('id');
        if (id)
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        if (toInt(id, -1) >= 0) {
            var gua = toFloat($('#guaignore_' + id).val(), 0);
            var mua = toFloat($('#muaignore_' + id).val(), 0);
            var lua = toFloat($('#luaignore_' + id).val(), 0);
            var guc = toFloat($('#gucignore_' + id).val(), 0);
            var muc = toFloat($('#mucignore_' + id).val(), 0);
            $('#aignore_' + id).val((gua * guc) + (mua * muc) + lua);
        }
    }

    function calcUnitPrice(was) {
        var id = $(was).attr('id');
        if (id)
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        if (toInt(id, -1) >= 0) {
            var itemTotalPrice = toFloat($(was).val(), 0);
            var amount = toFloat($('#a_' + id).val(), 0);
            if (amount > 0)
                $('#pr_' + id).val(itemTotalPrice / amount);
            updatePrice(was);
        }
    }

    function calcSalePrice(was) {
        var id = $(was).attr('id');
        if (id)
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        if (toInt(id, -1) >= 0) {
            var itemSalePrice = toFloat($(was).val(), 0);
            var amount = toFloat($('#a_' + id).val(), 0);
            if (amount > 0)
                $('#sw_' + id).val(itemSalePrice / amount);
            updatePrice(was);
        }
    }

    function showCodeCheckBox() {
        $('#ShowCode').click(function () {
            if ($(this).is(":checked")) {
                // $('.servicecodediv').addClass("input-group");
                $('.servicecode').removeClass('hidden');
            } else {
                //  $('.servicecodediv').removeClass("input-group");
                $('.servicecode').addClass('hidden');
            }
        });

        if ($('#ShowCode').is(":checked")) {
            // $('.servicecodediv').addClass("input-group");
            $('.servicecode').removeClass('hidden');
        } else {
            //$('.servicecodediv').removeClass("input-group");
            $('.servicecode').addClass('hidden');
        }
    }

    function dateExchange() {
        $('.ExpireDate').blur(function () {
            if (_options.dateType == 'fa') {
                var expireDate = $(this).val();
                if (expireDate.length >= 8 || expireDate.length == 6) {
                    var year = expireDate.substring(0, 4);
                    if (toInt(year, 0) > 1490) {
                        if (expireDate.indexOf('/') > 0) {
                            if (expireDate.length != 10) {
                                Growl.Error(Lang.DateFormatErrorMsg, 5000)
                                $(this).val('');
                                $(this).focus();
                                return;
                            }

                        } else {
                            if (expireDate.length != 8) {
                                if (expireDate.length == 6) //202212
                                {
                                    expireDate = expireDate + '28' // add day
                                } else {
                                    Growl.Error(Lang.DateFormatErrorMsg, 5000)
                                    $(this).val('');
                                    $(this).focus();
                                    return;
                                }
                            }
                            else {
                                var expireDate = "20" + expireDate.substring(2).match(/.{1,2}/g).join('/');
                            }
                        }
                        var val = getServerValue('getshamsidate',
                            'Purchase',
                            '&GregorianDate=' + expireDate);
                        $(this).val(val);
                    }
                } else if (expireDate.length >= 1) {
                    Growl.Error(Lang.DateFormatErrorMsg, 5000)
                    $(this).val('');
                    $(this).focus();
                    return;
                }
            }
        });
        $('.dateexchange').click(function () {
            var oldID = _Context.id;
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // neuS_1  -->  1
            function showcallback(v, m, f) {
                if (v == 'OK') {
                    $('#e_' + id).val($('#HelicalDate').val());
                }
                _Context.id = oldID;
            }
            _Context.id = -1;
            var _url = 'get.aspx?op=GetHtml&table=purchase&view=dateexchange' + appendTime();
            showPopup(_url, showcallback, getButtons());
        });
    }

    function checkSellerNoSerial() {
        var sellerNoSerial = $('#SellerNOSerial').val();
        //if (sellerNoSerial !== "") {
        //    var count = toInt(getServerValue("checksellernoserial", "Purchase", "&SellerNoSerial=" + sellerNoSerial + "&PurchaseID=" + mID), 0);
        //    if (count > 0) {
        //        //$('#SellerNOSerial').val("");
        //        //Growl.Error(Lang.RepeatSellerNoSerial, 3000);
        //        alert(Lang.RepeatSellerNoSerial, 3000);
        //    }
        //}

        _url = 'get.aspx?op=Auto&table=Checks&qd=checksellernoserial&SellerNoSerial=' + sellerNoSerial + "&PurchaseID=" + mID;
        var repeatedNoserials = getServerRows(_url);
        var msg = Lang.RepeatSellerNoSerial + '\n';
        for (var i = 0; i < repeatedNoserials.length; i++) {
            if (repeatedNoserials[i] == "")
                continue;
            if (i == repeatedNoserials.length - 2)
                msg += repeatedNoserials[i];
            else
                msg += repeatedNoserials[i] + '\n';
        }
        if (sellerNoSerial && msg != Lang.RepeatSellerNoSerial + '\n')
            alert(msg);
    }


    // ------------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#MasterID').val(), -1);
    var applyTheOfferInServicePrice = toInt(getDrugStoreSettings('ApplyTheOfferInServicePrice'), 0)
    var manualNoSerial = toInt(getSettings('ManualNoSerial'), 0);
    if (manualNoSerial <= 0) {
        $('#NOSerial').attr('readonly', 'readonly');
        if (mID <= 0) {
            $('#SellerName').blur(function () {
                $('#NOSerial').val('');
            });
        }
    }
    if (mID == -1) {
        $('#ShowCode').attr('v', 1);
        addClick();
    }

    if (noAccessToDiscount)
        $('#FactorTotalDiscount').attr('readonly', 'readonly');

    //$('#SellerNOSerial').blur(checkSellerNoSerial);
    //storeMode = $.urlParam('menu') != 'accountinga';
    storeMode = !hasAccess("links", "mainmenu", "accounting") && !hasAccess("links", "mainmenu", "sales");
    storeMode = storeMode || $.urlParam('menu') == 'storea';

    var sellerBuyerNameValidtion = toInt(getSettings('SellerBuyerNameValidation'), 0);
    var isWarehouseTransfer = getServerValue('iswarehousereciept', 'Purchase', '&PurchaseID=' + mID);
    if (sellerBuyerNameValidtion == 1 && !storeMode && isWarehouseTransfer != 1) {
        $("#SellerName").addClass('validate[required]');
    }

    if (storeMode)
        $('.acc').hide();
    if (_Context.isAccountingVer)
        $('.noacc').hide();
    if ($('#PurchaseDiscount').val() == '')
        $('#PurchaseDiscount').val(0);

    if ($('#DueTopicTitle').val()) {
        mTreePathWasEmpty = false;
    }
    dateSelect('.dateSelect');
    setChecked('#BuyerShipment');
    setChecked('#BuyerOtherCosts');
    setChecked('#LabelCheckBox');
    setChecked('#ShowCode');
    setChecked('#DistributionShipmentPrice');
    setChecked('#OtherCostDistribute');
    setChecked('#ConsumerPriceCheckBox');
    setChecked('#UpdatePurchaseItemPriceBaseOnPricing');
    setValue("#PayStatus");
    setValue("#WorkflowStatus");
    setValue('#PayMethod');
    setValue('#PurchaseType');


    if (toInt($('#BuildOrderItemID').val(), -1) > 0) {
        $('#UpdatePurchaseItemPriceBaseOnPricingDiv').removeClass('hidden');
    }

    $('#DistributionShipmentPrice').click(distributionShipmentPriceClick);
    $('#OtherCostDistribute').click(distributionOtherCostsClick);

    if ($('#WorkflowStatus').val() == 1)
        $('.DesiredDocNo').hide();
    $('#BuyerShipment').click(updateFormTotal);
    $('#BuyerOtherCosts').click(updateFormTotal);

    $('#SellerNOSerial').blur(function () {
        checkSellerNoSerial();
        var sellerNo = $(this).val();
        var comment = $('#Comments').val();
        if (sellerNo != null && sellerNo != "")
            if (comment == null || comment == "")
                $('#Comments').val(Lang.SellerNoSerialComplete + " : " + sellerNo);
            else if (toInt(comment.indexOf(sellerNo), 0) <= -1)
                $('#Comments').val($('#Comments').val() + " " + Lang.SellerNoSerialComplete + " : " + sellerNo);
    });

    $('#DistributionTotalDiscount').click(function () {
        var table = $("#tableItems");
        var totalDiscount = toFloat($('#FactorTotalDiscount').val(), 0);

        var totalAmount = 0;
        $('.selectedfordistribution .storeserviceid', table).each(function () {
            var id = $(this).attr('id');
            id = id.substring(4);
            totalAmount += toFloat($('#a_' + id).val(), 0);
        });
        var className = '.selectedfordistribution';
        if (totalAmount <= 0) {
            totalAmount = toFloat($('#TotalAmount').val(), 0);
            className = 'tr';
        }

        var count, amount;
        $(className + ' .storeserviceid', table).each(function () {
            count = 0;
            amount = 0;
            var id = $(this).attr('id');
            id = id.substring(4);
            var price = toFloat($('#pr_' + id).val(), 0);
            var partialAmount = toFloat($('#a_' + id).val(), 0);
            var partialDiscount = toFloat($('#d_' + id).val(), 0);
            if (partialDiscount > 0 && partialAmount > 0) {
                //while (partialDiscount % partialAmount !== 0) {
                //    partialDiscount = partialDiscount - 1;
                //    count++;
                //}
                var newDiscount = (partialDiscount / partialAmount).toFixed(salePriceDecimalPoint);
                $('#pr_' + id).val(price - newDiscount);
                if (partialDiscount > (partialAmount * newDiscount)) {
                    $('#d_' + id).val((partialDiscount - (partialAmount * newDiscount)).toFixed(salePriceDecimalPoint));
                } else {
                    $('#d_' + id).val(0);
                }
                updatePrice('#a_' + id);
            }
        });

        count = 0;
        amount = 0;
        if (totalDiscount > 0 && totalAmount > 0) {

            //while (totalDiscount % totalAmount !== 0) {
            //    totalDiscount = totalDiscount - 1;
            //    count++;
            //}
            amount = (totalDiscount / totalAmount).toFixed(salePriceDecimalPoint);
            $(className + ' .storeserviceid', table).each(function () {
                var id = $(this).attr('id');
                id = id.substring(4);
                var price = toFloat($('#pr_' + id).val(), 0);
                $('#pr_' + id).val(price - amount);
                updatePrice('#a_' + id);
            });

            if (totalDiscount > (totalAmount * amount)) {
                $('#FactorTotalDiscount').val((totalDiscount - (totalAmount * amount)).toFixed(salePriceDecimalPoint));
                //count = 0;
            } else {
                $('#FactorTotalDiscount').val(0);
            }
        }
        updateTotal();
    });


    //$('#DistributionTotalDiscount').click(function () {
    //    var table = $("#tableItems");
    //    var totalDiscount = toFloat($('#TotalDiscount').val(), 0);

    //    var totalAmount = 0;
    //    $('.selectedfordistribution .storeserviceid', table).each(function () {
    //        var id = $(this).attr('id');
    //        id = id.substring(4);
    //        totalAmount += toFloat($('#a_' + id).val(), 0);
    //    });
    //    var className = '.selectedfordistribution';
    //    if (totalAmount <= 0) {
    //        totalAmount = toFloat($('#TotalAmount').val(), 0);
    //        className = 'tr';
    //    }
    //    var amount = 0;
    //    var count = 0;

    //    if (totalDiscount > 0 && totalAmount > 0) {

    //        while (totalDiscount % totalAmount !== 0) {
    //            totalDiscount = totalDiscount - 1;
    //            count++;
    //        }
    //        amount = totalDiscount / totalAmount;
    //        $(className + ' .storeserviceid', table).each(function () {
    //            var id = $(this).attr('id');
    //            id = id.substring(4);
    //            var price = toFloat($('#pr_' + id).val(), 0);
    //            $('#pr_' + id).val(price - amount);
    //            updatePrice('#a_' + id);
    //        });

    //        if (count > 0) {
    //            $('#FactorTotalDiscount').val(count);
    //            count = 0;
    //        } else {
    //            $('#FactorTotalDiscount').val(0);
    //        }
    //        $('tr .discount', table).val(0);
    //        updateTotal();
    //    }
    //});



    if ($("#ReceiptDate").val() == '')
        $("#ReceiptDate").val(_Context.today);

    $("#ReceiptDate").blur(function () {
        $("#Date").val($("#ReceiptDate").val());
    });
    if ($("#Date").val() == '')
        $("#Date").val($("#ReceiptDate").val());

    // MasterForm
    if (storeMode) {
        $('.popupTitle').html(Lang.Purchase);
        if ($("#StoreKeeperName").val() == '') {
            $("#StoreKeeperID").val(_Context.personnelID);
            $("#StoreKeeperName").val(_Context.personnelName);
        }
    }
    else {
        $('.popupTitle').html(Lang.PurchaseInvoice);
        if ($("#AccountantName").val() == '') {
            $("#AccountantID").val(_Context.personnelID);
            $("#AccountantName").val(_Context.personnelName);
        }
    }

    autoCompleteFree('Personnel', 'personnelselectauto', '#SellerName', '#SellerID', null
        , function (data, i, n, value) {
            //$('#SellerID').val('');
            return formatPersonnelItem(data);
        });

    autoCompleteFree('Personnel', 'personnelselectauto', '#ShipmentRelatedPersonName', '#ShipmentRelatedPersonID', null
        , function (data, i, n, value) {
            //$('#SellerID').val('');
            return formatPersonnelItem(data);
        });

    autoCompleteFree('Personnel', 'personnelselectauto', '#OtherCostsPersonName', '#OtherCostsPersonID', null
        , function (data, i, n, value) {
            //$('#SellerID').val('');
            return formatPersonnelItem(data);
        });

    if (!storeMode) {
        showPersonBook('#SellerID', true);
    }
    // autoComplete('Supplier', 'supplierauto', '#SupplierName', '#SupplierID');
    autoComplete('PayMethod', 'enumauto2', '#PayMethodName', '#PayMethodID');
    autoComplete('Stores', 'storeauto', '#StoreName', '#StoreID');
    if (!hasValuePositive($("#StoreID").val()))
        setDefault('Stores', 'firststore', "#StoreName", "#StoreID", null
            , 'get.aspx?op=Auto&table=Stores&qd=firststore&DesiredEntryTaskID=' + toInt($('#DesiredEntryTaskID').val(), 0) + appendTime());
    if (!hasGeneralAccess("selectstore", generalSettings)) {
        $('#StoreName').unautocomplete();
        $('#StoreName').attr('readonly', 'readonly');
    }

    if (mID > 0) {
        $('#StoreName').unautocomplete();
        $('#StoreName').attr('readonly', 'readonly');
    }

    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#DesiredDocNo', '#DesiredDocNo', null, formatDocumentAccounting, formatDocumentAccountingResultNew);

    // autoCompleteTreePath('#OweTreePathName', '#OweTreePath', '#OweSel');
    // autoCompleteTreePath('#DueTreePathName', '#DueTreePath', '#DueSel');
    // autoCompleteTreePath('#CashTreePathName', '#CashTreePath', '#CashSel');
    // autoCompleteTreePath('#CheckTreePathName', '#CheckTreePath', '#CheckSel');
    // autoCompleteTreePath('#DuedTreePathName', '#DuedTreePath', '#DuedSel');
    // autoCompleteTreePath('#ShipmentTreePathName', '#ShipmentTreePath', '#ShipmentSel');

    autoCompleteTreePath2('#OweTopicCode', '#OweTopicTitle', '#OweTreePath', '#OweSel');
    autoCompleteTreePath2('#DueTopicCode', '#DueTopicTitle', '#DueTreePath', '#DueSel');
    autoCompleteTreePath2('#CashTopicCode', '#CashTopicTitle', '#CashTreePath', '#CashSel');
    autoCompleteTreePath2('#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', '#CheckSel');
    autoCompleteTreePath2('#DuedTopicCode', '#DuedTopicTitle', '#DuedTreePath', '#DuedSel');
    autoCompleteTreePath2('#ShipmentTopicCode', '#ShipmentTopicTitle', '#ShipmentTreePath', null);
    autoCompleteTreePath2('#OtherCostsDueTopicCode', '#OtherCostsDueTopicTitle', '#OtherCostsDueTreePath', null);
    autoCompleteTreePathTyped('#DiscountTopicCode', '#DiscountTopicTitle', '#DiscountTreePath', '#DiscountSel', null, 8);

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

    //autoComplete('Trees', 'treestypedauto', '#ShipmentTopicTitle', null, function (event, data, formatted) {
    //    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
    //    var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
    //    if (hasChild || canHaveSubTree) {
    //        $('#ShipmentTopicCode').val('');
    //        $('#ShipmentTopicTitle').val('');
    //        $('#ShipmentTreePath').val('');
    //        if (hasChild)
    //            alert(Lang.HasChild);
    //        else
    //            alert(Lang.HasSubTreeBut);
    //    }
    //    else {
    //        $('#ShipmentTopicCode').val(data[4]);
    //        $('#ShipmentTopicTitle').val(data[9]);
    //        $('#ShipmentTreePath').val(data[0]);
    //    }
    //}, formatTreePath, function (data) { return data[9]; }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=0' + appendTime());

    // if (mID == -1)
    //  setDefault('Purchase', 'lastpurchaseowe', "#OweTreePathName", "#OweTreePath");

    $('#PurchaseDiscount,#ShipmentPrice,#VAT,#OtherCosts').blur(function () { updateTotal(); });
    $('#FactorTotalDiscount').blur(function () { updateTotal(); });
    checkAuto();


    // DetailForm
    if (hasValuePositive(mID)) {
        fillTable("get.aspx?op=GetXml&qd=purchaseitem&PurchaseID=" + mID, '#tableItems', addRow);
        fillTable("get.aspx?op=GetXml&qd=ignoredpurchaseitem&PurchaseID=" + mID, '#tableItemsIgnore', addRowIgnore);
        $(`.comment, .unitname, .saletype, .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .amount, .price, .shipmentpriceadded, .othercostsadded, .consumerprice, .saleworth, .ppercent, .profitpercent, .ExpireDate
        , .drugstoreoffer, .drugstoreofferitem, .projectlabel, .equipmentlabel, .personlabel, .series
        , .total, .totalsale, .discount, .tax, .svat`).blur(function () {
            checkExistsItem(this, 'id', '#seid_');
        });
        $(`.series`).blur(function () {
            $(this).val($(this).val().trim())
        });
        if (cntIgnore > 0) {
            $('.empty-row').hide();
        }
        $('.greaterunitamount, .littleunitamount, .middleunitamount').blur(function () { updatedDeliveredAmount(this); });
        $('.greaterunitamountignore, .littleunitamountignore, .middleunitamountignore').blur(function () { updatedDeliveredAmountIgnore(this); });
        $('.itemtotalprice').blur(function () { calcUnitPrice(this); });
        $('.itemsaleprice').blur(function () { calcSalePrice(this); });
        setChecked('.donotchangeprice');
        // just for calc remove title
        $('.price').each(function () {
            updatePrice(this);
        });
        $('.saleworth').blur(function () {
            saleworthBlur(this);
            updatePrice(this);
        });
        $('.ppercent').blur(function () {
            profitPercentBlur(this);
        });
        disableKeydownOnLastInputByName('Series');
        selectRow();
        dateExchange();
        if (applyTheOfferInServicePrice == 0) {
            $('.drugstoreofferitem').blur(function () {
                offerBlur(this)
            });
        }
    }
    viewControl();
    setChecked('#SeriesCheckBox');
    var repeat = $("#Repeat").val();
    if (toInt(repeat, 0) === 1) {
        $("#NOSerial").val("");
        $("#SellerNOSerial").val("");
        $("#MasterID").val(-1);
        $("#tableItems .remove").each(function () {
            removeRow($(this), 1);
        });
        _Context.id = -1;
    }
    $('#PurchaseType').change(purchaseTypeChange);
    purchaseTypeChange(true);
    $('#PayMethod').change(function () {
        updateTotal();
        PayMethodChange(true);
    });
    PayMethodChange(false);
    consumerPriceCheckBox();
    seriesCheckBox();
    labelCheckBox();
    showCodeCheckBox();
    autoPercentSign();
    //distributionShipmentPriceClick();
    $("#SearchByTitle2").change(function () {
        var searchTitle = $("#ChangeSearchTitle");
        if ($(this)[0].checked) {
            searchTitle.val("1");
        }
        else {
            searchTitle.val("0");
        }
        setServiceAutoComplete();
        if (document.activeElement.classList.contains('storeservicename'))
            document.activeElement.click();
    });
    if (storeMode) {
        $('.acc').hide();
        disableKeydownOnLastInputByName('Amount');//ExpireDate--->bug
    }
    $('.price, .saleworth, .amount, .discount, .tax, .svat, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount').blur(function () { updatePrice(this); });
    $('.priceignore, .saleworthignore, .amountignore, .littleunitamountignore, .greaterunitamountignore, .middleunitamountignore').blur(function () { updatePriceIgnore(this); });
    $('.price').focus(showPriceTooltip);
    $('.price').blur(function () {
        var id = $(this).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1);
        $('.alert-dismissable').remove();
        setTimeout(function () {
            if ($('#ConsumerPriceCheckBox').is(":checked")) {
                $('#cp_' + id).focus();
                $('#cp_' + id).select();
            }
            else {
                $('#sw_' + id).focus();
                $('#sw_' + id).select();
            }
        }, 20);
    });
    $('.saleworth').blur(function () { updateTotal(); });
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
                    //if (data[2] && data[2] != 0) {
                    //    //$('#a_' + id1).next().text('x')
                    //    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                    //}
                    //else {
                    //$('#a_' + id1).next().text(' ')
                    $('#ucc_' + id1).val('1');
                    //  }
                }
                , null, null, null, _autourl1);
        }
    });
    $('#tableItemsIgnore .storeservicenameignore').each(function () {
        var id = $(this).attr('id');
        id = id.substring(id.indexOf('_') + 1);
        var unitName = $('#uignore_' + id);
        var storeServiceId = $('#sidignore_' + id).val();
        if (storeServiceId > 0) {
            $(unitName).unautocomplete();
            var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + storeServiceId;
            autoComplete('Units', 'unitsauto', unitName, "#justfurfun",
                function (event, data, formatted) {
                    var id1 = $(event.target).attr('id');
                    id1 = id1.substring(id1.indexOf('_') + 1);
                    $(event.target).next().val(data[0]); // ID
                    //if (data[2] && data[2] != 0) {
                    //    //$('#a_' + id1).next().text('x')
                    //    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                    //}
                    //else {
                    //$('#a_' + id1).next().text(' ')
                    $('#uccignore_' + id1).val('1');
                    //  }
                }
                , null, null, null, _autourl1);
        }
    });
    autoCompleteFree('Equipment', 'equipmentchildsauto', "#tableItems .equipmentlabel", "#justfurfun"
        , autoPostPack
        , function (data) {
            return data[1];
        });

    autoCompleteFree('Ward', 'wardchildsauto', "#tableItems tr:last .projectlabel", "#justfurfun"
        , autoPostPack
        , function (data) {
            return data[1];
        });


    autoComplete('Personnel', 'personnelaccauto', "#tableItems tr:last .personlabel", "#justfurfun"
        , autoPostPack
        , function (data, i, n, value) {
            return data[1];
        });

    // for current items : the user should not change the StoreServices
    //autoComplete('StoreServices', 'storeserviceauto', "#tableItems .storeservicename", "#justfurfun"
    //   , autoPostPackStoreService
    //  , function (data, i, n, value) {
    //      return data[1] + ' (' + data[2] + ')';
    //  });
    function removeRow($who, repeat) {
        var id = $who.attr('id'); // r_1
        id = id.substring(id.indexOf('_') + 1); // r_1  -->  1
        if (repeat === 1) {
            $('#id_' + id).val(-1);
        }
        $('#se_' + id).val(""); // StoreServiceName
        $('#se_' + id).next().val(-1); // StoreServiceID
        $('#a_' + id).val(''); // amount
        $('#pr_' + id).val(''); // price
        $('#sw_' + id).val(""); //saleworth
        $('#t_' + id).val(0); //totalPreice
        $('#spa_' + id).val(0); // shipmentpriceadedd
        $('#ta_' + id).val(0); // tax
        $('#sv_' + id).val(0); // single vat
        $('#guc_' + id).val(0);// graterunitcontext
        updateTotal();
        $who.parent().parent().parent().parent().hide();
        $('.ProductionDate', $who.parent().parent().parent().parent()).attr('name', 'ProductionDate');
        $('.ExpireDate', $who.parent().parent().parent().parent()).attr('name', 'ExpireDate');
        //$('.donotchangeprice', $who.parent().parent().parent().parent()).attr('name', 'DoNotChangePrice');
        $who.parent().parent().parent().parent().find(':input').removeClass();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    function removeRowIgnore($who, repeat) {
        var id = $who.attr('id'); // r_1
        id = id.substring(id.indexOf('_') + 1); // r_1  -->  1
        if (repeat === 1) {
            $('#idignore_' + id).val(-1);
        }
        $('#seignore_' + id).val(""); // StoreServiceName
        $('#seignore_' + id).next().val(-1); // StoreServiceID
        $('#aignore_' + id).val(''); // amount
        $('#prignore_' + id).val(''); // price
        $('#swignore_' + id).val(""); //saleworth
        $('#tignore_' + id).val(0); //totalPreice
        $('#spaignore_' + id).val(0); // shipmentpriceadedd
        $('#taignore_' + id).val(0); // tax
        $('#svignore_' + id).val(0); // single vat
        $('#gucignore_' + id).val(0);// graterunitcontext
        $who.parent().parent().parent().parent().hide();
        //$('.donotchangeprice', $who.parent().parent().parent().parent()).attr('name', 'DoNotChangePrice');
        $who.parent().parent().parent().parent().find(':input').removeClass();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    $('.remove').click(function () {
        var element = $(this);
        doConfirm(function () {
            removeRow(element);
        }, Lang.ConfirmDelete);
    });
    $('.removeignore').click(function () {
        var element = $(this);
        doConfirm(function () {
            removeRowIgnore(element);
        }, Lang.ConfirmDelete);
    });
    function setServiceAutoComplete() {
        $(".storeservicename").unautocomplete();
        var more = null; //'Model=' + supplier;
        var qd = "servicepriceauto";
        var searchTitleType = $("#ChangeSearchTitle").val();
        if (searchTitleType == "1") {
            qd = "servicepriceautotitle2";
            $("#SearchByTitle2").attr("checked", "checked");
        }
        else {
            $("#SearchByTitle2").removeAttr("checked");
        }
        autoCompleteFree('ServicePrice', qd, "#tableItems .storeservicename", "#tableItems .storeserviceid"
            , autoPostPackServicePrice
            , function (data, i, n, value) {
                return formatServicePrice(data, null, searchTitleType);
            }, null, more, null);
    }
    function setIgnoredServiceAutoComplete() {
        $(".storeservicenameignore").unautocomplete();
        var more = null; //'Model=' + supplier;
        var qd = "servicepriceauto";
        var searchTitleType = $("#ChangeSearchTitle").val();
        if (searchTitleType == "1") {
            qd = "servicepriceautotitle2";
            $("#SearchByTitle2").attr("checked", "checked");
        }
        else {
            $("#SearchByTitle2").removeAttr("checked");
        }
        autoCompleteFree('ServicePrice', qd, "#tableItemsIgnore .storeservicenameignore", "#tableItemsIgnore .storeserviceidignore"
            , autoPostPackServicePriceIgnore
            , function (data, i, n, value) {
                return formatServicePrice(data, null, searchTitleType);
            }, null, more, null);
    }
    function saleworthBlur(elm) {
        var id = $(elm).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1); // neuS_1  -->  1
        var saleWorth = toFloat($(elm).val(), 0);
        var buyPrice = toFloat($('#pr_' + id).val(), 1);
        if (buyPrice <= 0)
            buyPrice = 1;
        var ProfitPercent = ((saleWorth / buyPrice) * 100) - 100;
        if (ProfitPercent < 0)
            ProfitPercent = 0;
        $(elm).attr('title', ProfitPercent.toFixed(2) + ' %');
        $('#pp_' + id).val(ProfitPercent.toFixed(2).replace('.00', ''));
    }
    var estimateSaleWorthByPercent = false;
    function profitPercentBlur(elm) {
        var id = $(elm).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1); // neuS_1  -->  1
        var percent = toFloat($(elm).val().replace('%', ''), 0);
        if (percent > 0) {
            var saleWorth = toFloat($('#sw_' + id).val(), 0);
            var buyPrice = toFloat($('#pr_' + id).val(), 0);
            if (buyPrice <= 0)
                buyPrice = 1;
            if (saleWorth <= 0 || estimateSaleWorthByPercent) {
                var saleWorth = buyPrice + ((buyPrice * percent) / 100);
                $('#sw_' + id).val(numberWithCommas(saleWorth.toFixed(2)));
                estimateSaleWorthByPercent = true;
                var salePrice = $('#sw_' + id).val();
                var amount = $('#a_' + id).val();
                var unitCarrency = toFloat($('#ucc_' + id).val(), 1);
                var totalSalePrice = toFloat_New(salePrice, 0) * toFloat(amount, 0) * unitCarrency;
                $('#ts_' + id).val(totalSalePrice.toFixed(_Context.decimalPoints));
                updatePrice();
            }
        }
    }
    function addClick(excel) {
        /*if (!hasValuePositive($('#SupplierID').val())) {
    alert(Lang.ChooseSupplier);
    return;
    }*/
        var table = $('#tableItems');
        $('tr:last', table).after(addRow(excel ? excel : null, excel ? true : false));
        viewControl();
        $('#tableItems tr:last .saleworth').blur(function () { saleworthBlur(this); });
        $('#tableItems tr:last .ppercent').blur(function () { profitPercentBlur(this) });
        selectRow();
        consumerPriceCheckBox();
        seriesCheckBox();
        labelCheckBox();
        showCodeCheckBox();
        //distributionShipmentPriceClick();
        if ($('#SeriesCheckBox').is(":checked")) {
            disableKeydownOnLastInputByName('Series');
        } else if ($('#LabelCheckBox').is(":checked")) {
            disableKeydownOnLastInputByName('PersonLabel');
        } else {
            disableKeydownOnLastInputByName('Tax');
        }
        if (!excel)
            Growl.Notice(Lang.RowAddedSuccessfully);
        var lastRow = $('tr:last', table);
        dateSelect('#tableItems tr:last .dateSelect');
        if (storeMode) {
            $('.acc').hide();
            disableKeydownOnLastInputByName('Amount');//ExpireDate--->bug
        }
        dateExchange();
        /* autoCompleteFree('Units', 'enumauto', "#tableItems tr:last .unitname", "#justfurfun"
             , tableAutoPostPack
             , formatItemNameCode);*/
        // for new items : read from ServicePrices
        //var supplier = $("#SupplierID").val();
        //var more = null; //'Model=' + supplier;
        //autoCompleteFree('ServicePrice', 'servicepriceauto', "#tableItems tr:last .storeservicename", "#justfurfun"
        //    , autoPostPackServicePrice
        //    , function (data, i, n, value) {
        //        return formatServicePrice(data);
        //    }, null, more, null);
        setServiceAutoComplete();

        autoCompleteFree('Equipment', 'equipmentchildsauto', "#tableItems tr:last .equipmentlabel", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });

        autoCompleteFree('Ward', 'wardchildsauto', "#tableItems tr:last .projectlabel", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });


        autoComplete('Personnel', 'personnelaccauto', "#tableItems tr:last .personlabel", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            });

        // Handle barcode reader
        $(`.comment, .unitname, .saletype, .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .amount, .price, .shipmentpriceadded, .othercostsadded, .consumerprice, .saleworth, .ppercent, .profitpercent, .ExpireDate
        , .drugstoreoffer, .drugstoreofferitem, .projectlabel, .equipmentlabel, .personlabel, .series
        , .total, .totalsale, .discount, .tax, .svat`, lastRow).blur(function () {
            checkExistsItem(this, 'id', '#seid_');
        });
        $(`.series`, lastRow).blur(function () {
            $(this).val($(this).val().trim())
        });
        $("#tableItems tr:last .storeservicename").blur(function () {
            // se_id, sid_id
            var me = $(this);
            var meID = me.attr('id'); // se_1
            var rowId = meID.substring(meID.indexOf('_') + 1);
            var meSID = '#seid_' + rowId;
            var barcode = $(this).val();
            var stsID = me.next().val(); // StoreServiceID
            if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003

                    var expireDate = '20' + barcode.substring(40, 46).match(/.{1,2}/g).join('/');
                    var val = getServerValue('getshamsidate',
                        'Purchase',
                        '&GregorianDate=' + expireDate);
                    $('#e_' + rowId).val(val);
                    barcode = barcode.substring(3, 16);
                }
                // it is a barcode
                barcode = fa2En(barcode);
                if (!checkServiceBarCode(me, meID, meSID, barcode)) {
                    if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                        $(me).val('');
                        $('#e_' + rowId).val('');
                        setTimeout(function () { $(me).focus(); }, 10);
                    }
                }
            }
        });
        $('.remove', lastRow).click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRow(element);
            }, Lang.ConfirmDelete);
        });
        $('.neuS', lastRow).click(function () {

            if (!hasAccess("stores", "stores", "service")) {
                Growl.Error(Lang.AccessToThisPageIsProhibited);
                return false;
            }

            var oldID = _Context.id;
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // neuS_1  -->  1
            function showcallback(v, m, f) {
                if (v == 'OK') {
                    $('.StartDate').attr('name', 'StartDate');
                    $('.EndDate').attr('name', 'EndDate');
                    $('.StartDatesp').attr('name', 'StartDatesp');
                    var qry = (_Context.id == -1) ? 'serviceinsert' : 'serviceupdate';
                    masterscallbackScalar(v, m, f, 'Service', qry, 'Normal,ServiceRelation,PanelServices,ServiceItems,ServicePrice,ServiceSpeciality,ServiceUnits,GroupingMember,ServiceVariate,ServiceProperties,ServiceMeta'
                        , 'normalupdate,servicerelationupdate,panelserviceupdate,serviceitemupdate,servicepriceupdate,servicespecialityupdate,serviceunitsupdate,servicegroupingupdate,servicevariateupdate,servicepropertiesupdate,servicemetaupdate'
                        , 'normalinsert,servicerelationinsert,panelserviceinsert,serviceiteminsert,servicepriceinsert,servicespecialityinsert,serviceunitsinsert,servicegroupinginsert,servicevariateinsert,servicepropertiesinsert,servicemetainsert'
                        , 'normaldelete,servicerelationdelete,panelservicedelete,serviceitemdelete,servicepricedelete,servicespecialitydelete,serviceunitsdelete,servicegroupingdelete,servicevariatedelete,servicepropertiesdelete,servicemetadelete'
                        , 'KitID,RelatedID,SubServiceID,ItemName,ModelName,SpecialtyID,UnitsName,GroupingID,VarBarCode,Property1,MetaID'
                        , null, '#subDetailForm');

                    if (!_Context.success)
                        return false;
                    $('#se_' + id).next().val(0);
                    var _autourl = 'get.aspx?op=Auto&table=Service&qd=servicefirstmodelandallunit&ServiceID=' + _Context.resultID + appendTime();
                    var data = getServerValues(_autourl);
                    $('#se_' + id).val(data[1]);//servicename
                    $('#seid_' + id).val(data[0]);//servicepriceid
                    $('#u_' + id).val(data[3]);//unitname
                    $('#u_' + id).next().val(data[2]);//unitid
                    $('#serviceid_' + id).val(_Context.resultID);//serviceid
                    // setDefaultByTitle('Service', 'servicefirstmodel', '#se_' + id, '#seid_' + id, _Context.resultID)
                    //$('#PayCheckID').val(_Context.resultID);
                    $('#guc_' + id).val(data[4]);
                    $('#gua_' + id).attr('title', data[4]);
                    $('#muc_' + id).val(data[5]);
                    $('#mua_' + id).attr('title', data[5]);
                }
                _Context.id = oldID;
            }
            var serviceId = toInt($('#serviceid_' + id).val(), -1);
            if (serviceId <= 0)
                serviceId = -1;
            _Context.id = serviceId;
            var _url = 'get.aspx?op=GetHtml&table=service&qd=servicedetail&id=' + serviceId + '&ParentRelatedID=-1' + appendTime();
            showPopup(_url, showcallback, getButtons());
        });

        $('.greaterunitamount, .littleunitamount, .middleunitamount', lastRow).blur(function () { updatedDeliveredAmount(this); });
        $('.price, .saleworth, .amount, .discount, .tax, .svat, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
        $('.price', lastRow).focus(showPriceTooltip);
        $('.price', lastRow).blur(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1);
            $('.alert-dismissable').remove();
            setTimeout(function () {
                if ($('#ConsumerPriceCheckBox').is(":checked")) {
                    $('#cp_' + id).focus();
                    $('#cp_' + id).select();
                }
                else {
                    $('#sw_' + id).focus();
                    $('#sw_' + id).select();
                }
            }, 20);
        });
        $('.saleworth', lastRow).blur(function () { updateTotal(); });
        if (applyTheOfferInServicePrice == 0) {
            $('.drugstoreofferitem', lastRow).blur(function () {
                offerBlur(this)
            });
        }
        $('.itemtotalprice', lastRow).blur(function () { calcUnitPrice(this); });
        $('.itemsaleprice', lastRow).blur(function () { calcSalePrice(this); });
        commaInputs();
        monetaryKeys();
        // Focus the input used for StoreServiceName
        $('.excluded', lastRow).click(function () {
            if (this.checked)
                $(this).closest('tr').addClass('includedExcludedRow');
            else
                $(this).closest('tr').removeClass('includedExcludedRow');
            updateTotal();
        });

        setTimeout(function () {
            $("#tableItems tr:last .storeservicename").focus();
        }, 10);

    }
    function addClickIgnore(excel) {
        /*if (!hasValuePositive($('#SupplierID').val())) {
    alert(Lang.ChooseSupplier);
    return;
    }*/
        var table = $('#tableItemsIgnore');
        $('tr:last', table).after(addRowIgnore(excel ? excel : null, excel ? true : false));
        viewControl();
        $('#tableItemsIgnore tr:last .saleworthignore').blur(function () { saleworthBlur(this); });
        $('#tableItemsIgnore tr:last .ppercentignore').blur(function () { profitPercentBlur(this) });
        selectRow();
        consumerPriceCheckBox();
        seriesCheckBox();
        labelCheckBox();
        showCodeCheckBox();
        //distributionShipmentPriceClick();
        if ($('#SeriesCheckBox').is(":checked")) {
            disableKeydownOnLastInputByName('Series');
        } else if ($('#LabelCheckBox').is(":checked")) {
            disableKeydownOnLastInputByName('PersonLabel');
        } else {
            disableKeydownOnLastInputByName('Tax');
        }
        if (!excel)
            Growl.Notice(Lang.RowAddedSuccessfully);
        var lastRow = $('tr:last', table);
        dateSelect('#tableItemsIgnore tr:last .dateSelect');
        if (storeMode) {
            $('.acc').hide();
            disableKeydownOnLastInputByName('Amount');//ExpireDate--->bug
        }
        dateExchange();
        /* autoCompleteFree('Units', 'enumauto', "#tableItems tr:last .unitname", "#justfurfun"
             , tableAutoPostPack
             , formatItemNameCode);*/
        // for new items : read from ServicePrices
        //var supplier = $("#SupplierID").val();
        //var more = null; //'Model=' + supplier;
        //autoCompleteFree('ServicePrice', 'servicepriceauto', "#tableItems tr:last .storeservicename", "#justfurfun"
        //    , autoPostPackServicePrice
        //    , function (data, i, n, value) {
        //        return formatServicePrice(data);
        //    }, null, more, null);
        setIgnoredServiceAutoComplete();

        autoCompleteFree('Equipment', 'equipmentchildsauto', "#tableItemsIgnore tr:last .equipmentlabel", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });

        autoCompleteFree('Ward', 'wardchildsauto', "#tableItemsIgnore tr:last .projectlabel", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });


        autoComplete('Personnel', 'personnelaccauto', "#tableItemsIgnore tr:last .personlabel", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            });

        // Handle barcode reader
        $("#tableItemsIgnore tr:last .storeservicenameignore").blur(function () {
            // se_id, sid_id
            var me = $(this);
            var meID = me.attr('id'); // se_1
            var rowId = meID.substring(meID.indexOf('_') + 1);
            var meSID = '#seidignore_' + rowId;
            var barcode = $(this).val();
            var stsID = me.next().val(); // StoreServiceID
            if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003

                    var expireDate = '20' + barcode.substring(40, 46).match(/.{1,2}/g).join('/');
                    var val = getServerValue('getshamsidate',
                        'Purchase',
                        '&GregorianDate=' + expireDate);
                    $('#eignore_' + rowId).val(val);
                    barcode = barcode.substring(3, 16);
                }
                // it is a barcode
                barcode = fa2En(barcode);
                if (!checkServiceBarCode(me, meID, meSID, barcode)) {
                    if (!checkServiceVariateBarCodeIgnore(me, meID, meSID, barcode)) {
                        $(me).val('');
                        $('#eignore_' + rowId).val('');
                        setTimeout(function () { $(me).focus(); }, 10);
                    }
                }
            }
        });
        $('.removeignore', lastRow).click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRowIgnore(element);
            }, Lang.ConfirmDelete);
        });

        $('.greaterunitamountignore, .littleunitamountignore, .middleunitamountignore', lastRow).blur(function () { updatedDeliveredAmountIgnore(this); });
        $('.priceignore, .saleworthignore, .amountignore, .littleunitamountignore, .greaterunitamountignore, .middleunitamountignore', lastRow).blur(function () { updatePriceIgnore(this); });
        //$('.priceignore', lastRow).focus(showPriceTooltip);
        //$('.priceignore', lastRow).blur(function () {
        //    var id = $(this).attr('id');
        //    id = id.substring(id.indexOf('_', 0) + 1);
        //    $('.alert-dismissable').remove();
        //    setTimeout(function () {
        //        if ($('#ConsumerPriceCheckBox').is(":checked")) {
        //            $('#cp_' + id).focus();
        //            $('#cp_' + id).select();
        //        }
        //        else {
        //            $('#sw_' + id).focus();
        //            $('#sw_' + id).select();
        //        }
        //    }, 20);
        //});
        //$('.saleworth', lastRow).blur(function () { updateTotal(); });
        //if (applyTheOfferInServicePrice == 0) {
        //    $('.drugstoreofferitem', lastRow).blur(function () {
        //        offerBlur(this)
        //    });
        //}
        //$('.itemtotalprice', lastRow).blur(function () { calcUnitPrice(this); });
        //$('.itemsaleprice', lastRow).blur(function () { calcSalePrice(this); });
        $('.included', lastRow).click(function () {
            if (this.checked)
                $(this).closest('tr').addClass('includedExcludedRow');
            else
                $(this).closest('tr').removeClass('includedExcludedRow');
            updateTotal();
        });
        commaInputs();
        monetaryKeys();
        // Focus the input used for StoreServiceName

        setTimeout(function () {
            $("#tableItemsIgnore tr:last .storeservicenameignore").focus();
        }, 10);

    }
    function checkServiceBarCode(me, meID, meSID, barcode) {
        var table = $("#tableItems");
        var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=servicepricebarcodeauto' + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            return false;
        }
        if (row && row.length && row.length > 10) {
            // -----------------------------------
            // check if the service is already used, just increase the number
            var already = false;
            var litelAmountElm = $('#lua_' + meID.substring(meID.indexOf('_') + 1));
            //$('tr .servicepriceid', table).each(function () {
            //    if ($(this).attr('id') != meSID) {
            //        if ($(this).val() == row[0]) {
            //            var v = toInt($(this).parent().find('.ServiceVariateID').val(), 0);
            //            if (v == 0) {
            //                already = true;
            //                me.val('');
            //                var aID = $(this).attr('id');
            //                var _cnt = aID.substring(aID.indexOf('_') + 1);
            //                //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
            //                //updatePrice($('#a_' + _cnt));
            //                litelAmountElm = $('#lua_' + _cnt);
            //                litelAmountElm.val(toInt(litelAmountElm.val(), 0) + 1);
            //                litelAmountElm.blur();
            //                updatePrice(litelAmountElm);
            //                setTimeout(function () {
            //                    $(me).focus();
            //                },
            //                    1);
            //            }
            //        }
            //    }
            //});
            if (!already) {
                setServiceData(me, row, 1);
                setServicePrices(me, row);
                //setTimeout(function () {
                me.val(row[1]);
                // }, 5);
                updatePrice(me);
                setTimeout(function () {
                    litelAmountElm.focus().select();
                }, 5);
                // addClick();
            }
        }
        return true;
    }
    function checkServiceVariateBarCode(me, meID, meSID, barcode) {
        var table = $("#tableItems");
        var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=servicepricevariatebarcodeauto' + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            return false;
        }
        if (row && row.length && row.length > 10) {
            var varID = -1;
            // ServiceVariate
            if (row[18] > 0)
                varID = row[18];
            // -----------------------------------
            // check if the service is already used, just increase the number
            var already = false;
            var litelAmountElm = $('#lua_' + meID.substring(meID.indexOf('_') + 1));
            //$('tr .servicepriceid', table).each(function () {
            //    if ($(this).attr('id') != meSID) {
            //        if ($(this).val() == row[0]) {
            //            // check variate
            //            if (varID != -1 && toInt(varID) > 0) {
            //                // parent = td
            //                var v = $(this).parent().find('.ServiceVariateID').val();
            //                if (v != varID)
            //                    return;
            //            }
            //            already = true;
            //            me.val('');
            //            var aID = $(this).attr('id');
            //            var _cnt = aID.substring(aID.indexOf('_') + 1);
            //            //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
            //            //updatePrice($('#a_' + _cnt));
            //            litelAmountElm = $('#lua_' + _cnt);
            //            litelAmountElm.val(toInt(litelAmountElm.val(), 0) + 1);
            //            litelAmountElm.blur();
            //            updatePrice(litelAmountElm);
            //            setTimeout(function () {
            //                $(me).focus();
            //            },
            //                1);
            //        }
            //    }
            //});
            if (!already) {
                setServiceData(me, row, 1);
                setServicePrices(me, row);
                //setTimeout(function () {
                me.val(row[1]);
                // }, 5);
                updatePrice(me);
                setTimeout(function () {
                    litelAmountElm.focus().select();
                }, 5);
                //addClick();
            }
        }
        return true;
    }
    function checkServiceVariateBarCodeIgnore(me, meID, meSID, barcode) {
        var table = $("#tableItems");
        var _autourl = 'get.aspx?op=Auto&table=ServicePrice&qd=servicepricevariatebarcodeauto' + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            return false;
        }
        if (row && row.length && row.length > 10) {
            var varID = -1;
            // ServiceVariate
            if (row[18] > 0)
                varID = row[18];
            // -----------------------------------
            // check if the service is already used, just increase the number
            var already = false;
            var litelAmountElm = $('#luaignore_' + meID.substring(meID.indexOf('_') + 1));
            //$('tr .servicepriceid', table).each(function () {
            //    if ($(this).attr('id') != meSID) {
            //        if ($(this).val() == row[0]) {
            //            // check variate
            //            if (varID != -1 && toInt(varID) > 0) {
            //                // parent = td
            //                var v = $(this).parent().find('.ServiceVariateID').val();
            //                if (v != varID)
            //                    return;
            //            }
            //            already = true;
            //            me.val('');
            //            var aID = $(this).attr('id');
            //            var _cnt = aID.substring(aID.indexOf('_') + 1);
            //            //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
            //            //updatePrice($('#a_' + _cnt));
            //            litelAmountElm = $('#lua_' + _cnt);
            //            litelAmountElm.val(toInt(litelAmountElm.val(), 0) + 1);
            //            litelAmountElm.blur();
            //            updatePrice(litelAmountElm);
            //            setTimeout(function () {
            //                $(me).focus();
            //            },
            //                1);
            //        }
            //    }
            //});
            if (!already) {
                setServiceDataIgnore(me, row, 1);
                setServicePrices(me, row);
                //setTimeout(function () {
                me.val(row[1]);
                // }, 5);
                updatePriceIgnore(me);
                setTimeout(function () {
                    litelAmountElm.focus().select();
                }, 5);
                //addClick();
            }
        }
        return true;
    }
    $('.add').click(function () {
        addClick();
        autoPercentSign();
    });
    $('.addignore').click(function () {
        addClickIgnore();
        autoPercentSign();
    });
    $('#CashPrice,#CheckPrice,#OwedPrice').blur(setRequireds);
    setRequireds();

    function showPriceTooltip() {
        var servicepriceid = $(this).closest('tr').find('.servicepriceid').val();
        var storeserviceid = $(this).closest('tr').find('.storeserviceid').val();
        if (!servicepriceid)
            servicepriceid = 0;
        if (!storeserviceid)
            storeserviceid = 0;
        var lastBuyPrice = 0;
        var html = '<table class="pricetooltiptable"><td>' + Lang.Store + '</td><td>' + Lang.Price + '</td><td>' + Lang.No + '</td><td>' + Lang.FactorDate + '</td><td>' + Lang.Seller + '</td></tr>';
        iterateRows("get.aspx?op=GetXml&qd=servicepricepurchases&ServicePriceID=" + servicepriceid + '&StoreServiceID=' + storeserviceid, function (node) {
            lastBuyPrice = getNodeVal(node, "Price");
            html += '<tr>';
            html += '<td>' + getNodeVal(node, "StoreTitle") + '</td>';
            html += '<td>' + numberWithCommas(lastBuyPrice) + '</td>';
            html += '<td>' + getNodeVal(node, "NOSerial") + '</td>';
            html += '<td>' + getNodeVal(node, "ReceiptDate") + '</td>';
            html += '<td>' + getNodeVal(node, "SellerName") + '</td>';
            html += '</tr>';
        });
        html += '</table>';

        if (mID < 0) {
            $(this).blur(function () {
                var currentBuyPrice = toFloat($(this).closest('tr').find('.price').val(), 0);
                lastBuyPrice = toFloat(lastBuyPrice);
                if (lastBuyPrice > 0 && currentBuyPrice > 0) {
                    var scale = lastBuyPrice * 0.1;
                    var change = (currentBuyPrice - lastBuyPrice) < 0 ? -1 * (currentBuyPrice - lastBuyPrice) : (currentBuyPrice - lastBuyPrice);
                    if (change >= scale) {
                        $(this).closest('tr').addClass("orangbg");
                    }
                    else {
                        $(this).closest('tr').removeClass("orangbg");
                    }
                }
            });
        }

        $('#TolTipDiv').find('.alert').remove();
        $('#TolTipDiv').find('.alert').remove();
        $('<div class="alert alert-success alert-dismissable pricetooltiptablediv" style="position:absolute;z-index:1000">' + html +
            '<button type="button" class="close" ' +
            'data-dismiss="alert" aria-hidden="true">' +
            '&times;' +
            '</button>' +
            '</div>').appendTo($('#TolTipDiv'));
        //alert(html);
    };

    insertValidation();
    monetaryInputsSet(null, '#ReceiptDate');
    commaInputs();
    percentInputsSet();
    updateTotal();

    $('#newCheck').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                //generalOKScalar(v, m, f, 'paycheckupdate', 'paycheckinsert', 'PayCheck', '#subDetailForm');
                var qry = 'paycheckinsert';
                var extraQ = 'paycheckinsertdocument';
                newMasterscallback(v, m, f, 'PayCheck', qry, 'PayCheckItems,PayCheckPurchase', 'paycheckitemsupdate,paycheckpurchaseupdate', 'paycheckitemsinsert,paycheckpurchaseinsert'
                    , 'paycheckitemsdelete,paycheckpurchasedelete', 'TreePaths,PurchaseSelected', extraQ, '#subDetailForm', paycheckShow);
                if (!_Context.success)
                    return false;
                $('#PayCheckName').val(f.Serial);
                $('#CheckPrice').val(numberWithCommasOrNull(toFloat_New(f.Amount, 0)));
                autoSumOnComplexPayMethod();
                $('#PayCheckID').val(_Context.resultID);
            }
            _Context.id = oldID;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=PayCheck&qd=paycheck&id=-1&ReceiverName=' + encodeURIComponent($('#SellerName').val())
            + "&ReceiverID=" + $('#SellerID').val() + "&FromPurchase=1&FromPurchaseFieldController=1&Amount=0" + fromMonetary($('#DuedPrice').val(), null) + appendTime();
        showPopup(_url, showcallback, getButtons());
    });
    function paycheckShow() { };

    $('#UpdateCurrentServicesPrice').click(function () {
        if (_Context.id != -1) {
            var isOk = getServerValue('updateservicepriceincurrentpurchase', 'PurchaseItems', '&PurchaseID=' + _Context.id);
            if (isOk) {
                Growl.Notice(Lang.Success);
            } else {
                Growl.Notice(Lang.Failed);
            }
        } else {
            alert(Lang.purchaseM6);
        }
    });

    if (mID > 0) {
        //uploadify('#ChooseFile', '#FileName', '#StartUpload', 'workflow/purchase/' + mID
        //           , function (fileName) {
        //               $('#FileNameDisplay').html(fileName);
        //           });
        var path = 'workflow/purchase/' + mID;
        setFile("#FileName", path, true);
        var imageUpload = $('#ImageUpload');
        FileUploadEvents(imageUpload, path, false, false);
        $('#workflowtasks').html(showWorkflowTasks(mID, WorkflowTypeEnum.Purchase));
    }
    else
        $('.transDiv').hide();

    // Check access for finalized factors:
    if ($('#WorkflowStatus').val() == 1) {
        if (hasAccess("sales", "purchase", "price") && hasAccess("sales", "purchase", "count")) {
            // it can do everything: add / delete / edit
        }
        else if (hasAccess("sales", "purchase", "count")) {
            // it can not do add or delete
            // it can not change price
            // it can change amount
            $('.add').remove();
            $('.remove').remove();
            $('.price, .saleworth').attr('readonly', true);
        }
        else if (hasAccess("sales", "purchase", "price")) {
            // it can not do add or delete
            // it can not change price
            // it can change amount
            $('.add').remove();
            $('.remove').remove();
            $('.amount').attr('readonly', true);
        }
        else {
            // it can do nothing
            $('.add').remove();
            $('.remove').remove();
            $('.price, .saleworth').attr('readonly', true);
            $('.amount').attr('readonly', true);
            $('.unitname').attr('readonly', true);
        }
    }
    $('#SellerName').focus();

    $('#CreateStoreDraft')
        .click(function () {
            if (mID > 0) {
                var ok = getServerValue('createstoredraftfrompurchase', 'Purchase', '&PurchaseID=' + mID);
                if (toInt(ok, 0) === 1) {
                    Growl.Error(Lang.StoreDraftHasBeenCreated, 3000);
                } else if (toInt(ok, 0) === 0) {
                    Growl.Error(Lang.NoConfirmedPurchase, 3000);
                } else if (toInt(ok, 0) === 2) {
                    Growl.Notice(Lang.Success, 3000);
                } else {
                    Growl.Error(Lang.Error, 3000);
                }
            } else {
                Growl.Error(Lang.PlaseSaveIt, 4000);
            }
        });

    $('#CreateDrugstoreStoreDraft')
        .click(function () {
            if (mID > 0) {
                var transferBetweenDrugStores_Out_TaskId = toInt(getDrugStoreSettings('TransferBetweenDrugStores_Out'), 0);
                var ok = getServerValue('createdrugstorestoredraftfrompurchase', 'Purchase', '&PurchaseID=' + mID + '&DesiredEntryTaskId=' + transferBetweenDrugStores_Out_TaskId);
                if (toInt(ok, 0) === 1) {
                    Growl.Error(Lang.StoreDraftHasBeenCreated, 3000);
                } else if (toInt(ok, 0) === 0) {
                    Growl.Error(Lang.NoConfirmedPurchase, 3000);
                } else if (toInt(ok, 0) === 2) {
                    Growl.Notice(Lang.Success, 3000);
                } else {
                    Growl.Error(Lang.Error, 3000);
                }
            } else {
                Growl.Error(Lang.PlaseSaveIt, 4000);
            }
        });


    if (mID < 0) {
        $('#MonetaryUnitID').val(_Context.monetaryUnitId);
    }
    function viewControl() {
        if (isDrugStore === 1) {
            let showOtherUnits = false;
            $('.greaterunitamount').each(function () {
                if (toFloat($(this).val(), -1) > 0) {
                    showOtherUnits = true;
                    return false;
                }
            });
            $('.greaterunitamountignore').each(function () {
                if (toFloat($(this).val(), -1) > 0) {
                    showOtherUnits = true;
                    return false;
                }
            });
            if (!showOtherUnits) {
                $('.middleunitamount').each(function () {
                    if (toFloat($(this).val(), -1) > 0) {
                        showOtherUnits = true;
                        return false;
                    }
                });
                $('.middleunitamountignore').each(function () {
                    if (toFloat($(this).val(), -1) > 0) {
                        showOtherUnits = true;
                        return false;
                    }
                });
            }
            if (_options.viewController == interfaceEnum.DrugStore) {
                if (showPredefinedUnitsInPurchaseForm !== 1 && !showOtherUnits) {
                    $('.notdraugstore').addClass('hidden');
                    $('.littleunitamount').addClass('validate[custom[number],minif[0.0001]]');
                    $('.littleunitamountignore').addClass('validate[custom[number],minif[0.0001]]');
                    $('#PortionTd div').html(Lang.Num);
                }
                $('.justdrugstore').removeClass('hidden');
                $('.taxtd').addClass('width-90')
                $('.portion').addClass('width-90')
                $('.drugstoreoffer').removeClass('hidden');
                //$('.profitpercent').removeClass('hidden');
                $('.vattd').addClass('hidden')
                $('#SeriesCheckBox').attr('v', '1');
                disableKeydownOnLastInputByName('Series');
            }
            else if (_options.viewController == interfaceEnum.DrugStoreKu)//ku_drugstore
            {
                if (showPredefinedUnitsInPurchaseForm !== 1 && !showOtherUnits) {
                    $('.notdraugstore').addClass('hidden');
                    $('.littleunitamount').addClass('validate[custom[number],minif[0.0001]]');
                    $('.littleunitamountignore').addClass('validate[custom[number],minif[0.0001]]');
                    $('#PortionTd div').html(Lang.Num);
                }
                $('.justdrugstore').removeClass('hidden');
                $('.taxtd').addClass('hidden');
                $('.portion').addClass('width-90')
                $('.drugstoreoffer').removeClass('hidden');
                //$('.profitpercent').removeClass('hidden');
                $('.vattd').addClass('hidden')
                $('#SeriesCheckBox').attr('v', '0');
                $('.not_ku_drugstore').hide();
                //disableKeydownOnLastInputByName('Series');

            }
        }
        else {
            $('.notdraugstore').removeClass('hidden');
            $('.justdrugstore').addClass('hidden');
            $('.taxtd').addClass('width-60')
            $('.vattd').addClass('width-60')
            $('.portion').addClass('width-60')
            $('.drugstoreoffer').addClass('hidden');
            $('.amount').addClass('validate[custom[number],minif[0.0001]]');
            //$('.profitpercent').addClass('hidden');
        }
    }

    function offerBlur(elm) {
        var id = $(elm).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1); // dso_1  -->  1
        var amount = $('#dso_' + id).val();

        if (toFloat(amount, 0) > 0) {
            addClick();
            var table = $('#tableItems');
            var lastRow = $('tr:last', table);

            $('.storeservicename', lastRow).val($('#se_' + id).val());
            $('.servicepriceid', lastRow).val($('#seid_' + id).val());
            $('.littleunitamount', lastRow).val(amount);
            $('.amount', lastRow).val(amount);
            $('.saleworth', lastRow).val($('#sw_' + id).val());
            $('.price', lastRow).val($('#pr_' + id).val());
            $('.discount', lastRow).val(toFloat($('#pr_' + id).val(), 0) * amount);
            $('.ExpireDate', lastRow).val($('#e_' + id).val());
            updatePrice($('.price', lastRow))
            addClick();
        }
        $('#dso_' + id).val(0);
        viewControl();
    }

    if ($('button.servicepricing').length > 0) {
        $('button.servicepricing').removeClass('btn-primary').addClass('btn-danger');
    }

    function doWorkflowTaskAccessRole() {
        var changeNum = $('#ChangeNum').val();
        var changeAmount = $('#ChangeAmount').val();
        var changeMainFields = $('#ChangeMainFields').val();
        var changePayMethod = $('#ChangePayMethod').val();
        var desiredEntryTaskId = toInt($('#DesiredEntryTaskID').val(), 0);
        if (mID <= 0 && desiredEntryTaskId > 0) {
            var _autourl = 'get.aspx?op=Auto&table=Task&qd=gettaskaccessroles&TaskID=' + desiredEntryTaskId + appendTime();
            var taskInfo = getServerValues(_autourl);
            if (taskInfo != null) {
                changeNum = taskInfo[0];
                changeAmount = taskInfo[1];
                changeMainFields = taskInfo[2];
                changePayMethod = taskInfo[3];

                if (changePayMethod == 'False' || changePayMethod == '0') {
                    $('#SellerPayDateDiv').removeClass('hidden');
                }
            }
        } else {
            if ($('#SellerPayDate').val() != '') {
                $('#SellerPayDateDiv').removeClass('hidden');
            }
        }

        if (changeMainFields == 'False' || changeMainFields == '0') {
            $('input.mainfieldaccess').unautocomplete();
            $('input.mainfieldaccess:text').attr('readonly', 'readonly');
            $('input.mainfieldaccess:text').removeClass('dateSelect');
            $('input.mainfieldaccess:button').prop('disabled', true);
            $('input.mainfieldaccess:checkbox').prop('disabled', true);
            // $('select.mainfieldaccess').attr('disabled', 'disabled');
            $('select.mainfieldaccess').parent().find('.chosen-container').find('.chosen-results').addClass('hidden');
        }
        if (changePayMethod == 'False' || changePayMethod == '0') {
            $('div.paymethodaccess').addClass('hidden');
            $('input.paymethodaccess:button').prop('disabled', true);
            $('input.paymethodaccess:text').attr('readonly', 'readonly');
        }
        if (changeNum == 'False' || changeNum == '0') {
            $('input.changenumaccess:text').attr('readonly', 'readonly');
            $('input.changenumaccess:button').prop('disabled', true);
            $('a.changenumaccess').off('click');
            $('img.changenumaccess').off('click');
        }
        if (changeAmount == 'False' || changeAmount == '0') {
            $('input.changeamountaccess:text').attr('readonly', 'readonly');
            $('input.changeamountaccess:button').prop('disabled', true);
            $('a.changeamountaccess').off('click');
            $('img.changeamountaccess').off('click');
        }

    }
    doWorkflowTaskAccessRole();
    $('#SellerPayDate').blur(function () {
        var val = $(this).val();
        if ($.isNumeric(val)) {
            var date = getServerValue('adddaytotoday', 'Purchase', '&Day=' + val);
            $(this).val(date);
            $('#PayDate').val(date);
        }
    });

    ExcelFile.onchange = function () {
        if (ExcelFile.files.length !== 0) {
            let path = "excel";
            UploadExcelFile($(this), path);
            $('.remove').each(function () {
                var element = $(this);
                removeRow(element);
            });

            var temp = $($(this))[0].files[0];
            var _url = 'get.aspx?op=GetXmlFromExcel&filename=' + temp["name"];
            $.ajax({
                url: _url,
                type: 'GET',
                dataType: 'xml',
                async: false,
                success: function (xmlDoc) {
                    if (xmlDoc) {
                        var firstRun = true;
                        var xNode = (xmlDoc.firstChild.nextSibling) ? xmlDoc.firstChild.nextSibling : xmlDoc.firstChild;
                        items = xNode.childNodes[0];
                        $(items).find("R").each(function () {
                            if (firstRun) {
                                var x = getNodeVal($(this), "NOSerial");
                                $('#SellerNOSerial').val(getNodeVal($(this), "NOSerial"));
                                $('#SellerFactorDate').val(getNodeVal($(this), "FactorDate"));
                                $('#SellerName').val(getNodeVal($(this), "BuyerName"));
                                $('#SellerID').val(getNodeVal($(this), "BuyerID"));
                                $('#ShipmentPrice').val(getNodeVal($(this), "ShipmentPrice"));
                                $('#OtherCosts').val(getNodeVal($(this), "OtherCosts"));
                                $('#FactorTotalDiscount').val(getNodeVal($(this), "FactorTotalDiscount"));
                                $('#PayMethod').val(getNodeVal($(this), "PayMethod"));
                                setValue('#PayMethod');
                                PayMethodChange(true);
                                firstRun = false;
                            }
                            addClick($(this));
                        });
                        if (firstRun) {
                            Growl.Error(Lang.ExcelInfoIsUnknown, 6000);
                            return;
                        }
                        //addClick();
                        //var lastRow = $('tr:last', '#tableItems');
                        //removeRow($('.remove', lastRow));
                    }
                },
                error: ajaxError
            });
            autoPercentSign();
            updateTotal();
            DeleteFile(temp["name"], path);
        }
    };

    $('.excluded').click(function () {
        if (this.checked)
            $(this).closest('tr').addClass('includedExcludedRow');
        else
            $(this).closest('tr').removeClass('includedExcludedRow');
        updateTotal();
    });

    $('.included').click(function () {
        if (this.checked)
            $(this).closest('tr').addClass('includedExcludedRow');
        else
            $(this).closest('tr').removeClass('includedExcludedRow');
    });

    function parseAmount(id) {
        let amount = toFloat($('#a_' + id).val(), 0);
        let guc = toFloat($('#guc_' + id).val(), 0);
        let muc = toFloat($('#muc_' + id).val(), 0);
        let gua = 0, mua = 0;
        if (amount > 1) {
            if (guc > 1 && amount >= guc) {
                gua = Math.floor(amount / guc);
                amount -= (gua * guc);
            }
            if (muc > 1 && amount >= muc) {
                mua = Math.floor(amount / muc);
                amount -= (mua * muc);
            }
            return gua + "-" + mua + "-" + amount;

        } else {
            return "--" + amount;
        }
    }
    function parseAmountIgnore(id) {
        let amount = toFloat($('#aignore_' + id).val(), 0);
        let guc = toFloat($('#gucignore_' + id).val(), 0);
        let muc = toFloat($('#mucignore_' + id).val(), 0);
        let gua = 0, mua = 0;
        if (amount > 1) {
            if (guc > 1 && amount >= guc) {
                gua = Math.floor(amount / guc);
                amount -= (gua * guc);
            }
            if (muc > 1 && amount >= muc) {
                mua = Math.floor(amount / muc);
                amount -= (mua * muc);
            }
            return gua + "-" + mua + "-" + amount;

        } else {
            return "--" + amount;
        }
    }

    $('#TransferToExcluded').click(function () {
        var cnt = 0;
        var ssids = "";
        var discount = "";
        var tax = "";
        var table = $('#tableItemsIgnore');
        $('.excluded').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            if ($(this).prop('checked')) {
                cnt++;
                ssids += $('#sid_' + id).val() + ",";
                discount = $('#d_' + id).val().replace(/\,/g, '');
                tax = $('#ta_' + id).val().replace(/\,/g, '');
                var unitsAmount = parseAmount(id);
                var item = {
                    Code: $('#sc_' + id).text(),
                    StoreServiceName: $('#se_' + id).val(),
                    StoreServiceID: $('#sid_' + id).val(),
                    ServicePriceID: $('#seid_' + id).val(),
                    ServiceVariateIDIgnore: $('#varid_' + id).val(),
                    ServiceID: $('#serviceid_' + id).val(),
                    UnitName: $('#u_' + id).val(),
                    UnitID: $('#u_' + id).next().val(),
                    LittleUnitAmount: $('#lua_' + id).val().replace(/\,/g, ''),
                    Amount: $('#a_' + id).val(),
                    UnitsAmount: unitsAmount,
                    GreaterUnitContext: $('#guc_' + id).val(),
                    MiddleUnitContext: $('#muc_' + id).val(),
                    UnitCurrencyConverter: $('#ucc_' + id).val(),
                    Price: $('#pr_' + id).val().replace(/\,/g, ''),
                    SaleWorth: $('#sw_' + id).val().replace(/\,/g, ''),
                    Discount: discount.indexOf('%') != -1 ? toFloat(discount.replace('%', ''), 0) * -1 : toFloat(discount),
                    Tax: tax.indexOf('%') != -1 ? toFloat(tax.replace('%', ''), 0) * -1 : toFloat(tax)
                };
                var row = addRowIgnore($(item));
                $('#tableItemsIgnore').append(row);
                viewControl();
                $('#tableItemsIgnore tr:last .saleworthignore').blur(function () { saleworthBlur(this); });
                $('#tableItemsIgnore tr:last .ppercentignore').blur(function () { profitPercentBlur(this) });
                selectRow();
                consumerPriceCheckBox();
                seriesCheckBox();
                labelCheckBox();
                showCodeCheckBox();
                //distributionShipmentPriceClick();
                if ($('#SeriesCheckBox').is(":checked")) {
                    disableKeydownOnLastInputByName('Series');
                } else if ($('#LabelCheckBox').is(":checked")) {
                    disableKeydownOnLastInputByName('PersonLabel');
                } else {
                    disableKeydownOnLastInputByName('Tax');
                }
                var lastRow = $('tr:last', table);
                dateSelect('#tableItemsIgnore tr:last .dateSelect');
                if (storeMode) {
                    $('.accignore').hide();
                    disableKeydownOnLastInputByName('AmountIgnore');//ExpireDate--->bug
                }
                dateExchange();
                setIgnoredServiceAutoComplete();

                autoCompleteFree('Equipment', 'equipmentchildsauto', "#tableItemsIgnore tr:last .equipmentlabel", "#justfurfun"
                    , autoPostPack
                    , function (data) {
                        return data[1];
                    });

                autoCompleteFree('Ward', 'wardchildsauto', "#tableItemsIgnore tr:last .projectlabel", "#justfurfun"
                    , autoPostPack
                    , function (data) {
                        return data[1];
                    });


                autoComplete('Personnel', 'personnelaccauto', "#tableItemsIgnore tr:last .personlabel", "#justfurfun"
                    , autoPostPack
                    , function (data, i, n, value) {
                        return data[1];
                    });

                // Handle barcode reader
                $("#tableItemsIgnore tr:last .storeservicenameignore").blur(function () {
                    // se_id, sid_id
                    var me = $(this);
                    var meID = me.attr('id'); // se_1
                    var rowId = meID.substring(meID.indexOf('_') + 1);
                    var meSID = '#seidignore_' + rowId;
                    var barcode = $(this).val();
                    var stsID = me.next().val(); // StoreServiceID
                    if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                        if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003

                            var expireDate = '20' + barcode.substring(40, 46).match(/.{1,2}/g).join('/');
                            var val = getServerValue('getshamsidate',
                                'Purchase',
                                '&GregorianDate=' + expireDate);
                            $('#eignore_' + rowId).val(val);
                            barcode = barcode.substring(3, 16);
                        }
                        // it is a barcode
                        barcode = fa2En(barcode);
                        if (!checkServiceBarCode(me, meID, meSID, barcode)) {
                            if (!checkServiceVariateBarCodeIgnore(me, meID, meSID, barcode)) {
                                $(me).val('');
                                $('#eignore_' + rowId).val('');
                                setTimeout(function () { $(me).focus(); }, 10);
                            }
                        }
                    }
                });
                $('.removeignore', lastRow).click(function () {
                    var element = $(this);
                    doConfirm(function () {
                        removeRowIgnore(element);
                    }, Lang.ConfirmDelete);
                });

                $('.greaterunitamountignore, .littleunitamountignore, .middleunitamountignore', lastRow).blur(function () { updatedDeliveredAmountIgnore(this); });
                $('.priceignore, .saleworthignore, .amountignore, .littleunitamountignore, .greaterunitamountignore, .middleunitamountignore', lastRow).blur(function () { updatePriceIgnore(this); });
                $('.included', lastRow).click(function () {
                    if (this.checked)
                        $(this).closest('tr').addClass('includedExcludedRow');
                    else
                        $(this).closest('tr').removeClass('includedExcludedRow');
                    updateTotal();
                });
                commaInputs();
                monetaryKeys();
                removeRow($('#r_' + id));
            }
        });
        if (cnt > 0) {
            updateTotal();
            if ($(".jqibuttons").find(":button[value='OK']").length == 1)
                $(".jqibuttons").find(":button[value='OK']").click();
        } else {
            alert(Lang.NoRowsSelected);
        }
    });

    $('#TransferToIncluded').click(function () {
        var cnt = 0;
        var table = $('#tableItems');
        var discount = "";
        var tax = "";
        $('.included').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            discount = $('#dignore_' + id).val().replace(/\,/g, '');
            tax = $('#taignore_' + id).val().replace(/\,/g, '');
            if ($(this).prop('checked')) {
                cnt++;
                var unitsAmount = parseAmountIgnore(id);
                var item = {
                    Code: $('#scignore_' + id).text(),
                    StoreServiceName: $('#seignore_' + id).val(),
                    StoreServiceID: $('#sidignore_' + id).val(),
                    ServicePriceID: $('#seidignore_' + id).val(),
                    ServiceVariateIDIgnore: $('#varidignore_' + id).val(),
                    ServiceID: $('#serviceidignore_' + id).val(),
                    UnitName: $('#uignore_' + id).val(),
                    UnitID: $('#uignore_' + id).next().val(),
                    LittleUnitAmount: $('#luaignore_' + id).val().replace(/\,/g, ''),
                    Amount: $('#aignore_' + id).val(),
                    UnitsAmount: unitsAmount,
                    GreaterUnitContext: $('#gucignore_' + id).val(),
                    MiddleUnitContext: $('#mucignore_' + id).val(),
                    UnitCurrencyConverter: $('#uccignore_' + id).val(),
                    Price: $('#prignore_' + id).val().replace(/\,/g, ''),
                    SaleWorth: $('#swignore_' + id).val().replace(/\,/g, ''),
                    Discount: discount.indexOf('%') != -1 ? toFloat(discount.replace('%', ''), 0) * -1 : toFloat(discount),
                    Tax: tax.indexOf('%') != -1 ? toFloat(tax.replace('%', ''), 0) * -1 : toFloat(tax)
                };
                var row = addRow($(item));
                $('#tableItems').append(row);
                viewControl();
                $('#tableItems tr:last .saleworth').blur(function () { saleworthBlur(this); });
                $('#tableItems tr:last .ppercent').blur(function () { profitPercentBlur(this) });
                selectRow();
                consumerPriceCheckBox();
                seriesCheckBox();
                labelCheckBox();
                showCodeCheckBox();
                //distributionShipmentPriceClick();
                if ($('#SeriesCheckBox').is(":checked")) {
                    disableKeydownOnLastInputByName('Series');
                } else if ($('#LabelCheckBox').is(":checked")) {
                    disableKeydownOnLastInputByName('PersonLabel');
                } else {
                    disableKeydownOnLastInputByName('Tax');
                }
                var lastRow = $('tr:last', table);
                dateSelect('#tableItems tr:last .dateSelect');
                if (storeMode) {
                    $('.acc').hide();
                    disableKeydownOnLastInputByName('Amount');//ExpireDate--->bug
                }
                dateExchange();
                setServiceAutoComplete();

                autoCompleteFree('Equipment', 'equipmentchildsauto', "#tableItems tr:last .equipmentlabel", "#justfurfun"
                    , autoPostPack
                    , function (data) {
                        return data[1];
                    });

                autoCompleteFree('Ward', 'wardchildsauto', "#tableItems tr:last .projectlabel", "#justfurfun"
                    , autoPostPack
                    , function (data) {
                        return data[1];
                    });


                autoComplete('Personnel', 'personnelaccauto', "#tableItems tr:last .personlabel", "#justfurfun"
                    , autoPostPack
                    , function (data, i, n, value) {
                        return data[1];
                    });

                // Handle barcode reader
                $("#tableItems tr:last .storeservicename").blur(function () {
                    // se_id, sid_id
                    var me = $(this);
                    var meID = me.attr('id'); // se_1
                    var rowId = meID.substring(meID.indexOf('_') + 1);
                    var meSID = '#seid_' + rowId;
                    var barcode = $(this).val();
                    var stsID = me.next().val(); // StoreServiceID
                    if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                        if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003

                            var expireDate = '20' + barcode.substring(40, 46).match(/.{1,2}/g).join('/');
                            var val = getServerValue('getshamsidate',
                                'Purchase',
                                '&GregorianDate=' + expireDate);
                            $('#e_' + rowId).val(val);
                            barcode = barcode.substring(3, 16);
                        }
                        // it is a barcode
                        barcode = fa2En(barcode);
                        if (!checkServiceBarCode(me, meID, meSID, barcode)) {
                            if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                                $(me).val('');
                                $('#e_' + rowId).val('');
                                setTimeout(function () { $(me).focus(); }, 10);
                            }
                        }
                    }
                });
                $('.remove', lastRow).click(function () {
                    var element = $(this);
                    doConfirm(function () {
                        removeRow(element);
                    }, Lang.ConfirmDelete);
                });

                $('.greaterunitamount, .littleunitamount, .middleunitamount', lastRow).blur(function () { updatedDeliveredAmount(this); });
                $('.price, .saleworth, .amount, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
                $('.excluded', lastRow).click(function () {
                    if (this.checked)
                        $(this).closest('tr').addClass('includedExcludedRow');
                    else
                        $(this).closest('tr').removeClass('includedExcludedRow');
                    updateTotal();
                });
                commaInputs();
                monetaryKeys();

                removeRowIgnore($('#rignore_' + id));
            }
        });
        if (cnt > 0) {
            updateTotal();
            if ($(".jqibuttons").find(":button[value='OK']").length == 1)
                $(".jqibuttons").find(":button[value='OK']").click();
        } else {
            alert(Lang.NoRowsSelected);
        }
    });

    $('#MainItems').text(Lang.MainInvoice);
    $('#IgnoredItems').text(Lang.Deficit);
}

