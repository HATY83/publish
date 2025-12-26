/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-11-12: 
    - file created
*/
function view_return() {
    makeChosen();
    $("#tableItems").smartTable();
    var cnt = 0, mID = -1, modifySalesManCommission = false;
    var storeMode = !hasAccess("links", "mainmenu", "accounting") && !hasAccess("links", "mainmenu", "sales");
    storeMode = storeMode || $.urlParam('menu') == 'storea';
    var pagetitle = "";
    if (storeMode) {
        pagetitle = 'Return';
        replacePrintButton({
            primary: {
                text: Lang.Print,
                href: Router.Generate("print-return", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'returnstoremode', print: "true" } })
                , type: 4, mode: 1, id: _Context.id
            }
        });
    } else {
        pagetitle = 'ReturnInvoice';
        replacePrintButton({
            primary: {
                text: Lang.Print,
                href: Router.Generate("print-return", { params: { ids: _Context.id, title: pagetitle }, query: { print: "true" } })
                , type: 4, mode: 0, id: _Context.id
            }
        });
    }

    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumDiscount = 0, sumTax = 0, sumVat = 0, sumPursant = 0;
        $('.total').each(function (index, value) {
            sumPrice += toFloat_New($(value).val(), 0);
        });
        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });
        $('.discount').each(function (index, value) {
            if ($(value).val().indexOf('%') >= 0) {
                var id = $(value).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var total = toFloat_New($('#t_' + id).val(), 0); // total
                sumDiscount += toFloat_New((toFloat_New($(value).val().replace('%', ''), 0) * total / 100).toFixed(_Context.decimalPoints), 0);
            }
            else
                sumDiscount += toFloat_New($(value).val(), 0);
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
            sumPursant += toFloat_New($(value).val(), 0) * total / 100;
        });


        $('#TotalPrice').val(sumPrice.toFixed(_Context.decimalPoints));

        var factorTotalDiscount = $('#FactorTotalDiscount').val();
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = Math.round(toFloat_New(toFloat_New(factorTotalDiscount.replace('%', ''), 0) * (toFloat_New($('#TotalPrice').val(), 0) - sumDiscount) / 100, 0)); // factortotaldiscount
        }
        factorTotalDiscount = toFloat_New(factorTotalDiscount, 0);

        $('#TotalAmount').val(sumAmount);
        $('#TotalDiscount').val((sumDiscount + factorTotalDiscount).toFixed(_Context.decimalPoints));
        $('#TotalTax').val(sumTax.toFixed(_Context.decimalPoints));
        $('#TotalAwarez').val(sumVat.toFixed(_Context.decimalPoints));
        $('#Pursant').val(sumPursant.toFixed(_Context.decimalPoints));
        var vat = toFloat_New($('#TotalAwarez').val(), 0);

        var total = sumPrice - toFloat_New($('#TotalDiscount').val(), 0)
            + vat + toFloat_New($('#ShipmentPrice').val(), 0) + toFloat_New($('#TotalTax').val(), 0);
        $('#FinalPrice').val(total.toFixed(_Context.decimalPoints));
        commaInputsSet();
    }

    function updatePrice(was) {
        var id = $(was).attr('id');
        id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
        var price = $('#pr_' + id).val();
        var amount = $('#a_' + id).val();
        var unitCarrency = toFloat($('#ucc_' + id).val(), 1);
        $('#t_' + id).val((toFloat_New(price, 0) * toFloat(amount, 0) * toFloat(unitCarrency, 0)).toFixed(_Context.decimalPoints));
        updateTotal();
    }
    function autoPostPackStoreService(serviceNameInput, data, defaultValue) {
        serviceNameInput.next().val(data[0]); // StoreServicesID
        serviceNameInput.attr('title', data[19]); // StoreName
        serviceNameInput.next().next().val(data[2]); // ServicePriceID
        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        $('#u_' + id).next().val(data[6]); // unitid
        $('#u_' + id).val(data[7]); // unitname
        $('#sc_' + id).text(data[13]);// serviceCode
        $('#lua_' + id).val(defaultValue);
        $('#lua_' + id).blur();
        $("#tableItems tr:last .unitname").unautocomplete();
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + data[0];
        autoComplete('Units', 'unitsauto', "#tableItems tr:last .unitname", "#justfurfun",
            function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
                //alert(data[2]);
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
        // has ProfitPercent from service declaration
        // Price priority:
        // 1- GroupingPrice: col10 | col14 = BuyPrice, col16 = SalePrice
        // 2- ProfitPercent: col10 = BasePrice, col2 = SalePrice
        // 3- Last Prices: col12 = LastSalePrice (TheLPSP), col14 = LastBuyPrice (TheLPBP)
        var price = 0;
        if (data[24] != 4) {
            // ProfitPercent
            if (toFloat(data[11], 0) > 0 || toFloat(data[27], 0) == 0) {
                price = data[2];
            }
            else {
                price = data[27]; // PricingSalePrice
            }
            if (data[10])
                $('#bp_' + id).val(numberWithCommas((toFloat(toMonetary(data[10]), 0.0)).toFixed(_Context.decimalPoints)));
        } else {
            // Last Prices
            if (data[12])
                price = data[12];
            if (data[14])
                $('#bp_' + id).val(numberWithCommas((toFloat(toMonetary(data[14]), 0.0)).toFixed(_Context.decimalPoints)));
        }
        if (data[16]) {
            // GroupingPrice
            price = data[16];
            // BuyPrice is from Old method
        }
        $('#pr_' + id).val(numberWithCommas((toFloat(toMonetary(price), 0.0)).toFixed(_Context.decimalPoints))); // price
        $('#smc_' + id).val(numberWithCommas(data[9])); // salesmancommission

        // ServiceVariate
        if (data.length > 18 && data[17]) {
            $('#varid_' + id).val(data[17]);
        }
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
        $('#sbid_' + id).val(data[31] ? data[30] : "");
        updateTotal();
    }
    var guaReadonly = "", muaReadonly, unitsAmount;
    function addRow(node) {
        guaReadonly = "";
        muaReadonly = "";
        unitsAmount = "0-0-0";
        // id="x" --> the validationEngine requires ID
        var readonly = node != null ? " readonly='readonly' " : "";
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
        }
        var row = '<tr>';
        row += '<td data-th="' + Lang.Row + '" class="row-cell">' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.Service + '">'
             + '<div class="servicecodediv" id="scdiv_' + cnt + '">'
            + '<input type="hidden" id=sdi_' + cnt + ' name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<span  class="input-group-addon servicecode input-sm" id="sc_' + cnt + '">' + getNodeVal(node, "Code", "") + '</span>'
            + '<input type="text" id="se_' + cnt + '" title="' + getNodeVal(node, "StoreServiceName") + ' ----> ' + getNodeVal(node, "StoreName") + '" name="StoreServiceName" value="'
            + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control input-sm  min-width-120 minif' + cnt + '" ' + readonly + ' />'
            + '<input type="hidden" class="storeserviceid" id="sid_' + cnt + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" />'
            + '<input type="hidden" name="ServicePriceID" value="' + getNodeVal(node, "ServicePriceID") + '" />'
            + '<input type="hidden" id="sbid_' + cnt + '"  name="ServiceBatchID" value="' + getNodeVal(node, "ServiceBatchID") + '" class="servicebatchid" />'
            + '<input type="hidden" name="PricingID" value="' + getNodeVal(node, "PricingID") + '" />'
            + '<input type="hidden" id="varid_' + cnt + '" name="ServiceVariateID" value="' + getNodeVal(node, "ServiceVariateID", 0) + '" class="ServiceVariateID" />'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '" class="hidden">'
            + '<input type="text" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname form-control input-sm" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        row += '<td class="align-center width-60" data-th="' + Lang.Catrton + '">' // Carton
            + '<input ' + guaReadonly + ' type="text" id="gua_' + cnt + '" name="GreaterUnitAmount" autocomplete="off" value="' + unitsAmount.substring(0, unitsAmount.indexOf('-')) + '" title="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="validate[custom[number]] greaterunitamount form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-90" data-th="' + Lang.Pack + '">' // Pack
            + '<input ' + muaReadonly + ' type="text" id="mua_' + cnt + '" name="MiddleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.indexOf('-') + 1, unitsAmount.lastIndexOf('-')) + '" title="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="validate[custom[number]] middleunitamount form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-90" data-th="' + Lang.Portion + '">' // Portion
            + '<input type="text" id="lua_' + cnt + '" name="LittleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.lastIndexOf('-') + 1, unitsAmount.length) + '" class="validate[custom[number]] littleunitamount form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-70 hidden" data-th="' + Lang.Content + '">' // Context
            + '<input type="text" readonly="readonly" id="guc_' + cnt + '" name="GreaterUnitContext" value="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="greaterunitcontext form-control input-sm align-center" />'
            + '<input type="text" readonly="readonly" id="muc_' + cnt + '" name="MiddleUnitContext" value="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="middleunitcontext form-control input-sm align-center" />'
            + '</td>';

        /*row += '<td data-th="' + Lang.Num + '">'
            + '<input type="text" id="a_' + cnt + '" name="Num" value="' + getNodeVal(node, "Num", 1) + '" class="amount form-control input-sm align-center" />'
            + '</td>';*/

        row += '<td data-th="' + Lang.Num + '">'
      // + '<div class="input-group input-group-sm">'
            + '<input type="text" readonly="readonly" id="a_' + cnt + '" name="Num" value="' + getNodeVal(node, "Num", 0) + '" class="amount validate[custom[number],minif[0.0001]] form-control input-sm align-center" />'
     //  + '<span class="input-group-addon no-left-border no-right-border">x</span>'
       + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="' + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control hidden input-sm align-center" />'
      // + '</div>'
       + '</td>';

      //  if ($('#ReturnFromPastYear').is(":checked")) {
            row += '<td class="acc buyprice" data-th="' + Lang.BuyPrice + '">'
                + '<input type="text" id="bpr_' + cnt + '" name="BuyPrice" value="'
                + getNodeVal(node, "BuyPrice") + '" class="monetary form-control input-sm align-center validate[custom[integer]]" />'
                + '</td>';
       // }

        row += '<td class="acc" data-th="' + Lang.Price + '">'
            + '<input type="text" id="pr_' + cnt + '" name="Price" value="'
            + getNodeVal(node, "Price") + '" class="price monetary form-control input-sm align-center validate[custom[integer]]" />'
            + '</td>';

        var readonlySalesManCommission = 'readonly="readonly"';
        if (modifySalesManCommission) {
            readonlySalesManCommission = "";
        }

        row += '<td class="acc" data-th="' + Lang.SalesManCommission + '">' // SalesManComission
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="smc_' + cnt + '" name="SalesManCommission" value="' + toFloat(getNodeVal(node, "SalesManCommission", 0), 0).toFixed(_Context.decimalPoints).replace('.0000', '').replace('.000', '').replace('.00', '').replace('.0', '') + '" class="salesmancommission validate[custom[number]] form-control align-center" ' + readonlySalesManCommission + ' />'
            + '<span class="input-group-addon">%</span>'
            + '</span>'
            + '</td>';


        row += '<td class="acc" data-th="' + Lang.TotalPrice + '">'
            + '<input type="text" id="t_' + cnt + '" name="Total" value="'
            + (toFloat(getNodeVal(node, "Price", 0), 0) * toFloat(getNodeVal(node, "Num", 0), 0) * toFloat(getNodeVal(node, "UnitCurrencyConverter", 1), 1)).toFixed(_Context.decimalPoints).replace('.0000', '').replace('.000', '').replace('.00', '').replace('.0', '')
            + '" class="total monetary form-control input-sm align-center validate[custom[integer]]" readonly="readonly" />'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.Discount + '">'
            + '<input type="text" id="d_' + cnt + '" name="Discount" value="'
            + getNodeVal(node, "Discount") + '" class="discount percent monetary form-control input-sm align-center validate[custom[integer]]" />'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.Tax + '">'
            + '<input type="text" id="ta_' + cnt + '" name="Tax" value="'
            + getNodeVal(node, "Tax", settingTax) + '" class="tax percent autopercentsign monetary form-control input-sm align-center validate[custom[integer]]" />'
            + '</td>';

        row += '<td class="acc hidden" data-th="' + Lang.VAT + '">'
            + '<input type="text" id="sv_' + cnt + '" name="SingleVAT" value="'
            + getNodeVal(node, "SingleVAT", settingVat) + '" class="svat form-control input-sm align-center monetary percent autopercentsign validate[custom[integer]]" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="r_' + cnt + '" class="btn btn-danger btn-xs btn-block btn-remove remove">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    function returnFromPastYearChecked() {
        if ($('#ReturnFromPastYear').is(":checked")) {
            $('#ChooseStoreDraft').hide();
            $('.buyprice').removeClass('hidden');
        } else {
            $('#ChooseStoreDraft').show();
            $('.buyprice').addClass('hidden');
        }
        $('#ReturnFromPastYear').change(function () {
            if (mID > 0) {
                if (this.checked)
                    $('#ReturnFromPastYear').prop('checked', false);
                else
                    $('#ReturnFromPastYear').prop('checked', true);
                return;
            }
            if (!this.checked) {
                $('#ReturnFromPastYear').prop('checked', true);
                doConfirm(function () {
                    $('#ReturnFromPastYear').prop('checked', false);
                    $('.remove').each(function () {
                        var element = $(this);
                        removeRow(element);
                    });
                    $('#ChooseStoreDraft').show();
                    $('.buyprice').addClass('hidden');
                }, Lang.AllItemsWillBeDeleted + '. ' + Lang.ConfirmQuestion);
            }
            if ($(this).is(":checked")) {
                $('#ChooseStoreDraft').hide();
                $('.buyprice').removeClass('hidden');
            } else {
                $('#ChooseStoreDraft').show();
                $('.buyprice').addClass('hidden');
            }
        });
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
            $('#a_' + id).val((gua * guc) + (mua * muc) + lua);
            updateTotal();
        }
    }

    function showCodeCheckBox() {
        $('#ShowCode').click(function () {
            if ($(this).is(":checked")) {
                $('.servicecodediv').addClass("input-group");
                $('.servicecode').removeClass('hidden');
            } else {
                $('.servicecodediv').removeClass("input-group");
                $('.servicecode').addClass('hidden');
            }
        });

        if ($('#ShowCode').is(":checked")) {
            $('.servicecodediv').addClass("input-group");
            $('.servicecode').removeClass('hidden');
        } else {
            $('.servicecodediv').removeClass("input-group");
            $('.servicecode').addClass('hidden');
        }
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $('.ChooseStoreDraft').hide();
    mID = toInt($('#MasterID').val(), -1);
    if (mID == -1) {
        $("#UserID").val(_Context.userID);
        $('#ShowCode').attr('v', 1);
    }
    $('#Comments').focus();
    var manualNoSerial = toInt(getSettings('ManualNoSerial'), 0);
    if (manualNoSerial <= 0) {
        $('#NOSerial').attr('readonly', 'readonly');
        if (mID <= 0) {
            $('#Comments').blur(function () {
                $('#NOSerial').val('');
            });
        }
    }
    processPrintButton(0, 4, mID);

    if (hasGeneralAccess("ModifySalesManCommission", generalSettings)) {
        modifySalesManCommission = true;
    }

    $('#FactorTotalDiscount').blur(function () { updateTotal(); });

    // MasterForm
    dateSelect('.dateSelect');
    setChecked("#IsTrust");
    setChecked("#ReturnFromPastYear");
    setChecked("#IsCashReturn");
    setChecked("#ShowCode");
    setValue("#WorkflowStatus");
    setValue('#ReturnsType');
    if ($('#WorkflowStatus').val() == 1)
        $('.DesiredDocNo').hide();

    if ($("#ReturnDate").val() == '')
        $("#ReturnDate").val(_Context.today);

    autoComplete('DocumentAccounting', 'documentaccountingsearch', '#DesiredDocNo', '#DesiredDocNo', null, formatDocumentAccounting, formatDocumentAccountingResultNew);
    autoCompleteTreePath('#OweTreePathName', '#OweTreePath', '#OweSel');
    autoCompleteTreePath('#DueTreePathName', '#DueTreePath', '#DueSel');
    autoComplete('Ward', 'wardauto', '#WardName', '#WardID');
    autoComplete('Personnel', 'personnelauto', '#WardPersonlName', '#WardPersonlID');
    //autoComplete('Stores', 'storeauto', '#StoreName', '#StoreID', setServiceAutoComplete);
    autoCompleteNew({
        table: 'Stores', qd: 'storeauto', textInput: "#StoreName", hiddenInput: "#StoreID"
        , postback: storeSelectPosback, allowNull: true
    });
    if (mID == -1) {
        if (!hasValuePositive($("#StoreID").val()))
            setDefault('Stores', 'firststoreornull', "#StoreName", "#StoreID", null
                , 'get.aspx?op=Auto&table=Stores&qd=firststoreornull&DesiredEntryTaskID=' + toInt($('#DesiredEntryTaskID').val(), 0) + appendTime());
    } else {
        //$("#StoreName").unautocomplete();
        //$("#StoreName").attr('readonly', true);
        if (!hasValuePositive($("#StoreID").val())) {
            $("#StoreID").val(0);
            $("#StoreName").val(Lang.Null);
        }

    }
    if (!hasGeneralAccess("selectstore", generalSettings)) {
        $("#StoreName").unautocomplete();
        $('#StoreName').attr('readonly', 'readonly');
    }
    autoComplete('StoreDraft', 'storedraftautonotempservicetitle', '#StoreDraftName', '#StoreDraftID', null
        , function (data) {
            var res = data[1];  // NoSerial
            if (data[2])
                res += ' _ ' + data[2];  // date
            if (data[4])
                res += ' _ ' + data[4]; // buyer
            if (data[5])
                res += ' _ ' + data[5]; // visitor
            return res;
        });
    //autoCompleteNew({
    //    table: 'StoreDraft'
    //    , qd: 'storedraftautonotemp', textInput: '#StoreDraftName', hiddenInput: '#StoreDraftID'
    //    , postback: null, minChars: 3, formatItem: function (data) {
    //        var res = data[1];  // NoSerial
    //        if (data[2])
    //            res += ' _ ' + data[2];  // date
    //        if (data[4])
    //            res += ' _ ' + data[4]; // buyer
    //        if (data[5])
    //            res += ' _ ' + data[5]; // visitor
    //        return res;
    //    }
    //});
    autoComplete('Personnel', 'personnelselectauto', '#BuyerName', '#BuyerID'
            , function (event, data) {
                // Nature: 0=Owe;1=Due;2=Both
                if (mID == -1) {
                    if (data[6] == 1)
                        setDefaultByTitle('Trees', 'settingtreesauto', '#DueTreePathName', '#DueTreePath', 'DueTreePath');
                    else
                        setDefaultByTitle('Trees', 'settingtreesauto', '#DueTreePathName', '#DueTreePath', 'OweTreePath');
                }
            }
            , function (data, i, n, value) {
                $('#BuyerID').val('');
                return formatPersonnelItem(data);
            });
    autoComplete('Personnel', 'visitorauto', '#VisitorName', '#VisitorID', null
       , function (data, i, n, value) {
           $('#SellerID').val('');
           return formatPersonnelItem(data);
       });
    var more = "Type=4";
    autoComplete('CustomDescription', 'customdescriptionauto', '#CustomDescriptionName', '#CustomDescriptionID',null,null,null,more);

    if (mID == -1) {
        setDefaultByTitle('Trees', 'settingtreesauto', '#OweTreePathName', '#OweTreePath', 'ReturnTreePath');
        setDefaultByTitle('Trees', 'settingtreesauto', '#DueTreePathName', '#DueTreePath', 'OweTreePath');
    }

    if (!storeMode) {
        showPersonBook('#BuyerID');
    }

    // DetailForm
    // DetailForm
    if (hasValuePositive(mID)) {
        fillTable("get.aspx?op=GetXml&qd=returnitem&ReturnID=" + mID, '#tableItems', addRow);
        $(`.comment, .unitname, .saletype,  .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .amount, .price, .buyprice, .salesmancommission, .total, .basepricetotal, .discount, .tax, .svat`).blur(function () {
            checkExistsItem(this, 'id', '#sid_');
        });
        $('.greaterunitamount, .littleunitamount, .middleunitamount').blur(function () { updatedDeliveredAmount(this); });
        disableKeydownOnLastInputByName('Tax');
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
                        //alert(data[2]);
                        //if (data[2] && data[2] != 0) {
                        //    //$('#a_' + id1).next().text('x')
                        //    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                        //}
                        //else {
                            //$('#a_' + id1).next().text(' ')
                            $('#ucc_' + id1).val('1');
                       // }
                    }
                , null, null, null, _autourl1);
            }
        });
        if (storeMode) {
            disableKeydownOnLastInputByName('Num');
        }
    }
    autoPercentSign();
    returnFromPastYearChecked();
    showCodeCheckBox();

    $('.salesmancommission').blur(function () { updateTotal(); });
    $('#ShipmentPrice,#TotalAwarez').blur(function () { updateTotal(); });
    $('.price, .amount, .discount, .tax, .svat, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount').blur(function () { updatePrice(this); });

    function removeRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(id.indexOf('_') + 1); // r_1  -->  1
        $('#se_' + id).val(""); // StoreServiceName
        $('#a_' + id).val(""); // num
        $('#se_' + id).next().val(-1); //StoreServiceID
        $('#pr_' + id).val(''); // price
        $('#t_' + id).val(0); // totalprice
        $('#bpr_' + id).val(0); // basePrice
        $('#smc_' + id).val(0); // salesmancomission
        $('#d_' + id).val(0); // discount
        $('#ta_' + id).val(0); // tax
        $('#sv_' + id).val(0); // single vat
        $('#guc_' + id).val(0); // greaterunitcontext
        $('#muc_' + id).val(0); // middleunitcontext
        updateTotal();
        $who.parent().parent().hide();
        $who.parent().parent().find(':input').removeClass();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    $('.remove').click(function () {
        removeRow($(this));
    });

    function storeSelectPosback() {
        if ($(".remove")[0]) {
            Growl.Error(Lang.StoreChangeMsg, 30000)
        }
        //$('.remove').each(function () {
        //    var elm = $(this);
        //    removeRow(elm);
        //});

        setServiceAutoComplete();
    }

    function setServiceAutoComplete() {
        $("#tableItems tr:last .storeservicename").unautocomplete();
        if ($("#tableItems tr:last .storeservicename").val() != '')
            return;
        var table = $("#tableItems");
        var storeID = toInt($("#StoreID").val(), -1);
        var buyerID = toInt($("#BuyerID").val(), -1);

        var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=storeservicesauto&StoreID=' + storeID + '&BuyerID=' + buyerID + appendTime();
        autoCompleteFree('StoreServices', 'storeservicesauto', "#tableItems tr:last .storeservicename", "#tableItems tr:last .storeserviceid"
            , function (event, data, formatted) {
                    if ($("#ReturnFromPastYear").is(':checked')) {
                        autoPostPackStoreService($(event.target), data, 0);
                    } else {
                        let storeServiceID = data[0];
                        let storedraftID = $("#StoreDraftID").val();
                        let serviceBatchID = data[31] ? data[30] : "";
                        $.ajax({
                            url: 'service.asmx/GetReport?table=StoreDraftItems&qd=getexiststoreservice&StoreDraftID=' + storedraftID + '&StoreServiceID=' + storeServiceID + '&ServiceBatchID=' + serviceBatchID,
                            type: 'GET',
                            async: false,
                            success: function (result) {
                                let status = JSON.parse(result);
                                if (status.length > 0 && status[0]["ID"] > 0) {
                                    autoPostPackStoreService($(event.target), data, 0);
                                } else {
                                    alert(Lang.SelectServiceIsNotInStoredraft + "\n" + Lang.CommodityName + ": " + data[1] + "    " + (data[31] ? (Lang.BatchNumberAbbr + ": " + data[31]) : ""));
                                    $(event.target).val("");
                                    $(event.target).next().val("");
                                }
                            },
                            error: function (xhr, ajaxOptions, thrownError) {
                                alert(Lang.SelectServiceIsNotInStoredraft + "\n" + Lang.CommodityName + ": " + data[1] + "    " + (data[31] ? (Lang.BatchNumberAbbr + ": " + data[31]) : ""));
                            }
                        });
                    }
                }
                , function (data, i, n, value) {
                    return formatService(data);
            }, null, null, _autourl);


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
                            //updatePrice($('#a_' + _cnt));
                            $('#lua_' + _cnt).val(toInt($('#lua_' + _cnt).val(), 0) + 1);
                            updatePrice($('#lua_' + _cnt));
                            setTimeout(function () {
                                $(me).focus();
                            }, 1);
                        }
                    }
                }
            });
            if (!already) {
                autoPostPackStoreService(me, row, 1);
                me.val(row[1]);
                $('.add').first().click();
            }
        }
        return true;
    }
    function checkServiceVariateBarCode(me, meID, meSID, barcode) {
        var buyerID = toInt($("#BuyerID").val(), -1);
        var StoreID = toInt($("#StoreID").val(), -1);
        var table = $("#tableItems");
        var _autourl = 'get.aspx?op=Auto&table=StoreServices&qd=storeservicesvariatebarcodeauto' + '&BuyerID=' + buyerID + '&StoreID=' + StoreID + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            return false;
        }
        if (row && row.length && row.length > 10) {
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
                        //updatePrice($('#a_' + _cnt));
                        $('#lua_' + _cnt).val(toInt($('#lua_' + _cnt).val(), 0) + 1);
                        updatePrice($('#lua_' + _cnt));
                        setTimeout(function () {
                            $(me).focus();
                        }, 1);
                    }
                }
            });
            if (!already) {
                autoPostPackStoreService(me, row, 1);
                me.val(row[1]);


                $('.add').first().click();
            }
        }
        return true;
    }

    function doMore() {
        $('.add').click(function () {
            var storeID = toInt($("#StoreID").val(), -1);
            //if (!hasValuePositive(storeID)) {
            //    alert(Lang.ChooseStore);
            //    return;
            //}
            var table = $("#tableItems");
            $('tr:last', table).after(addRow(null));
            disableKeydownOnLastInputByName('Tax');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            if (storeMode) {
                $('.acc').hide();
                disableKeydownOnLastInputByName('Num');
            }
            $('.remove', lastRow).click(function () {
                removeRow($(this));
            });

            dateSelect('#tableItems tr:last .dateSelect');
            //autoCompleteFree('Units', 'enumauto', "#tableItems tr:last .unitname", "#justfurfun"
            //    , tableAutoPostPack
            //    , formatItemNameCode);
            // for new items : read from ServicePrices
            //var more = encodeURIComponent("&StoreID=" + storeID);
            setServiceAutoComplete();
             // Handle barcode reader
            $(`.comment, .unitname, .saletype,  .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
            , .amount, .price, .buyprice, .salesmancommission, .total, .basepricetotal, .discount, .tax, .svat`, lastRow).blur(function () {
                    checkExistsItem(this, 'id', '#sid_');
            });

            $("#tableItems tr:last .storeservicename").blur(function () {
                // se_id, sid_id
                var me = $(this);
                var meID = me.attr('id'); // se_1
                var meSID = '#sid_' + meID.substring(meID.indexOf('_') + 1);

                var barcode = $(this).val();
                var stsID = $(meSID).val(); // StoreServiceID
                if (barcode.length > 10 && stsID == '') {
                    // it is a barcode
                    if (!checkServiceBarCode(me, meID, meSID, barcode))
                        if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                            $(me).val('');
                            setTimeout(function () { $(me).focus(); }, 10);
                        }
                }
            });
            //$("#tableItems tr:last .amount").blur(function () {
            //    checkReturnedAmount($(this));
            //});

            $('.greaterunitamount, .littleunitamount, .middleunitamount', lastRow).blur(function () { updatedDeliveredAmount(this); });
            $('.price, .amount, .discount, .tax, .svat, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
            commaInputs();
            monetaryKeys();
            autoPercentSign();
            returnFromPastYearChecked();
            showCodeCheckBox();
            $('.salesmancommission').blur(function () { updateTotal(); });

            setTimeout(function () {
                $("#tableItems tr:last .storeservicename").focus();
            }, 10);
        });
        insertValidation();
        monetaryInputsSet(null, '#ReturnDate');
        commaInputs();
        percentInputsSet();
        updateTotal();
    }
    doMore();

    $('#selectItems').click(function () {
        var _url = 'get.aspx?op=GetHtml&table=StoreDraft&view=storedraftselect' + appendTime();
        var btns = {};
        btns[Lang.OK] = "OK";
        btns[Lang.Cancel] = "_CANCEL_";
        showPopup(_url, function (v, m, f) {
            if (v == "OK") {
                $('#StoreDraftID').val(f.SStoreDraftID);
                $('#StoreDraftName').val(f.SStoreDraftName);
                $('#BuyerID').val(f.SBuyerID);
                $('#BuyerName').val(f.SBuyerName);
                $('#VisitorID').val(f.SVisitorID);
                $('#StoreName').val(f.SStoreName);
                $('#StoreID').val(f.SStoreID);
                $('#VisitorName').val(f.SVisitorName);
                $('#Pursant').val(f.SPursant);
                $('#FactorTotalDiscount').val(f.SFactorTotalDiscount);
                for (var i = 0; i < _Context.selectResult.length; i++) {
                    var row = addRow($(_Context.selectResult[i]));
                    $('#tableItems').append(row);
                    var lastRow = $('tr:last', '#tableItems');
                    $('.greaterunitamount, .littleunitamount, .middleunitamount', lastRow).blur(function () { updatedDeliveredAmount(this); });
                    $('.price, .amount, .discount, .tax, .svat, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
                    $('.remove', lastRow).click(function () {
                        removeRow($(this));
                    });
                    if (storeMode) {
                        $('.acc').hide();
                        disableKeydownOnLastInputByName('Num');
                    }
                    commaInputs();
                   // monetaryKeys();
                }
                updateTotal();
                returnFromPastYearChecked();
                showCodeCheckBox();
            }
        }, btns);
    });

    if (storeMode) {
        $('.acc').hide();
        $('.store').hide();
        $('.popupTitle').html(_Context.title);
        if ($("#StoreKeeperName").val() == '') {
            $("#StoreKeeperID").val(_Context.personnelID);
            $("#StoreKeeperName").val(_Context.personnelName);
        }
    }
    else {
        $('.store').hide();
        $('.popupTitle').html(Lang.ReturnInvoice);
        if ($("#AccountantName").val() == '') {
            $("#AccountantID").val(_Context.personnelID);
            $("#AccountantName").val(_Context.personnelName);
        }
    }

    if (mID > 0) {
        //uploadify('#ChooseFile', '#FileName', '#StartUpload', 'workflow/return/' + mID
        //           , function (fileName) {
        //               $('#FileNameDisplay').html(fileName);
        //           });
        var path = "workflow/return/" + mID;
        setFile("#FileName", path);
        var imageUpload = $('#ImageUpload');
        FileUploadEvents(imageUpload, path, false, false);
        $('#workflowtasks').html(showWorkflowTasks(mID, WorkflowTypeEnum.Return));
    }
    else
        $('.transDiv').hide();

    //$('.amount').blur(function () {
    //    checkReturnedAmount($(this));
    //});

    //function checkReturnedAmount(me) {
    //    debugger;
    //    if (!$("#ReturnFromPastYear").is(':checked')) {
    //        let id = me.attr('id');
    //        id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
    //        let storeServiceID = toInt($('#sid_' + id).val(), -1);
    //        let returnItemID = toInt($('#sdi_' + id).val(), -1);
    //        let currentAmount = toFloat_New(me.val(), 0);
    //        let storedraftID = $("#StoreDraftID").val();

    //        $.ajax({
    //            url: 'service.asmx/GetReport?table=Returns&qd=getremainingamountofreturneditem&StoreDraftID=' + storedraftID + '&StoreServiceID=' + storeServiceID + '&ReturnItemID=' + returnItemID,
    //            type: 'GET',
    //            async: false,
    //            success: function (result) {
    //                let status = JSON.parse(result);
    //                if (status.length > 0) {
    //                    let raminingAmount = toFloat_New(status[0]["RemainingAmount"], 0);
    //                    let returnItemNum = toFloat_New(status[0]["ReturnItemNum"], 0);
    //                    if (returnItemID > 0 && returnItemNum > 0)
    //                        raminingAmount += returnItemNum;
    //                    if (currentAmount > raminingAmount) {
    //                        let serviceTitle = $("#se_" + id).val();
    //                        alert(Lang.ReturnedAmountIsGreaterThanAllowedAmount + "\n\n" +
    //                            Lang.CommodityName + ": " + serviceTitle + "\n" +
    //                            Lang.EnteredAmount + ": " + currentAmount + "\n" +
    //                            Lang.AllowedAmount + ": " + raminingAmount);
    //                    }
    //                }
    //            },
    //            error: function (xhr, ajaxOptions, thrownError) {

    //            }
    //        });
    //    }
    //}
    if (_options.viewController == interfaceEnum.TaxPayer) //taxpayer
    {
        $('.not_taxpayer').hide();
    }

}