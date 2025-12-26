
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
function view_shoppurchase() {
    var cnt = 0, mID = -1, mTreePathWasEmpty = true, checkBarcodeLength = 1;
    var salePriceDecimalPoint = toInt(getSettings('SalePriceDecimalRound'), 0);
    checkBarcodeLength = toInt(getSettings('CheckBarcodeLength'), 1);
    var noAccessToDiscount = hasAccess("sales", "purchase", "no_access_to_discount") && !_Context.isAdmin;
    var storeMode = true;
    makeChosen();
    $("#tableItems").smartTable();
    replacePrintButton({
        primary: {
            text: Lang.Print + '-' + Lang.CateringFormat,
            href: Router.Generate("print-purchase", { params: { id: _Context.id }, query: { print: "true", report: 'catering' } })
                , type: 2, mode: 0, id: _Context.id
        },
        other: [
            {
                text: Lang.OfficialFormat,
                href: Router.Generate("print-purchase", { params: { id: _Context.id }, query: { print: "true" } })
                , type: 2, mode: 0, id: _Context.id
            }
        ]
    });

    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumDiscount = 0, sumSalePrice = 0;
        $('.total').each(function (index, value) {
            sumPrice += toFloat_New($(value).val(), 0);
        });
        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });
        $('.saleworth').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            var amount = toFloat_New($('#a_' + id).val(), 0); // Amount
            sumSalePrice += toFloat_New((toFloat_New($(value).val(), 0) * amount).toFixed(_Context.decimalPoints), 0);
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

        $('#TotalPrice').val(sumPrice.toFixed(_Context.decimalPoints));
        $('#SumSalePrice').val(sumSalePrice.toFixed(_Context.decimalPoints));
        $('#SumSalePrice').attr('title', numberWithCommas(sumSalePrice - sumPrice));
        $('#TotalAmount').val(sumAmount);

        var factorTotalDiscount = $('#FactorTotalDiscount').val();
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = Math.round(toFloat_New(toFloat_New(factorTotalDiscount.replace('%', ''), 0) * toFloat_New($('#TotalPrice').val(), 0) / 100, 0)); // factortotaldiscount
        }
        factorTotalDiscount = toFloat_New(factorTotalDiscount, 0);

        $('#TotalDiscount').val((sumDiscount + factorTotalDiscount).toFixed(_Context.decimalPoints));

        updateFormTotal();
    }
    function updateFormTotal() {

        var total = toFloat_New($('#TotalPrice').val(), 0) - toFloat_New($('#TotalDiscount').val(), 0) + toFloat_New($('#ShipmentPrice').val(), 0);
        $('#FinalPrice').val(total.toFixed(_Context.decimalPoints));
         autoSumOnComplexPayMethod();
        commaInputsSet();
    }
    function updatePrice(was) {
        var id = $(was).attr('id');
        var price = 0;
        var amount = 0;
        var unitCarrency = 1;
        if (id) {
            id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
            price = $('#pr_' + id).val();
            amount = $('#a_' + id).val();
            unitCarrency = toFloat($('#ucc_' + id).val(), 1);
            $('#t_' + id).val((toFloat_New(price, 0) * toFloat(amount, 0) * unitCarrency).toFixed(_Context.decimalPoints));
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
    function setServiceData(serviceNameInput, data, defaultValue) {
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=purchaseunitsauto&ServicePriceID=' + data[0];
        autoComplete('Units', 'purchaseunitsauto', "#tableItems tr:last .unitname", "#justfurfun",
            function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
                if (data[2] && data[2] != 0) {
                    $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                }
                else {
                    $('#ucc_' + id1).val('1');
                }
            }
        , null, null, null, _autourl1);
        serviceNameInput.next().val(0); // StoreServicesID
        serviceNameInput.next().next().val(data[0]); // ServicePriceID
        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        if (data[21] != 4) {
            if (toFloat(data[14], 0) > 0 || toFloat(data[22], 0) == 0) {
                $('#sw_' + id).val(toMonetary(data[8]));
            }
            else {
                $('#sw_' + id).val(toMonetary(data[22]));
            }
            if (data[11]) {
                $('#pr_' + id).val(toMonetary(data[4])); //data[11]; always show the last Purchase Buy Price
            }
        } else {
            if (data[13]) {
                $('#sw_' + id).val(toMonetary(data[13]));
            }
            if (data[4]) {
                $('#pr_' + id).val(toMonetary(data[4]));
            }
        }
        $('#lua_' + id).val(defaultValue);
        $('#lua_' + id).blur();
        $('#u_' + id).next().val(data[5]); // unitid
        $('#u_' + id).val(data[6]); // unitname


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
        updateTotal();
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

    var guaReadonly = "", muaReadonly, unitsAmount;
    function addRow(node, fromExcel) {
        guaReadonly = "";
        muaReadonly = "";
        unitsAmount = "0-0-0";
        // id="x" --> the validationEngine requires ID
        var readonly = (node != null && !fromExcel) ? ' readonly="readonly" ' : '';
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
        if (toBool(getNodeVal(node, "UnusualBuyPriceChange"), false)) {
            row = '<tr class="orangbg">';
        }
        row += '<td data-th="' + Lang.Row + '" class="row-number align-center">' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.Service + '">'
            + '<input type="hidden" id="id_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="hidden" name="DrugStoreOffer" value="' + getNodeVal(node, "DrugStoreOffer", 0) + '" />'
           + '<div class="input-group input-group-sm">'
            + '<input type="text" id="se_' + cnt + '" title="' + getNodeVal(node, "StoreServiceName") + '" name="StoreServiceName" value="'
            + getNodeVal(node, "StoreServiceName") + '" class="full-width min-width-200 storeservicename form-control minif' + cnt + '"' + readonly + ' />'
            + '<input type="hidden" id="sid_' + cnt + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceid" />'
            + '<input type="hidden" name="ServicePriceID" value="' + getNodeVal(node, "ServicePriceID") + '" id="seid_' + cnt + '" class="servicepriceid" />'
            + '<input type="hidden" id="varid_' + cnt + '" name="ServiceVariateID" value="' + getNodeVal(node, "ServiceVariateID", 0) + '" class="ServiceVariateID" />'
            + '<input type="hidden" id="serviceid_' + cnt + '" name="ServiceID" value="' + getNodeVal(node, "ServiceID", 0) + '" class="serviceid" />'
            + '<span class="input-group-btn">'
            + '<input type="button" id="neuS_' + cnt + '" value="..."' + ((node !== null && !fromExcel) ? 'disabled="disabled"' : '') + ' class="neuS btn btn-dark-grey" />'
            + '</span>'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '" class="align-center hidden">'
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
            + '<input type="text" id="lua_' + cnt + '" name="LittleUnitAmount" autocomplete="off" value="' + unitsAmount.substring(unitsAmount.lastIndexOf('-') + 1, unitsAmount.length) + '" class="validate[custom[number]]  min-width-80 littleunitamount form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center width-70 hidden" data-th="' + Lang.Content + '">' // Context
            + '<input type="text" readonly="readonly" id="guc_' + cnt + '" name="GreaterUnitContext" value="' + getNodeVal(node, "GreaterUnitContext", 0) + '" class="greaterunitcontext form-control input-sm align-center" />'
            + '<input type="text" readonly="readonly" id="muc_' + cnt + '" name="MiddleUnitContext" value="' + getNodeVal(node, "MiddleUnitContext", 0) + '" class="middleunitcontext form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Num + '" class="align-center width-70">'
          //  + '<div class="input-group input-group-sm">'
            + '<input type="text" readonly="readonly" id="a_' + cnt + '" name="Amount" value="' + getNodeVal(node, "Amount", "0")
            + '" class="amount  validate[custom[number],minif[0.0001]] form-control input-sm align-center" />'
          //  + '<span class="input-group-addon no-left-border no-right-border">X</span>'
            + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="'
            + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control align-center hidden" />'
          //  + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '" class="align-center acc">'
            + '<input type="text" id="pr_' + cnt + '" name="Price" value="'
            + getNodeVal(node, "Price") + '" class="acc price monetary validate[custom[integer]] form-control input-sm align-center min-width-80" />'
            + '</td>';

        row += '<td data-th="' + Lang.SalePrice + '" class="align-center acc">'
           + '<input type="text" id="sw_' + cnt + '" name="SaleWorth" value="'
            + getNodeVal(node, "SaleWorth") + '" class="acc saleworth monetary validate[custom[integer]] form-control input-sm align-center  min-width-80" />'
           + '</td>';

        row += '<td data-th="' + Lang.ExpirationDate + '" class="align-center expiredatetd width-150">'
            + '<div class="input-group">'
            + '<input type="text" id="e_' + cnt + '" name="ExpireDate' + cnt + '" value="'
            + getNodeVal(node, "ExpireDate") + '" class="dateSelect ExpireDate form-control input-sm" ' + readonly + ' />'
            + '<a id="ds_' + cnt + '" class="dateexchange input-group-addon input-sm"  title="' + Lang.DateExchange + '" ><span class="fa fa-exchange"></span></a>'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.TotalPrice + '" class="align-center acc">'
            + '<input type="text" id="t_' + cnt + '" name="Total" value="'
            + (getNodeVal(node, "Price", 0) * getNodeVal(node, "Amount", 0) * getNodeVal(node, "UnitCurrencyConverter", 1)).toFixed(_Context.decimalPoints)
            + '" class="acc total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
            + tdEnd();

        row += '<td data-th="' + Lang.Discount + '" class="align-center acc">'
            + '<input type="text" id="d_' + cnt + '" name="Discount" value="'
            + getNodeVal(node, "Discount") + '"' + (noAccessToDiscount ? ' disabled="disabled" ' : '') + ' class="acc discount monetary percent validate[custom[integer]] form-control input-sm align-center" />'
            + tdEnd();

        row += '<td class="align-center width-100 action-remove">'
            + '<div class="row margin-0">'
            + '<div class="col-xs-3 padding-0"><input type="checkbox" class="donotchangeprice" name="DoNotChangePrice' + cnt + '" title="' + Lang.DoNotChangePrice + '" id="dncp_' + cnt + '" v="' + getNodeVal(node, "DoNotChangePrice", 0) + '" /></div>'
            + '<div class="col-xs-9"><a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a></div></div>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }
    function PayMethodChange(foreChangeDefault) {
        $('#PayCheckName').removeClass('validate[required]');
        $('.topics').hide();
        var method = toInt($('#PayMethod').val(), SalesInvoicePayMethodEnum.Cash);
        if (method != SalesInvoicePayMethodEnum.Check && method != SalesInvoicePayMethodEnum.Complex) {
            //$('#PayCheckName,label[for="PayCheckName"]').hide();
            $('.newCheck').hide();
        }
        else {
            //$('#PayCheckName,label[for="PayCheckName"]').show();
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
            $('.topics').show();
            $('#DueTopicTitle').removeClass('validate[required]');
            $("label[for = DueTopicCode]").text(Lang.Bank);
            $('.owetopic').hide();
            $('#CashPrice, #CheckPrice, #DuedPrice, #BankPrice').blur(function () {
                autoSumOnComplexPayMethod($(this));
            });
            autoSumOnComplexPayMethod();

        }
        else {
            $('.nocomplex').show();
            $('.complex').hide();
            $('#OwedPrice').val(0);
            $('#CashPrice').val(0);
            $('#BankPrice').val(0);
            $('#CheckPrice').val(0);
        }
        if (method == SalesInvoicePayMethodEnum.Bank) {
            $('.topics').show();
            $("label[for = DueTopicCode]").text(Lang.Bank);
            $('.owetopic').hide();
        }
        // select owetreepath for shop version
        setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'BuyTreePath');
        if (!storeMode && (foreChangeDefault || mID == -1 || mTreePathWasEmpty)) {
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
            else if (method == SalesInvoicePayMethodEnum.Bank || method == SalesInvoicePayMethodEnum.Complex) {
                $('#DueTopicCode,#DueTopicTitle').val('');
                $('#DueTopicTitle').unautocomplete();
                $('#DueTopicCode').unautocomplete();
                autoComplete('Trees', 'treestypedauto', '#DueTopicTitle', '#DueTreePath', function (event, data, formatted) {
                    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                    var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                    if (hasChild || canHaveSubTree) {
                        $('#ToTopic, #ToTopicID').val('');
                        if (hasChild)
                            alert(Lang.HasChild);
                        else
                            alert(Lang.HasSubTreeBut);
                    }
                }, formatTreePath, null, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=0' + appendTime());
            }
        }
        if ((foreChangeDefault || mID == -1) && method == SalesInvoicePayMethodEnum.Complex) {
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CashTopicCode', '#CashTopicTitle', '#CashTreePath', 'FundTreePath');
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', 'PayCheckTreePath');
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DuedTopicCode', '#DuedTopicTitle', '#DuedTreePath', 'DueTreePath');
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
       // autoCompleteFree('PayCheck', 'paycheckauto', '#PayCheckName', '#PayCheckID', null, null, null, more);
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

    function purchaseTypeChange(notChangeDefault) {
        updatePrice();
        var purchaseType = toInt($('#PurchaseType').val(), 0);
        if (purchaseType == 0 || purchaseType == 3) {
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

    function dateExchange() {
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

    // ------------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#MasterID').val(), -1);
    var manualNoSerial = toInt(getSettings('ManualNoSerial'), 0);
    if (manualNoSerial <= 0) {
        $('#NOSerial').attr('readonly', 'readonly');
        if (mID <= 0) {
            $('#SellerName').blur(function () {
                $('#NOSerial').val('');
            });
        }
    }
    //storeMode = $.urlParam('menu') != 'accountinga';
    storeMode = !hasAccess("links", "mainmenu", "accounting") && !hasAccess("links", "mainmenu", "sales");

    if (noAccessToDiscount)
        $('#FactorTotalDiscount').attr('readonly', 'readonly');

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
    setValue('#PayMethod');
    setValue('#PurchaseType');

    setValue("#WorkflowStatus");
    if ($('#WorkflowStatus').val() == 1)
        $('.DesiredDocNo').hide();

    // MasterForm
    $('.popupTitle').html(Lang.PurchaseInvoice);
    if ($("#ReceiptDate").val() == '')
        $("#ReceiptDate").val(_Context.today);

    autoCompleteFree('Personnel', 'personnelselectauto', '#SellerName', '#SellerID', null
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

    if (mID == -1) {
        setDefault('Purchase', 'lastpurchaseowe', "#OweTreePathName", "#OweTreePath");
        addClick();
    }

    $('#PurchaseDiscount').blur(function () { updateTotal(); });
    $('#FactorTotalDiscount').blur(function () { updateTotal(); });
    checkAuto();


    // DetailForm
    if (hasValuePositive(mID)) {
        fillTable("get.aspx?op=GetXml&qd=purchaseitem&PurchaseID=" + mID, '#tableItems', addRow);
        $(`.comment, .unitname, .saletype, .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .amount, .price, .shipmentpriceadded, .othercostsadded, .consumerprice, .saleworth, .ppercent, .profitpercent, .ExpireDate
        , .drugstoreoffer, .drugstoreofferitem, .projectlabel, .equipmentlabel, .personlabel, .series
        , .total, .totalsale, .discount, .tax, .svat`).blur(function () {
            checkExistsItem(this, 'id', '#seid_');
        });
        $('.greaterunitamount, .littleunitamount, .middleunitamount, .middleunitamount').blur(function () { updatedDeliveredAmount(this); });
        setChecked('.donotchangeprice');
        disableKeydownOnLastInputByName('Discount');
        dateExchange();
    }

    var repeat = $("#Repeat").val();
    if (toInt(repeat, 0) === 1) {
        $("#NOSerial").val("");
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

    if (storeMode)
        $('.acc').hide();
    $('.price, .amount, .discount, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount').blur(function () { updatePrice(this); });
    $('.price').focus(showPriceTooltip);
    $('.price').blur(function () {
        var id = $(this).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1);
        $('.alert-dismissable').remove();
        setTimeout(function () {
            $('#sw_' + id).focus();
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
        $('#a_' + id).val(''); // amount
        $('#se_' + id).val(""); // StoreServiceName
        $('#se_' + id).next().val(-1); // StoreServiceID
        $('#pr_' + id).val(''); // price
        $('#sw_' + id).val(''); // saleworth
        $('#t_' + id).val(0); //totalPreice
        $('#guc_' + id).val(0);// graterunitcontext
        //$('#spa_' + id).val(0); // shipmentpriceadedd
       // $('#ta_' + id).val(0); // tax
        // $('#sv_' + id).val(0); // single vat
        updateTotal();
        $who.parent().parent().parent().parent().hide();
        $('.ProductionDate', $who.parent().parent().parent().parent()).attr('name', 'ProductionDate');
        $('.ExpireDate', $who.parent().parent().parent().parent()).attr('name', 'ExpireDate');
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
    $('.add').click(function () {
        addClick();
    });
    function addClick(excel) {
        /*if (!hasValuePositive($('#SupplierID').val())) {
            alert(Lang.ChooseSupplier);
            return;
        }*/
        var table = $('#tableItems');
        $('tr:last', table).after(addRow(excel ? excel : null, excel ? true : false));
        disableKeydownOnLastInputByName('Discount');
        if (!excel)
            Growl.Notice(Lang.RowAddedSuccessfully);
        var lastRow = $('tr:last', table);
        dateSelect('#tableItems tr:last .dateSelect');
        dateExchange();
        if (storeMode)
            $('.acc').hide();
        /* autoCompleteFree('Units', 'enumauto', "#tableItems tr:last .unitname", "#justfurfun"
             , tableAutoPostPack
             , formatItemNameCode);*/
        // for new items : read from ServicePrices
        //var supplier = $("#SupplierID").val();
        var more = null; //'Model=' + supplier;
        autoCompleteFree('ServicePrice', 'servicepriceauto', "#tableItems tr:last .storeservicename", "#tableItems tr:last .storeserviceid"
            , autoPostPackServicePrice
            , function (data, i, n, value) {
                return formatServicePrice(data);
            }, null, more, null);
        // Handle barcode reader
        $(`.comment, .unitname, .saletype, .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .amount, .price, .shipmentpriceadded, .othercostsadded, .consumerprice, .saleworth, .ppercent, .profitpercent, .ExpireDate
        , .drugstoreoffer, .drugstoreofferitem, .projectlabel, .equipmentlabel, .personlabel, .series
        , .total, .totalsale, .discount, .tax, .svat`, lastRow).blur(function () {
            checkExistsItem(this, 'id', '#seid_');
        });
        $("#tableItems tr:last .storeservicename").blur(function () {
            // se_id, sid_id
            var me = $(this);
            var meID = me.attr('id'); // se_1
            var meSID = '#seid_' + meID.substring(meID.indexOf('_') + 1);

            var barcode = $(this).val();
            var stsID = me.next().val(); // StoreServiceID
            if ((barcode.length > 10 || (checkBarcodeLength == 0 && barcode.length > 0)) && stsID == '') {
                // it is a barcode
                barcode = fa2En(barcode);
                if (!checkServiceBarCode(me, meID, meSID, barcode)) {
                    if (!checkServiceVariateBarCode(me, meID, meSID, barcode)) {
                        $(me).val('');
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
                    var _autourl = 'get.aspx?op=Auto&table=Service&qd=servicefirstmodelandbaseunit&ServiceID=' + _Context.resultID + appendTime();
                    var data = getServerValues(_autourl);
                    $('#se_' + id).val(data[1]);//servicename
                    $('#seid_' + id).val(data[0]);//servicepriceid
                    $('#u_' + id).val(data[3]);//unitname
                    $('#u_' + id).next().val(data[2]);//unitid
                    $('#serviceid_' + id).val(_Context.resultID);//serviceid
                    //setDefaultByTitle('Service', 'servicefirstmodel', '#se_' + id, '#seid_' + id, _Context.resultID)
                    //$('#PayCheckID').val(_Context.resultID);
                }
                _Context.id = oldID;
            }
            var serviceId = toInt($('#serviceid_' + id).val(), -1);
            if (serviceId <= 0)
                serviceId = -1;
            _Context.id = serviceId;
            var _url = 'get.aspx?op=GetHtml&table=service&qd=servicedetail&id=' + serviceId +'&ParentRelatedID=-1' + appendTime();
            showPopup(_url, showcallback, getButtons());
        });
        $('.greaterunitamount, .littleunitamount, .middleunitamount', lastRow).blur(function () { updatedDeliveredAmount(this); });
        $('.price, .amount, .discount, .unitname, .littleunitamount, .greaterunitamount, .middleunitamount', lastRow).blur(function () { updatePrice(this); });
        $('.price', lastRow).blur(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1);
            $('.alert-dismissable').remove();
            setTimeout(function () {
                $('#sw_' + id).focus();
            }, 20);
            });
        $('.price', lastRow).focus(showPriceTooltip);
        $('.saleworth', lastRow).blur(function () { updateTotal(); });
        commaInputs();
        monetaryKeys();
        // Focus the input used for StoreServiceName
        //$('input[name=StoreServiceName]', lastRow).focus();
        setTimeout(function () {
            $("#tableItems tr:last .storeservicename").focus();
        }, 10);
    };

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
            $('tr .servicepriceid', table).each(function () {
                if ($(this).attr('id') != meSID) {
                    if ($(this).val() == row[0]) {
                        var v = toInt($(this).parent().find('.ServiceVariateID').val(), 0);
                        if (v == 0) {
                            already = true;
                            me.val('');
                            var aID = $(this).attr('id');
                            var _cnt = aID.substring(aID.indexOf('_') + 1);
                            //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
                            //updatePrice($('#a_' + _cnt));
                            litelAmountElm = $('#lua_' + _cnt);
                            litelAmountElm.val(toInt(litelAmountElm.val(), 0) + 1);
                            litelAmountElm.blur();
                            updatePrice(litelAmountElm);
                            setTimeout(function() {
                                    $(me).focus();
                                },
                                1);
                        }
                    }
                }
            });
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
            $('tr .servicepriceid', table).each(function () {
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
                        var aID = $(this).attr('id');
                        var _cnt = aID.substring(aID.indexOf('_') + 1);
                        //$('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
                        //updatePrice($('#a_' + _cnt));
                        litelAmountElm = $('#lua_' + _cnt);
                        litelAmountElm.val(toInt(litelAmountElm.val(), 0) + 1);
                        litelAmountElm.blur();
                        updatePrice(litelAmountElm);
                        setTimeout(function () {
                            $(me).focus();
                        },
                            1);
                    }
                }
            });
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

    $('#CashPrice,#CheckPrice,#OwedPrice').blur(setRequireds);
    setRequireds();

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
    $('#ShipmentPrice').blur(function () { updateFormTotal(); });
    $('#DistributionShipmentPrice').click(function () {
        var table = $("#tableItems");
        var mainShipmentPrice = toFloat($('#ShipmentPrice').val(), 0);
        var shipmentPrice = mainShipmentPrice;
        var totalAmount = toFloat($('#TotalAmount').val(), 0);
        var distShipmentPriceOnSaleWorth = toInt(getSettings('DistShipmentPriceOnSaleWorth'), 0);
        var amount = 0;
        var count = 0;

        if (shipmentPrice > 0 && totalAmount > 0) {

            //if (mainShipmentPrice >= totalAmount) {
            //    var totalAmount = toFloat($('#TotalAmount').val(), 0);
            //    shipmentPrice = shipmentPrice;
            //    while (shipmentPrice % totalAmount !== 0) {
            //        shipmentPrice = shipmentPrice - 1;
            //        count++;
            //    }
            //}

            amount = toFloat((shipmentPrice / totalAmount).toFixed(salePriceDecimalPoint), 0);
            //if (amount < 1)
            //{
            //    amount = toFloat(amount.toFixed(2), 0);
            //}
            $('tr .storeserviceid', table).each(function () {
                var id = $(this).attr('id');
                id = id.substring(4);
                var price = toFloat($('#pr_' + id).val(), 0);
                var saleWorth = toFloat($('#sw_' + id).val(), 0);
                $('#pr_' + id).val(price + amount);
                if (saleWorth && distShipmentPriceOnSaleWorth > 0)
                    $('#sw_' + id).val(saleWorth + amount);
                // }
                updatePrice('#a_' + id);
            });
            //if (count > 0) {
            //    $('#ShipmentPrice').val(numberWithCommas((mainShipmentPrice - shipmentPrice).toFixed(2)));
            //    count = 0;
            //} else {
            if (mainShipmentPrice - (totalAmount * amount) > 0)
                $('#ShipmentPrice').val((mainShipmentPrice - (totalAmount * amount)).toFixed(salePriceDecimalPoint));
                else
                    $('#ShipmentPrice').val(0);
            //}
            updateTotal();
        }
    });
    if (mID > 0) {
        //uploadify('#ChooseFile', '#FileName', '#StartUpload', 'workflow/purchase/' + mID
        //           , function (fileName) {
        //               $('#FileNameDisplay').html(fileName);
        //           });
        var path = "workflow/purchase/" + mID;
        setFile("#FileName", path);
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
            html += '<td>' + numberWithCommas(getNodeVal(node, "Price")) + '</td>';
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
        $('<div class="alert alert-success alert-dismissable pricetooltiptablediv" style="position:absolute;z-index:1000">' + html +
        '<button type="button" class="close" ' +
                'data-dismiss="alert" aria-hidden="true">' +
            '&times;' +
        '</button>' +
            '</div>').appendTo($('#TolTipDiv'));
        if (mID < 0) {
            $('#MonetaryUnitID').val(_Context.monetaryUnitId);
        }
        //alert(html);
    };
    $("#jqi").css("width", "100%");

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
                        addClick();
                        var lastRow = $('tr:last', '#tableItems');
                        removeRow($('.remove', lastRow));
                    }
                },
                error: ajaxError
            });
            autoPercentSign();
            updateTotal();
            DeleteFile(temp["name"], path);
        }
    };
}