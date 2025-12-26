/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-11: combined with salesinvoice
    92-10-30: file created
*/
function view_drugstorestoredraft() {
    somethingChanged = false;
    document.onkeydown = function (e) {
        if (e.target.type == 'text') {
            if (e.target.value != '')
                return;
        }
        switch (e.which) {
            case 37: // left
                $('.next').click();
                break;

            case 39: // right
                $('.prev').click();
                break;

            default: return; // exit this handler for other keys
        }
        e.preventDefault(); // prevent the default action (scroll / move caret)
    };
    var accessToTaminprescriptionrecord = hasAccess("general", "generalsettings", "prescriptionrecord");
    var noAccessToDiscount = hasAccess("sales", "storedraft", "no_access_to_discount") && !_Context.isAdmin;
    var noAccessToInsuranceContribution = hasAccess("sales", "storedraft", "no_access_to_insurance_contribution") && !_Context.isAdmin;
    makeChosen();
    $("#tableItems").smartTable();
    var pagetitle = 'SalesInvoice';
    replacePrintButton({
        primary: {
            text: Lang.Paraphrase,
            href: '',
            //Router.Generate("print-storedraft",
            //{ params: { ids: _Context.id, title: pagetitle }, query: { print: "true", report: 'catering' } }),
            type: -1,
            mode: -1,
            id: -1,
            class: 'paraphrase'
        }
        ,
        other: [
            {
                text: "A5",
                href: Router.Generate("print-drugstoredraft", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'prescription', print: 'true' } })
                , type: 6, mode: 0, id: _Context.id
            },
            {
                text: "A4",
                href: Router.Generate("print-drugstoredraft", { params: { ids: _Context.id, title: pagetitle }, query: { report: 'drugstoresimple', print: 'true' } })
                , type: 6, mode: 0, id: _Context.id
            },
            {
                text: Lang.Paraphrase + 2,
                href: '', //Router.Generate("print-storedraft", { params: { ids: _Context.id, title: Lang.DrugStorePayCode }, query: { report: 'PayCode', print: "true" } })
                type: -1, mode: -1, id: -1
                , class: 'paraphrase2'
            }
        ]
    });

    var cnt = 0, cnt1 = 0, mID = -1, workflowStatus = 0, mTreePathWasEmpty = true, DiscountPercent = '', changePriceAccess = true
        , changeamountAccess = true, editOtherUserFactor = true, accessToPaymethod = false, accessToChangeSalePrice = false
        , editStoreServiceDef = false, hasChangeed = false, technicalRight = 0, otcTechnicalRight = 0
        , hasTechnicalRight = false, hasOtcTechnicalRight = false;

    var doConfirmForReltaedService = toInt(getDrugStoreSettings('DoConfirmForReltaedService'), 0);
    var doFinalizeAfterBankConfirm = toInt(getDrugStoreSettings('DoFinalizeAfterBankConfirm'), 0);
    var printerIP = getSettings('PrinterIP') === null ? 'localhost' : getSettings('PrinterIP').trim().length > 0 ? getSettings('PrinterIP').trim() : 'localhost';
    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumDiscount = 0, sumInsuranceContribution = 0
            , sumPrefExchange = 0
            , sumPatientContribution = 0, sumDifference = 0;
        $('.total').each(function (index, value) {
            sumPrice += toFloat_New($(value).val(), 0);
        });
        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });
        $('.insurancecontribution').each(function (index, value) {
            sumInsuranceContribution += toFloat_New($(value).val(), 0);
        });
        $('.prefexchangeprice').each(function (index, value) {
            sumPrefExchange += toFloat_New($(value).val(), 0);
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
        $('.insurancecontribution').each(function (index, value) {
            if (toInt($(value).val(), 0) > 0) {
                var id = $(value).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                var total = toFloat_New($('#t_' + id).val(), 0); // total
                var amount = toFloat_New($('#a_' + id).val(), 0); // amount
                var insurancePrice = toFloat_New($('#ipr_' + id).val(), 0); // insurancePrice
                sumDifference += Math.round(toFloat_New(total - (amount * insurancePrice), 0), 0);
            }
        });
        //$('.salesmancommission').each(function (index, value) {
        //    var id = $(value).attr('id');
        //    id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
        //    var total = toFloat($('#t_' + id).val(), 0); // total
        //});
        $('#Difference').val(sumDifference.toFixed(_Context.decimalPoints));
        $('#TotalPrice').val(sumPrice.toFixed(_Context.decimalPoints));
        $('#TotalAmount').val(sumAmount);

        var technicalRightInsurance = toFloat($('#TechnicalRightObligation').val(), 0);
        var technicalRight = toFloat($('#PreScriptionTechnicalRight').val(), 0);
        if (technicalRightInsurance < 0)
            technicalRightInsurance = ((technicalRightInsurance * -1) / 100) * technicalRight;
        else {
            if (technicalRightInsurance > technicalRight)
                technicalRightInsurance = technicalRight;
        }
        $('#TotalInsuranceContribution').val(sumInsuranceContribution + technicalRightInsurance);
        $('#Insurance').val(sumInsuranceContribution + technicalRightInsurance - sumPrefExchange);
        $('#Exchange').val(sumPrefExchange);
        $('#TotalPatientContribution').val(sumPatientContribution);
        var factorTotalDiscount = $('#FactorTotalDiscount').val();
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = Math.round(toFloat_New(toFloat_New(factorTotalDiscount.replace('%', ''), 0) * (toFloat_New($('#TotalPrice').val(), 0) - sumDiscount) / 100, 0)); // factortotaldiscount
        }
        factorTotalDiscount = toFloat_New(factorTotalDiscount, 0);
        $('#TotalDiscount').val((sumDiscount + factorTotalDiscount).toFixed(_Context.decimalPoints));
        updateFormTotal();
        // updateSumProfit();
    }
    $('#TotalInsuranceContribution, #TotalInsuranceContributionIcon').click(function () {
        $('.i_contribution').addClass('hidden');
        $('.insurance').removeClass('hidden');
        $('.exchange').removeClass('hidden');
    });
    $('#Insurance, #Exchange').click(function () {
        $('.i_contribution').removeClass('hidden');
        $('.insurance').addClass('hidden');
        $('.exchange').addClass('hidden');
    });
    $('#SecondInsuranceTypeName').blur(function () {
        $('#CalcSecondInsuranceDiv').removeClass('hidden');

        //if (toInt($('#SecondInsuranceTypeID').val(), 0) <= 0) {
        //    $('#SecondTechnicalRightObligation').val(0);
        //}
        //updateFormTotal();
        //Growl.Notice(Lang.Success);
    });
    $('#InsuranceTypeName').blur(function () {
        if (toInt($('#InsuranceTypeID').val(), 0) > 0) {
            if (hasTechnicalRight)
                $('#PreScriptionTechnicalRight').val(toMonetary(toInt(technicalRight, 0)));
        }
        else {
            if (hasOtcTechnicalRight)// HasOtcTechnicalRight
                $('#PreScriptionTechnicalRight').val(toMonetary(toInt(otcTechnicalRight, 0)));
           // $('#TechnicalRightObligation').val(0);
        }
        updateFormTotal();
        //Growl.Notice(Lang.Success);
    });
    function updateFormTotal() {
        var total = toFloat_New($('#TotalPrice').val(), 0) + toFloat_New($('#PreScriptionTechnicalRight').val(), 0) - (toFloat_New($('#TotalDiscount').val(), 0)) - (toFloat_New($('#TotalInsuranceContribution').val(), 0));
        $('#Total').attr('Title', numberWithCommas(total.toFixed(_Context.decimalPoints)));
        //var secondInsuranceTypeId = toInt($('#SecondInsuranceTypeID').val(), 0);
        //$('#SecondInsuranceContribution').val(0);
        //if (secondInsuranceTypeId > 0) {
        var secondInsuranceContribution = toFloat($('#SecondInsuranceContribution').val(), 0);
        total = total - secondInsuranceContribution
        $('#Total').val(total.toFixed(_Context.decimalPoints));
        autoSumOnComplexPayMethod();
        commaInputsSet();
    }
    //function updateSumProfit() {
    //    var table = $("#tableItems");
    //    var profit = 0;
    //    var discount = toFloat($('#TotalDiscount').val(), 0);
    //    // var pursant = toFloat($('#Pursant').val(), 0);
    //    $('tr .storeserviceid', table).each(function () {
    //        var id = $(this).attr('id');
    //        id = id.substring(4);
    //        var num = toFloat($('#a_' + id).val(), 0) * toFloat($('#ucc_' + id).val(), 1);
    //        profit += ((num * toFloat($('#p_' + id).val(), 0)) - (num * toFloat($('#bp_' + id).val(), 0)));
    //    });
    //    profit = profit - discount;//+ pursant);
    //    $('#SumProfit').val(profit);
    //    commaInputsSet();
    //}
    function updatePrice(was) {
        var id = $(was).attr('id');
        var price = 0;
        var amount = 0;
        var insuranceContribution = 0;
        var unitCarrency = 1;
        var totalPrice = 0;
        if (id) {
            id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
            price = toFloat_New($('#p_' + id).val(), 0);
            amount = toFloat($('#a_' + id).val(), 0);
            insuranceContribution = toFloat($('#ic_' + id).val(), 0);
            unitCarrency = toFloat($('#ucc_' + id).val(), 1);
            totalPrice = price * amount * unitCarrency;
            $('#t_' + id).val(totalPrice.toFixed(_Context.decimalPoints));  // total
            //if (insuranceContribution > 0)
            $('#pc_' + id).val((totalPrice - insuranceContribution).toFixed(_Context.decimalPoints)) //patientcontribution
            if ((totalPrice - insuranceContribution) < 0)
                $('#pc_' + id).addClass('unbalance');
            else
                $('#pc_' + id).removeClass('unbalance');
        } else {
            $('.total').each(function () {
                id = -1;
                price = 0;
                amount = 0;
                unitCarrency = 1;
                insuranceContribution = 0;
                totalPrice = 0;

                id = $(this).attr('id');
                id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
                if (id >= 0) {
                    price = toFloat_New($('#p_' + id).val(), 0);
                    amount = toFloat($('#a_' + id).val(), 0);
                    insuranceContribution = toFloat($('#ic_' + id).val(), 0);
                    unitCarrency = toFloat($('#ucc_' + id).val(), 1);
                    totalPrice = price * amount * unitCarrency;
                    $('#t_' + id).val(totalPrice.toFixed(_Context.decimalPoints)); // total                    
                    // if (insuranceContribution > 0)
                    $('#pc_' + id).val((totalPrice - insuranceContribution).toFixed(_Context.decimalPoints))  // patientcontribution
                    if ((totalPrice - insuranceContribution) < 0)
                        $('#pc_' + id).addClass('unbalance');
                    else
                        $('#pc_' + id).removeClass('unbalance');
                }

            });

        }
        updateTotal();
    }
    function checkAvail(was) {
        var id = $(was).attr('id');
        var noAvail = false;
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
                            //$('#sid_' + id).val('');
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
                        //return 1;
                        noAvail = true;
                    }
                    if (!noAvail && insertStoreDraftWithNegitiveServiceRemain == 1)
                        $('#a_' + id).attr('style', 'background-color:white');
                    // check relatedservice
                    var hasRelatedService = toInt($('#hrs_' + id).val(), 0);
                    if (hasRelatedService == 1) {
                        if (doConfirmForReltaedService == 1)
                            doConfirm(function () {
                                addRelatedService($('#sid_' + id).val(), amount, $('#hrs_' + id));
                            }, Lang.RelatedServiceBeImported, function () {
                                $('#hrs_' + id).val(0);
                                addClick();
                            });
                        else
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
            url: "get.aspx?op=GetXml&qd=getrelateditem&StoreServiceID=" + storeServiceId + '&Amount=' + amount,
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
                            var currentamount = toFloat($('#a_' + existStoreServiceRowId).val(), 0)
                            $('#a_' + existStoreServiceRowId).val(currentamount + toFloat(getNodeVal(node, "DeliveredAmount"), 0))
                            $('#a_' + existStoreServiceRowId).blur();
                        } else {
                            var row = addRow(node);
                            $('#tableItems').append(row);
                            addLastRowEvent('#tableItems');
                        }
                    }
                });
            },
            error: ajaxError
        });
        hasRelatedElm.val(0);
        addClick();
    }

    function checkgraterbuyprice(was) {
        var id = $(was).attr('id');
        if (id && id != undefined && id != null) {
            id = id.substring(id.indexOf('_', 0) + 1); // d_1  -->  1
            var salePrice = toFloat($('#p_' + id).val(), 0);
            var hiddenSalePrice = toFloat($('#hsp_' + id).val(), 0);

            if (toFloat($('#bp_' + id).val(), 0) > salePrice) {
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

                if (salePrice < hiddenSalePrice) {
                    $('#p_' + id).val(numberWithCommas($('#hsp_' + id).val()));
                    Growl.Error(Lang.SalePriceCanNotBeLessThanEntredPrice, 3000);
                    updatePrice(was);
                }

                //$('#p_' + id).attr('style', 'background-color:white');
                return 1;
            }
            if (salePrice < hiddenSalePrice) {
                $('#p_' + id).val(numberWithCommas($('#hsp_' + id).val()));
                Growl.Error(Lang.SalePriceCanNotBeLessThanEntredPrice, 3000);
                updatePrice(was);
            }
            $('#p_' + id).attr('style', 'background-color:white');
        }
        return 1;
    };

    function autoPostPack1(event, data, formatted) {
        $(event.target).next().val(data[0]);
    }

    function storeSelectPosback() {
        setServiceAutoComplete();

        if ($(".remove")[0]) {
            Growl.Error(Lang.StoreChangeMsg, 30000)
        }
        //$('.remove').each(function () {
        //    var elm = $(this);
        //    removeRow(elm);
        //});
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
        } else {
            if (!hasValuePositive($("#StoreID").val())) {
                $("#StoreID").val(0);
                $("#StoreName").val(Lang.Null);
            }
            //else {
            // if (toInt($('#WorkflowStatus').attr('v'), 0) == 1) {
            //$("#StoreName").unautocomplete();
            //$("#StoreName").attr('readonly', true);
            // }
            // }
        }
        if (!hasGeneralAccess("selectstore", generalSettings)) {
            $('#StoreName').attr('readonly', 'readonly');
        }
    }
    function addRow(node) {

        var serviceNameClass = ''
        var serviceName = getNodeVal(node, "StoreServiceName", '');
        var serviceNamePlaceholder = getNodeVal(node, "ServiceNamePlaceholder", '');
        if ($.cookie("ServiceNameDirectionBaseOnLanguage") == 1) {
        if ((serviceName != '' && !isRTL(serviceName)) || (serviceNamePlaceholder != '' && !isRTL(serviceNamePlaceholder)))
                serviceNameClass = 'ltrdir';
        }
        var colorClass = '';
        if (getNodeVal(node, "IsDangerousDrug", 0) == "True") {
            colorClass = 'isdangerousdrugrow';
            $('#IsDangerousDrugColorHelper').removeClass('hidden');
        }
        if (getNodeVal(node, "NeedToTTACRegister", 0) == "True") {
            colorClass = 'needtottacregisterrow';
            $('#NeedToTtacRegisterColorHelper').removeClass('hidden');
        }
        if (getNodeVal(node, "CoverPrice", 0) == "True") {
            colorClass = 'coverpricerow';
            $('#CoverPriceColorHelper').removeClass('hidden');
        }
        if (toFloat(getNodeVal(node, "CalcReturnedNum", 0), 0) > 0) {
            colorClass = 'returnedrow';
            $('#ReturnedColorHelper').removeClass('hidden');
        }

        var requiresBarcodeInquiry = toBool(getNodeVal(node, "RequiresBarcodeInquiry", 0), false);
        var row = '<tr class="' + colorClass + '">';

        row += '<td class="align-center row-number" data-th="' + Lang.Row + '"><a id="l_' + cnt + '" class="link" href="#" title="' + Lang.Records + '">' + (cnt + 1) + '</a>'
            + ' &nbsp;&nbsp;<input type="checkbox" class="sendtowebservice hidden" name="SendToWebservice' + cnt + '" title="' + Lang.SendToWebservice + '" id="stw_' + cnt + '" v="' + getNodeVal(node, "SendToWebservice", 0) + '" /></td > '; // Row

        row += '<td class="acc" data-th="' + Lang.GenericCode + '">' // TotalPrice
            + '<input type="text" id="ge_' + cnt + '" name="GenericCode" title="' + getNodeVal(node, "SubPreScriptionDetail", '') + '" value="' + getNodeVal(node, "GenericCode", '') + '" class="genericcode form-control input-sm align-center" readonly="readonly" />'
            + '<input type="hidden" id="pge_' + cnt + '" name="PrescribedGenericCode" value="' + getNodeVal(node, "PrescribedGenericCode", "") + '" class="prescribedgenericcode" />'
            + '</td>';

        row += '<td data-th="' + Lang.CommodityName + '">' // CommodityName
        var vlaidate = "";
        if (node != null && getNodeVal(node, "ServiceNamePlaceholder", '') != '' && toInt(getNodeVal(node, "StoreServiceID", 0), 0) <= 0) {
            vlaidate = "validate[required]";
        }
        if (requiresBarcodeInquiry && accessToTaminprescriptionrecord) {
            row += '<div class="input-group input-group-sm">';
        }
        row += '<div class="input-group input-group-sm">';
        var changeStoreServiceDefMsg = "";
        if (editStoreServiceDef) {
            changeStoreServiceDefMsg = "   (" + Lang.ChangeStoreLayoutMsg + ")";
        }
        row += '<input type="hidden" class="storedraftitemid" id=sdi_' + cnt + ' name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
        row += '<input type="text"  id="se_' + cnt + '" title="' + getNodeVal(node, "StoreLayoutName", '') + changeStoreServiceDefMsg + '" value="' + serviceName + '" placeholder="' + serviceNamePlaceholder + '"  class="storeservicename ' + vlaidate + ' ' + serviceNameClass + ' full-width form-control input-sm min-width-200 minif' + cnt + '" />'
        row += '<input type="hidden" id="sid_' + cnt + '"  name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceid" />'
        row += '<input type="hidden" id="svid_' + cnt + '"  name="ServiceID" value="' + getNodeVal(node, "ServiceID") + '" class="serviceid" />'
        row += '<input type="hidden" id="sbid_' + cnt + '"  name="ServiceBatchID" value="' + getNodeVal(node, "ServiceBatchID") + '" class="servicebatchid" />'
        row += '<input type="hidden" id="varid_' + cnt + '" name="ServiceVariateID" value="' + getNodeVal(node, "ServiceVariateID", 0) + '" class="ServiceVariateID" />'
        row += '<input type="hidden" id="hrs_' + cnt + '" name="HasRelatedService" class="hasrelatedservice" />'
        row += '<input type="hidden" id="avial_' + cnt + '" name="Avail" value="' + getNodeVal(node, "Available", 0) + '" class="Avail" />'
        row += '<input type="hidden" id="prevamount_' + cnt + '" name="PreviousAmount" value="' + getNodeVal(node, "PreviousAmount", 0) + '" class="previousamount" />'
        row += '<input type="hidden" id="iss_' + cnt + '" name="IsSupplement" value="' + getNodeVal(node, "IsSupplement", 0) + '" class="issupplement" />'
        row += '<input type="hidden" id="pr_am_' + cnt + '" name="PrescriptionAmount" value="' + getNodeVal(node, "PrescriptionAmount", 0) + '" class="prescriptionamount" />'

        row += '<span class="input-group-btn">'
        row += '<input type="button" id="neuS_' + cnt + '" value="..."' + ' class="neuS btn btn-dark-grey input-sm" />'
        row += '</span>'
        row += '</div>'
        if (requiresBarcodeInquiry && accessToTaminprescriptionrecord) {
            row += '<span class="input-group-btn">'
            row += '<input type="button" id="o_' + cnt + '" value="' + Lang.Originality + '" class="originality btn btn-dark-grey" />'
            row += '</span>'
            row += '</div>'
        }
        row += '</td > ';

        if (accessToTaminprescriptionrecord && _options.viewController != 41) {
            row += '<td data-th="' + Lang.Comments + '">'
                + '<textarea type="text" id="co_' + cnt + '" name="Comment"'
                + 'class="form-control input-sm" rows="1" title="' + getNodeVal(node, "Comment") + '" readonly="readonly" >' + getNodeVal(node, "Comment") + '</textarea>'
                + '</td>';

            //row += '<td data-th="' + Lang.Comments + '">'
            //    + '<input type="text" id="co_' + cnt + '" name="Comment"'
            //    + 'class="form-control input-sm" rows="1" value ="' + getNodeVal(node, "Comment") + '"  readonly="readonly" title="' + getNodeVal(node, "Comment") + '" />'
            //    + '</td>';
        }
        else if (_options.viewController == interfaceEnum.DrugStoreKu) //ku_drugstore
        {
            row += '<td data-th="' + Lang.Comments + '">'
                + '<textarea type="text" id="co_' + cnt + '" name="Comment"'
                + 'class="form-control input-sm" rows="1" title="' + getNodeVal(node, "Comment") + '" >' + getNodeVal(node, "Comment") + '</textarea>'
                + '</td>';

        }

        row += '<td class="align-center hidden" data-th="' + Lang.Units + '">' // Units
            // + '<input type="text" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname form-control input-sm" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.NumOrValue + '" class="align-center position-relative">'// NumOrValue
            // + '<div class="input-group input-group-sm">'
            + '<input type="text" id="a_' + cnt + '" autocomplete="off" name="DeliveredAmount" value="' + getNodeVal(node, "DeliveredAmount", "0")
            + '" class="amount  validate[custom[number],minif[0.0001]] form-control input-sm align-center" />';
        if (toFloat(getNodeVal(node, "PrescriptionAmount", "-1")) >= 0) {
            row += `<span id=pr_am_text_${cnt} class="floatingErrorBlack">${Lang.Prescribed}: ${getNodeVal(node, "PrescriptionAmount", "0")}</span>`;
        }
        //+ '<span class="input-group-addon no-left-border no-right-border">X</span>'
        row += '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="'
            + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="hidden form-control width-100-percent min-width-60 align-center" />'
            + '<input type="hidden" id="isv_' + cnt + '" name="IsVirtual" value="' + getNodeVal(node, "IsVirtual", 0) + '" class="isvirtual" />'
            //+ '</div>'
            + '</td>';

        row += '<td class="acc" data-th="' + Lang.Price + '">' // Price
            + '<input type="text" id="p_' + cnt + '" name="Price" value="' + getNodeVal(node, "Price", 0) + '" class="price monetary validate[custom[integer]] form-control align-center input-sm" />'
            + '<input type="hidden" id="ar_' + cnt + '" name="Items" value="" class="narrow items" />'
            + '<input type="hidden" name="BasePrice" id="bp_' + cnt + '" value="' + getNodeVal(node, "BasePrice") + '" class="baseprice monetary comma" />'
            + '<input type="hidden" name="Profit" id="prf_' + cnt + '" value="' + getNodeVal(node, "Profit") + '" class="monetary comma" />'
            + '<input type="hidden" name="HiddenSalePrice" id="hsp_' + cnt + '" value="' + getNodeVal(node, "Price") + '" />'
            + '</td>';


        row += '<td class="acc" data-th="' + Lang.TotalPrice + '">' // TotalPrice
            + '<input type="text" id="t_' + cnt + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "DeliveredAmount", 0)).toFixed(_Context.decimalPoints) * getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
            + '</td>';
        if (_options.viewController != interfaceEnum.DrugStoreKu) //ku_drugstore
        {
            row += '<td class="acc" data-th="' + Lang.PatientContribution + '">' // PatientContribution
                + '<input type="text" id="pc_' + cnt + '" name="PatientContribution"  value="' + getNodeVal(node, "PatientContribution", 0) + '" class="patientcontribution monetary validate[custom[integer]] form-control input-sm align-center" />'
                + '</td>';

            row += '<td class="align-center width-120 insuranceedit hidden">'
                + '<div class="row">'
                + '<div class="col-xs-12 col-sm-12 col-md-12 col-lg-12 form-group-container">'
                + '<div class="form-group">'
                + '<div class="col-sm-5" style="padding-right:2px !important; padding-left:2px !important">'
                + '<input type="text" id="ipr_' + cnt + '" name="InsurancePrice" value="' + getNodeVal(node, "InsurancePrice", "") + '" class="insuranceprice price monetary validate[custom[integer]] form-control align-center input-sm" />'
                + '</div>'
                + '<div class="col-sm-3" style="padding-right:2px !important; padding-left:2px !important">'
                + '<input type="text" id="mc_' + cnt + '" name="MaxCount" value="' + getNodeVal(node, "MaxCount", "") + '"' + (noAccessToInsuranceContribution ? ' readonly="readonly" ' : '') + ' class="maxcount form-control input-sm align-center" />'
                + '</div>'
                + '<div class="col-sm-2" style="padding-right:2px !important; padding-left:2px !important">'
                + '<input type="text" id="ip_' + cnt + '" name="InsurancePercent" value="' + getNodeVal(node, "InsurancePercent", "") + '"' + (noAccessToInsuranceContribution ? ' readonly="readonly" ' : '') + ' class="insurancepercent form-control input-sm align-center" />'
                + '</div>'
                + '<div class="col-sm-2" style="padding-right:2px !important; padding-left:2px !important">'
                + '<input type="text" id="sip_' + cnt + '" name="SecondInsurancePercent" value="' + getNodeVal(node, "SecondInsurancePercent", "") + '"' + (noAccessToInsuranceContribution ? ' readonly="readonly" ' : '') + ' class="secondinsurancepercent form-control input-sm align-center" />'
                + '</div>'
                + '</div ></div ></div > '
                + '</td> '

            row += '<td class="acc" data-th="' + Lang.InsuranceContribution + '">' // InsuranceContribution
                + '<input type="text" id="ic_' + cnt + '" name="InsuranceContribution" title="' + Lang.PrefExchangePricePart + ' : ' + numberWithCommas(toFloat(getNodeVal(node, "PrefExchangePrice", 0), 0)) + '" value="' + getNodeVal(node, "InsuranceContribution", 0) + '"' + (noAccessToInsuranceContribution ? ' readonly="readonly" ' : '') +  ' class="insurancecontribution monetary validate[custom[integer]] form-control input-sm align-center" />'
                + '<input type="hidden" name="PureInsuranceContribution" id="pi_' + cnt + '" value="' + getNodeVal(node, "PureInsuranceContribution", 0) + '" class="pureinsurancecontribution" />'
                + '<input type="hidden" name="PrefExchangePrice" id="pe_' + cnt + '" value="' + getNodeVal(node, "PrefExchangePrice", 0) + '" class="prefexchangeprice" />'
                + '</td>';
        }

        row += '<td class="acc" data-th="' + Lang.Discount + '">' // Discount
            + '<input type="text" id="d_' + cnt + '" name="Discount" value="' + getNodeVal(node, "Discount", DiscountPercent) + '"' + (noAccessToDiscount ? ' readonly="readonly" ' : '') + ' class="discount percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        if (preScriptionWebServiceType == 2 && preScriptionTrackingCode != '' && preScriptionTrackingCode.indexOf('_') > 0) {
            var value = Lang.PrescriptionItemCheck;
            var classname = 'btn-warning';
            if (toInt(getNodeVal(node, "PrescribedGenericCode", '0'), 0) > 0 && preScriptionSubmittingCode == '') {
                var disabledval = "";
                if (getNodeVal(node, "CheckCode", "") != "") {

                    value = Lang.Review;
                    classname = 'btn-success';
                }
            }
            else {
                disabledval = 'disabled="disabled"';
            }

            row += '<td class="align-center action-info">'
                + '<input type="button" class="btn ' + classname + ' btn-xs btn-block subscriptioncheck" genCode="' + getNodeVal(node, "PrescribedGenericCode", '0')
                + '"' + disabledval + ' id="ssc_' + cnt + '" value="' + value + '" checkcodeorder="' + getNodeVal(node, "CheckCodeOrder", '0') + '" maxcheckcodeorder="' + getNodeVal(node, "MaxCheckCodeOrder", '0') + '"/>'
                //+ '<a class="btn btn-info btn-xs btn-block subscriptioncheck" id="ssc_' + cnt + '">'
                //+ '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.PrescriptionItemCheck + ' </span>'
                //+ '<span class="glyphicon glyphicon-info" aria-hidden="false"></span>'
                + '</a>'
                + '</td>';
        }

        if (workflowStatus == 1) {
            row += '<td class="align-center width-100 returnedcolumn">'
                + '<div class="row">'
                + '<div class="col-xs-12 col-sm-12 col-md-12 col-lg-12 form-group-container">'
                + '<div class="form-group">'
                + '<div class="col-sm-8" style="padding-right:5px !important; padding-left:5px !important">'
                + '<input type="text" id="rn_' + cnt + '" name="ReturnedNum" placeholder="' + getNodeVal(node, "CalcReturnedNum", 0) + '" title="' + getNodeVal(node, "CalcReturnedNum", 0) + '" class="returnednum form-control input-sm align-center" />'
                + '</div>'
                + '<div class="col-sm-4" style="padding-right:5px !important; padding-left:5px !important">'
                + '<input type="hidden" id="re_' + cnt + '" name="Returned" value="" />'
                + '<input type="checkbox" id="rec_' + cnt + '" class="returned" title="' + Lang.Returned + '" v="" />'
                + '</div></div></div></div>'
                + '</td> '
        }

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
            if (accessToPaymethod)
                $('.sendToCardDiv').show();
            autoComplete('Trees', 'accesstreesbanksauto', '#OweTopicTitle', '#OweTreePath', function (event, data, formatted) {
                // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                if (hasChild || canHaveSubTree) {
                    if (hasChild)
                        alert(Lang.HasChild);
                    else
                        alert(Lang.HasSubTreeBut);
                }
            }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=accesstreesbanksauto' + appendTime());
            autoComplete('Trees', 'treestypedauto', '#CashTopicTitle', '#CashTreePath', function (event, data, formatted) {
                // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                if (hasChild || canHaveSubTree) {
                    if (hasChild)
                        alert(Lang.HasChild);
                    else
                        alert(Lang.HasSubTreeBut);
                }
            }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=1' + appendTime());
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
        }
        if (method == SalesInvoicePayMethodEnum.Cash) {
            $('.topics').show();
            $("label[for = OweTopicTitle]").text(Lang.Fund);
            $('.duetopic').hide();
            autoComplete('Trees', 'treestypedauto', '#OweTopicTitle', '#OweTreePath', function (event, data, formatted) {
                // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                if (hasChild || canHaveSubTree) {
                    if (hasChild)
                        alert(Lang.HasChild);
                    else
                        alert(Lang.HasSubTreeBut);
                }
            }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=1' + appendTime());
        }
        // auto selected for shop mode
        if (accessToPaymethod)
            setDefaultByTitleTree('TreePath', 'settingtreesauto', '#DueTopicCode', '#DueTopicTitle', '#DueTreePath', 'SaleTreePath');

        if (foreChangeDefault || mID == -1 || mTreePathWasEmpty) {
            // var method = $('#PayMethod').val();
            if (method == SalesInvoicePayMethodEnum.Cash) {
                // if (fromTempBtn) {
                $('#OweTopicCode,#OweTopicTitle').val('');
                $('#OweTopicTitle').unautocomplete();
                $('#OweTopicCode').unautocomplete();

                if (accessToPaymethod)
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
                }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=1' + appendTime());
                if (!$('#OweTreePath').val()) {
                    if (accessToPaymethod)
                        setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'FundTreePath');
                }
                // }
            }
            else if (method == SalesInvoicePayMethodEnum.Check) {
                $('#CheckName').removeClass('validate[required]');
                $('#CheckName').addClass('validate[required]');
                if (accessToPaymethod)
                    setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'CheckTreePath');
            }
            else if (method == SalesInvoicePayMethodEnum.Other) {
                if (accessToPaymethod)
                    setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'OweTreePath');
            }
            else if (method == SalesInvoicePayMethodEnum.Bank || method == SalesInvoicePayMethodEnum.Complex) {
                $('#OweTopicCode,#OweTopicTitle').val('');
                //if (fromTempBtn) {
                $('#OweTopicTitle').unautocomplete();
                $('#OweTopicCode').unautocomplete();
                if (accessToPaymethod) {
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
                }

                autoComplete('Trees', 'accesstreesbanksauto', '#OweTopicTitle', '#OweTreePath', function (event, data, formatted) {
                    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
                    var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                    if (hasChild || canHaveSubTree) {
                        if (hasChild)
                            alert(Lang.HasChild);
                        else
                            alert(Lang.HasSubTreeBut);
                    }
                }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=accesstreesbanksauto' + appendTime());

                $('#CashTopicCode,#CashTopicTitle').val('');
                $('#CashTopicTitle').unautocomplete();
                $('#CashTopicCode').unautocomplete();
                if (accessToPaymethod)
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
                }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=treestypedauto&Type=1' + appendTime());

                if (!$('#OweTreePath').val()) {
                    if (accessToPaymethod)
                        setDefaultByTitleTree('TreePath', 'defaulttreesbanksauto', '#OweTopicCode', '#OweTopicTitle', '#OweTreePath', 'OweTreePath');
                }
                //  }
            }
        }

        //if ((foreChangeDefault || mID == -1) && method == SalesInvoicePayMethodEnum.Complex) {
        //    setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CashTopicCode', '#CashTopicTitle', '#CashTreePath', 'FundTreePath');
        //    setDefaultByTitleTree('TreePath', 'settingtreesauto', '#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', 'CheckTreePath');
        //    setDefaultByTitleTree('TreePath', 'settingtreesauto', '#OwedTopicCode', '#OwedTopicTitle', '#OwedTreePath', 'OweTreePath');
        //}
    }
    function autoSumOnComplexPayMethod(target) {
        if (toInt($('#PayMethod').val(), -1) == 3) {
            var fPrice = toFloat($('#Total').val(), 0);
            var cPrice = toFloat($('#CashPrice').val(), 0);
            var oPrice = toFloat($('#OwedPrice').val(), 0);
            var chPrice = toFloat($('#CheckPrice').val(), 0);
            var bPrice = fPrice - (cPrice + oPrice + chPrice);
            if (bPrice >= 0) {
                $('#BankPrice').val(numberWithCommas(bPrice));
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
        if ((mID <= 0 || (mID > 0 && editOtherUserFactor)) && (workflowStatus == 0 || (workflowStatus == 1 && changePriceAccess && changeamountAccess))) {
            var table = $("#tableItems");
            var buyerID = toInt($("#BuyerID").val(), -1);
            var StoreID = toInt($("#StoreID").val(), -1);
            var _autourl = 'get.aspx?op=Auto&table=StoreServices&qd=storeservicesbarcodeautodrugstore' + '&BuyerID=' + buyerID + '&EDate=-1&StoreID=' + StoreID + appendTime();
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
                                //$('#a_' + _cnt).blur();
                                $('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
                                $('#a_' + _cnt).blur();
                                updatePrice($('#a_' + _cnt));
                                setTimeout(function () {
                                    $(me).focus();
                                }, 1);
                            }
                        }
                    }
                });
                if (!already) {
                    setServiceData(me, row, true);
                    me.val(row[1]);
                    var Id = me.attr('id');
                    var realId = Id.substring(Id.indexOf('_') + 1);
                    setTimeout(function () {
                        $('#a_' + realId).focus();
                        $('#a_' + realId).select();
                    }, 3)
                    //$('.add').first().click();
                }
            }
            return true;
        }
        else {
            return false
        }
    }
    function checkServiceVariateBarCode(me, meID, meSID, barcode) {
        var table = $("#tableItems");
        var buyerID = toInt($("#BuyerID").val(), -1);
        var StoreID = toInt($("#StoreID").val(), -1);
        var _autourl = 'get.aspx?op=Auto&table=StoreServices&qd=storeservicesvariatebarcodeautodrugstore' + '&BuyerID=' + buyerID + '&EDate=-1&StoreID=' + StoreID + appendTime();
        var row = getServerValues(_autourl + "&q=" + barcode);
        if (!row) {
            // $.ionSound.play("bell_ring");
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
                        //$('#a_' + _cnt).blur();
                        $('#a_' + _cnt).val(toInt($('#a_' + _cnt).val(), 0) + 1);
                        $('#a_' + _cnt).blur();
                        updatePrice($('#a_' + _cnt));
                        setTimeout(function () {
                            $(me).focus();
                        }, 1);
                    }
                }
            });
            if (!already) {
                setServiceData(me, row, true);
                me.val(row[1]);  // + ' - ' + row[18] row[18] = ServiceVariate.VarTitle 
                var Id = me.attr('id');
                var realId = Id.substring(Id.indexOf('_') + 1);
                setTimeout(function () {
                    $('#a_' + realId).focus();
                    $('#a_' + realId).select();
                }, 3)

                //$('.add').first().click();
            }
        }
        return true;
    }

    function addClick() {
        var storeID = toInt($("#StoreID").val(), -1);
        //if (!hasValuePositive(storeID)) {
        //    alert(Lang.ChooseStore);
        //    return;
        //}
        var table = $("#tableItems");
        var lastRow = $('tr:last', table);
        if ($("#tableItems .amount").length > 0 && toInt($('.storedraftitemid', lastRow).val(), -1) === -1) {
            if (checkAvail($('.amount', lastRow)) < 0 || checkgraterbuyprice($('.amount', lastRow)) < 0) {
                return false;
            };
        }
        $('tr:last', table).after(addRow(null));
        // Growl.Notice(Lang.RowAddedSuccessfully);
        addLastRowEvent(table);
        if (editStoreServiceDef) {
            linkClick();
        }
    }

    function addLastRowEvent(table) {

        lastRow = $('tr:last', table);
        disableKeydownOnLastInputByName('DeliveredAmount');
        returnedClick();
        $('.remove', lastRow).click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRow(element);
            }, Lang.ConfirmDelete);
        });


        $('.originality', lastRow).click(function () {
            var element = $(this);
            originalityClick(element);
        });

        setServiceAutoComplete();

        $(`.comment, .unitname, .saletype,  .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .patientcontribution, .insuranceprice, .maxcount, .insurancepercent, .secondinsurancepercent, .insurancecontribution
        , .pureinsurancecontribution, .prefexchangeprice, .returnednum
        , .amount, .price, .total, .discount, .tax, .svat`, lastRow).blur(function () {
            checkExistsItem(this, 'id', '#sid_');
        });

        $('.neuS').click(function () {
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
        if (!accessToChangeSalePrice) {
            $('.price', lastRow).attr('readonly', true);
        }
        $('.price, .amount, .discount, .unitname, .patientcontribution, .insurancecontribution', lastRow).blur(function () { updatePrice(this); });
        $('.insurancepercent', lastRow).blur(function () { calcOfflineInsurance(this); checkInsuranceObligation(true); });
        $('.secondinsurancepercent', lastRow).blur(function () { calcSecondInsurance(); checkSecondInsuranceObligation(true); });
        $('.amount', lastRow).blur(function () { checkAvail(this); });
        commaInputs();
        monetaryKeys();
        //  alert($("#tableItems tr:last .storeservicename").attr('id'));
        setTimeout(function () {
            $("#tableItems tr:last .storeservicename").focus();
        }, 10);

        $("#tableItems tr:last input[type='text']").change(function () {
            hasChangeed = true;
        });
    }

    function bindBarcodeBlur(elm) {
        var barcode = $(elm).val();
        if (barcode == '' || barcode == null || barcode == undefined)
            return
        // se_id, sid_id
        var me = $(elm);
        var meID = me.attr('id'); // se_1
        var meSID = '#sid_' + meID.substring(meID.indexOf('_') + 1);

        var stsID = $(meSID).val(); // StoreServiceID
        if (barcode.length > 10 && $.isNumeric(barcode.substring(0, 9))) { // && stsID == ''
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
        updatePrice(elm);
    }

    function bindServicenameClick(elm)
    {
        if ($(elm).val() == "") {
            var id = $(elm).attr('id');
            var placeholder = $(elm).attr('placeholder');
            var end = 0;
            if (placeholder != '') {
                end = placeholder.length;
                if (placeholder.indexOf("_") > 0) {
                    end = placeholder.indexOf("_");
                    placeholder = placeholder.substring(0, end);
                }
            }
            id = id.substring(id.indexOf('_') + 1);
            if ($('#pge_' + id).val() != "") {
                if (placeholder != '') {
                    textCopy(placeholder);
                    Growl.Notice(Lang.Copy + ' ' + Lang.Name + ' ' + Lang.Drug + ' ' + Lang.Success, 2000);
                }
                $(elm).val($('#pge_' + id).val());
            }
            else {
                $(elm).val(placeholder);
            }
            $(elm).focus();
        }
    }

    function returnedClick() {
        $('.returnednum').blur(function () {
            var id = $(this).attr('id'); // rn_1
            id = id.substring(3); // rn_1  -->  1
            var amount = toFloat($('#a_' + id).val(), 0);
            var returnedAmount = toFloat($('#rn_' + id).attr("placeholder"), 0);
            var serviceName = $('#se_' + id).val();
            if (toFloat($(this).val(), 0) > (amount - returnedAmount)) {
                //Growl.Error(Lang.DrugStoreReturnNumMsg, 3000)
                alert(serviceName + ' ---> ' + Lang.DrugStoreReturnNumMsg);
                $(this).val(amount - returnedAmount);
                $(this).focus();
            }
        });
        setChecked('.returned');
        $('.returned').each(function () {
            if ($(this).attr('checked') == 'checked') {
                $(this).closest("tr").addClass('returnedrow');
            }
        });

        $('.returned').click(function () {
            var id = $(this).attr('id'); // rec_1
            id = id.substring(4); // rec_1  -->  1
            if ($(this).attr('checked') == 'checked') {
                $(this).closest("tr").addClass('returnedrow');
                var returnedAmount = $('#rn_' + id).attr("placeholder");
                var amount = $('#a_' + id).val();
                $('#rn_' + id).val(amount - returnedAmount);
                $('#re_' + id).val(1);
            } else {
                $(this).closest("tr").removeClass('returnedrow');
                $('#rn_' + id).val('');
                $('#re_' + id).val(0);
            }
        });
    }

    function removeRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1

        //if ($('#ssc_' + id).length > 0) {
        //    var preScriptionSubmittingCode = $('#PreScriptionSubmittingCode').val();
        //    if (preScriptionSubmittingCode == '') {
        //        var elm = $('#ssc_' + id);
        //        var checkCodeOrder = toInt(elm.attr('checkcodeorder'), 0);
        //        var maxCheckCodeOrder = toInt(elm.attr('maxcheckcodeorder'), 0);
        //        if (checkCodeOrder > 0 && checkCodeOrder < maxCheckCodeOrder) {
        //            subScriptionCheckClick(elm, checkCodeOrder);
        //            return;
        //        }
        //    }
        //}

        $('#se_' + id).val(""); // StoreServiceName
        $('#sid_' + id).val(-1); // StoreServiceID
        $('#p_' + id).val("");
        $('#bp_' + id).val(0); // basePrice
        $('#a_' + id).val("");//DeliverAmount
        $('#prf_' + id).val(0); // Profit
        // $('#smc_' + id).val(0); //salesmancomission
        $('#d_' + id).val(0);  // discount
        // $('#tax_' + id).val(0);  //tax
        //  $('#sv_' + id).val(0);  //single vat
        $('#t_' + id).val(0); // totalPrice
        $('#bpt_' + id).val(0);// tbp 
        $('#ic_' + id).val(0);// insurancecontribution
        $('#pc_' + id).val(0) // PatientContribution
        updateTotal();
        $who.parent().parent().hide();
        $who.parent().parent().find(':input').removeClass();
        Growl.Notice(Lang.DeletedSuccessfully);
    }

    function originalityClick($who) {
        var id = $who.attr('id'); // o_1
        id = id.substring(2); // o_1  -->  1
        var storedraftItemId = $('#sdi_' + id).val(); // storedraftItemId
        var serviceName = $('#se_' + id).val(); // StoreServiceName
        var genericCode = $('#pge_' + id).val(); // GenericCode
        var maxCount = $('#mc_' + id).val(); // maxCount
        var storedraftId = mID; // storedraftId
        var preScriptionTrackingCode = $('#PreScriptionTrackingCode').val(); // PreScriptionTrackingCode
        var preScriptionWebServiceType = toInt($('#PreScriptionWebServiceType').val()); //PreScriptionWebServiceType

        var _url = 'get.aspx?op=GetHtml&table=StoreDraftItemOriginality&view=checkoriginality&StoreDraftItemID=' + storedraftItemId + '&ServiceName=' + serviceName
            + '&GenericCode=' + genericCode + '&PreScriptionTrackingCode1=' + preScriptionTrackingCode + '&PreScriptionWebServiceType1=' + preScriptionWebServiceType
            + '&StoreDraftID=' + storedraftId + '&MaxCount=' + maxCount + appendTime();
        showPopup(_url, null, getCloseButtons());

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

    $('#NewDoctor').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                generalOKScalar(v, m, f, 'doctorupdate', 'doctorinsert', 'Doctor', '#subDetailForm');
                if (!_Context.success)
                    return false;
                $('#DoctorName').val(f.Name + ' _ ' + f.DoctorNo);
                $('#DoctorID').val(_Context.resultID);
                $('#SType').val(f.SpecialityType);
            }
            _Context.id = oldID;
        }
        var doctorId = toInt($('#DoctorID').val(), -1);
        _Context.id = doctorId;
        var _url = 'get.aspx?op=GetHtml&table=Doctor&qd=doctor&id=' + doctorId + '&Name=' + $('#DoctorName').val() + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

    $('#NewPatient').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                generalOKScalar(v, m, f, 'patientupdate', 'patientinsert', 'Patient', '#subDetailForm2');
                if (!_Context.success)
                    return false;
                $('#PatientName').val(f.PatientName.trim() + ' _ ' + f.PatientNationalCode.trim());
                $('#PatientMobile').val(f.PatientMobile);
                $('#PatientID').val(_Context.resultID);
            }
            _Context.id = oldID;
        }
        var patientId = toInt($('#PatientID').val(), -1);
        _Context.id = patientId;
        var _url = 'get.aspx?op=GetHtml&table=Patient&qd=patient&id=' + patientId + '&PatientName=' + $('#PatientName').val() + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

    $('#MobileRegister').click(function () {
        var PatientId = toInt($('#PatientID').val(), 0);
        if (PatientId > 0) {
            var patientMobile = $('#PatientMobile').val();
            if (patientMobile != '') {
                if (runQuery('updatepatientmobile', 'Patient', '&PatientID=' + PatientId + '&PatientMobile=' + patientMobile))
                    Growl.Notice(Lang.Success, 3000);
                else
                    Growl.Error(Lang.Error, 3000);
            }
            else {
                Growl.Error(Lang.PleaseEnterMobile, 3000);
                $('#PatientMobile').focus();
            }
        } else {
            Growl.Error(Lang.PleaseSelectPatient, 3000);
            $('#PatientName').focus();
        }
    });

    //$('#FactorProfit').click(function () {
    //    $('#SumProfit').show();
    //});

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
        $('<div class="alert alertsuccess alert-dismissable pricetooltiptablediv" style="position:absolute;z-index:1000">' + html +
            '<button type="button" class="close" ' +
            'data-dismiss="alert" aria-hidden="true">' +
            '&times;' +
            '</button>' +
            '</div>').appendTo($('#TolTipDiv'));
        //alert(html);
    };

    //$('#OtcTechnicalRight').click(function () {
    //    var hasOtcTechnicalRight = false;
    //    var hasGenricCodeDrug = false;
    //    var genricCode = '';
    //    var rowCount = 0;
    //    var rowId = 0;
    //    var GDrugTotalPrice = 0
    //    $('.genericcode').each(function (index, value) {
    //        rowId = $(value).attr('id');
    //        rowId = rowId.substring(rowId.indexOf('_') + 1);

    //        genricCode = $(value).val();
    //        if (genricCode != '') {
    //            if (genricCode == '0000') {
    //                hasOtcTechnicalRight = true;
    //            }
    //            else {
    //                rowCount += 1;
    //                GDrugTotalPrice += toInt($('#t_' + rowId).val(), 0);
    //                hasGenricCodeDrug = true;
    //            }

    //        }
    //    });
    //    if (hasOtcTechnicalRight) {
    //        Growl.Warn(Lang.TechnicalRightAlreadyInserted);
    //        return false;
    //    }
    //    else {
    //        if (hasGenricCodeDrug) {
    //            var otcTecnicalRightLimitPrice = getDrugStoreSettings('OtcTecnicalRightLimitPrice');

    //            if (toInt(otcTecnicalRightLimitPrice, 0) <= GDrugTotalPrice) {
    //                fillTable("get.aspx?op=GetXml&qd=getotctechnicalright&RowCount=" + 1, '#tableItems', addRow); //rowCount
    //                addLastRowEvent($("#tableItems"));
    //                updateTotal();
    //            }

    //        }
    //    }
    //});

    $('#OtherConfirm').click(function () {
        var notConfirmedReturnId = toInt($('#NotConfirmedReturnID').val(), 0);
        var otherPayStoreDraftId = toInt($('#OtherPayStoreDraftID').val(), 0);
        if (notConfirmedReturnId > 0 || otherPayStoreDraftId > 0) {
            if (otherPayStoreDraftId > 0) {
                var storedraftConfirmRes = toInt(getServerValue('drugstoreotherstoredraftconfirm', 'StoreDraft', '&StoreDraftID=' + otherPayStoreDraftId
                    + '&PayMethod=' + $('#PayMethod').val() + '&OweTreePath=' + $('#OweTreePath').val()), 0);
                if (storedraftConfirmRes <= 0) {
                    Growl.Error(Lang.Error, 3000);
                    return;
                }
            }

            if (notConfirmedReturnId > 0) {
                var returnConfirmRes = toInt(getServerValue('drugstorereturnconfirm', 'Returns', '&ReturnID=' + notConfirmedReturnId), 0);
                if (returnConfirmRes <= 0) {
                    Growl.Error(Lang.Error, 3000);
                    return;
                }
            }
            Growl.Notice(Lang.Success, 4000);
            somethingChanged = false;
            $('.cancel').click();
        } else {
            Growl.Error(Lang.NoFactorToPay, 3000)
        }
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
    if (_options.viewController == interfaceEnum.DrugStoreKu) //ku_drugstore
    {
        $('.not_ku_drugstore').hide();
        $('#ItemComment').removeClass('width-150');
        $('#ItemComment').addClass('width-300');
    }
    changeamountAccess = hasAccess("sales", "storedraft", "count");
    changePriceAccess = hasAccess("sales", "storedraft", "price");
    accessToPaymethod = hasAccess("sales", "storedraft", "accesstopaymthod");
    accessToChangeSalePrice = hasAccess("sales", "storedraft", "changesaleprice");
    if (accessToPaymethod) {
        $('.paymethod, .otherstoredraftpaycode, .topics, .totalotherstoredrafts').removeClass('hidden');
    }

    if (!hasAccess("sales", "storedraft", "editotheruserfactor") && toInt($('#UserID').val(), 0) != _Context.userID)
        editOtherUserFactor = false;
    else
        editOtherUserFactor = true;

    if (!hasAccess("sales", "storedraft", "editstoreservicedefinsale"))
        editStoreServiceDef = false;
    else
        editStoreServiceDef = true;

    if (noAccessToDiscount)
        $('#FactorTotalDiscount').attr('readonly', 'readonly');

    $('#PatientNationalCode').blur(function () {
        var nationalCode = $(this).val();
        if (nationalCode != '')
            if (!isValidNationalCode(nationalCode)) {
                Growl.Error(Lang.InvalidNationalCode, 3000)
                $(this).val('')
                $(this).focus();
            };
    });

    workflowStatus = toInt($('#WorkflowStatus').val(), 0);

    if (workflowStatus != 1)
        $('.sendtomoadian').hide();


    if (workflowStatus == 0) {
        $('.returnedcolumn').addClass('hidden');
    } else { // check for not confirmed return
        var _autourl = 'get.aspx?op=Auto&table=Returns&qd=getdrugstoredraftrelatedreturn&StoreDraftID=' + mID + appendTime();
        var notConfirmedReturnInfo = getServerValues(_autourl);
        if (notConfirmedReturnInfo != null)
            if (toInt(notConfirmedReturnInfo[0], 0) > 0) {
                $('#NotConfirmedReturnID').val(notConfirmedReturnInfo[0])
                $('#NotConfirmedReturnAmount').val(-1 * toFloat(notConfirmedReturnInfo[1], 0))
                $('#OtherConfirm').removeClass('disabled');
                $('#OtherStoreDraft').attr('placeholder', numberWithCommas((-1 * toFloat(notConfirmedReturnInfo[1], 0)).toFixed(_Context.decimalPoints)));
            }
    }

    var preScriptionWebServiceType = toInt($('#PreScriptionWebServiceType').val());
    var preScriptionTrackingCode = $('#PreScriptionTrackingCode').val();
    var preScriptionSubmittingCode = $('#PreScriptionSubmittingCode').val();
    if (accessToTaminprescriptionrecord) {
        $('#PrescriptionConfirmBtns').removeClass('hidden');
        $('#ItemComment').removeClass('hidden');
        if (toInt($('#PreScriptionTrackingCode').val()) > 0 && preScriptionWebServiceType == 1) {
            $('#PrescriptionRefer').removeClass('hidden');
        } else {
            $('#PrescriptionRefer').addClass('hidden');
        }
    } else {
        $('#PrescriptionConfirmBtns').addClass('hidden');
        $('#PrescriptionRefer').addClass('hidden');
        $('#ItemComment').addClass('hidden');
    }

    if (preScriptionWebServiceType == 1 && accessToTaminprescriptionrecord) {
        var otpCode = $('#OtpCode').val();
        if (toInt($('#PreScriptionTemporarySubmittingCode').val()) > 0) {

            $('#PrescriptionConfirmWithWarning').removeClass('hidden');
            if (otpCode != '')
                $('#OtpCodediv').removeClass('hidden');

        } else if (toInt(preScriptionSubmittingCode) > 0) {

            $('#PrescriptionDelete').removeClass('hidden');

        } else if (toInt($('#PreScriptionTrackingCode').val()) > 0) {
            $('#PrescriptionConfirm').removeClass('hidden');
            if (otpCode != '')
                $('#OtpCodediv').removeClass('hidden');

        }

        if (otpCode != '' && toInt(otpCode) <= 0)
            $('#OtpCode').val('00000');

        $('#OtpCode').focus(function () {
            var otpCode = $(this).val();
            if (otpCode != '' && toInt(otpCode) <= 0)
                $(this).val('');
        });
        $('#OtpCode').blur(function () {
            if ($(this).val() == '')
                $(this).val('00000');
        });
    }
    else if (preScriptionWebServiceType == 2 && accessToTaminprescriptionrecord) {
        if (preScriptionSubmittingCode != '') {
            $('#PrescriptionDelete').removeClass('hidden');

        } else if ($('#IsChecked').val() == 1) {
            $('#PrescriptionConfirm').removeClass('hidden');
        }
        else if (preScriptionTrackingCode != '' && preScriptionTrackingCode.indexOf('_') > 0) {
            $('#PrescriptionConfirm').removeClass('hidden');
            //$('#PrescriptionConfirmWithWarning').attr('value', Lang.PrescriptionItemCheck)
            //$('#PrescriptionConfirmWithWarning').removeClass('hidden');

        }
        if (preScriptionTrackingCode != '' && preScriptionTrackingCode.indexOf('_') > 0)
            $('#SubScriptionCheck').removeClass('hidden');
    }
    else {
        $('#PrescriptionRefer').addClass('hidden');
    }

    if ($('#msg').val() != '' && $('#msg').val() != 'undefined') {
        var allMsg = "";
        var comingMsg = JSON.parse($('#msg').val());
        $('#msg').val("");
        if (!(typeof (comingMsg.msg) == 'string')) {
            var warnings = comingMsg.msg;
            for (i = 0; i < warnings.length; i++) {
                if (typeof (warnings[i].WarningMessage) != 'undefined')
                    allMsg += '<p>' + warnings[i].WarningMessage + '</p >';
                else
                    if (typeof (warnings[i].ErrorMessage) != 'undefined')
                        allMsg += '<p>' + warnings[i].ErrorMessage + '</p >';
            }
        } else {
            allMsg = comingMsg.msg;
        }
        $("#Warning").html('<br /><div class="alert alertwarning alert-dismissible">' + allMsg + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
    }

    var useCashR = toInt(getSettings("UseCashRegisters"), 0);
    //if (useCashR >= 1) {
    key.unbind("f10");
    key("f10", function () {
        var focused = $(':focus');
        focused.blur();
        if ($('#sendToCard').is(":visible") && !$('#sendToCard').attr('disabled'))
        {
            $('#sendToCard').attr('disabled', true);
            $('#sendToCard').click();
        }
        return false;
    });
    key.unbind("f9")
    key("f9", function () {
        //sendPrintRequest('', false);
        var focused = $(':focus');
        focused.blur();
        if ($(".jqibuttons .workflowbtn").length > 0)
            $(".jqibuttons .workflowbtn").first().click();
        return false;
    });
    key.unbind("f8")
    key("f8", function () {
        var focused = $(':focus');
        focused.blur();
        if ((preScriptionWebServiceType == 2 || preScriptionWebServiceType == 1) && preScriptionSubmittingCode == '') {
            doConfirm(function () {
                sendPrintRequest('', false);
            }, Lang.PrescriptionPrintMsg)
        } else
        {
            sendPrintRequest('', false);
        }
        return false;
    });

    document.getElementById("MainDiv").removeEventListener('keyup', doc_keyUp);
    document.getElementById("MainDiv").addEventListener('keyup', doc_keyUp);
    function doc_keyUp(e) {
        var key = e.key;
        if (key == "+") {
            $(e.target).val($(e.target).val().replace('+', ''));
            plusKeyUp();
        }
        //$('.printlog').first().parent().click();
    };
    // }

    function plusKeyUp() {
        // var focused = $(':focus');
        // focused.blur();
        // runQuery('printloginsert', 'PrintLog', 'Mode=0&Type=6&OtherID=' + mID + '&ReadyToPrint=3');
        // $('#PrintTrigger').val(3);

        if ((preScriptionWebServiceType == 2 || preScriptionWebServiceType == 1) && preScriptionSubmittingCode == '') {
            doConfirm(function () {
                sendPrintRequest('', false);
                Growl.Notice(Lang.Success);
                if ($(".jqibuttons .workflowbtn").length > 0)
                    $(".jqibuttons .workflowbtn").first().click();
            }, Lang.PrescriptionPrintMsg)
        } else {
            sendPrintRequest('', false);
            Growl.Notice(Lang.Success);
            if ($(".jqibuttons .workflowbtn").length > 0)
                $(".jqibuttons .workflowbtn").first().click();
        }
    }
    $('#PlusKeyUp').click(function () {
        plusKeyUp();
    });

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
    tabify();

    //$('#SumProfit').focus(showProfitTooltip);
    //$('#SumProfit').blur(function () {
    //    updateSumProfit();
    //    $('.alert-dismissable').remove();
    //});

    var serviceRemainMsg = getSettings('ServiceRemainMsg');
    var servicePriceMsg = getSettings('ServicePriceMsg');
    var insertStoreDraftWithNegitiveServiceRemain = toInt(getSettings('InsertStoreDraftWithNegitiveServiceRemain'), 0);


    var shopStoreDraftDefaultPayMethod = toInt(getSettings('ShopStoreDraftDefaultPayMethod'), 4);
    var cashOption = ' <option id="PayMethodShopCash" value="0">' + Lang.PayMethodShopCash + '</option>';
    var bankOption = ' <option id="PayMethodBank" value="4">' + Lang.PayMethodBank + '</option>';

    var checkOption = '<option value="1">' + Lang.Check + '</option>';
    if (_options.viewController == interfaceEnum.DrugStoreKu) //ku_drugstore
        checkOption = '';
    var oweOption = '<option value="2">' + Lang.PayMethodOwe + '</option>';
    var complex = '<option value="3">' + Lang.PayMethodComplex + '</option>';

    var defaultPaymethod = bankOption + cashOption + checkOption + oweOption + complex;
    if (shopStoreDraftDefaultPayMethod == 0)
        defaultPaymethod = cashOption + bankOption + checkOption + oweOption + complex;
    else if (shopStoreDraftDefaultPayMethod == 1)
        defaultPaymethod = checkOption + bankOption + cashOption + oweOption + complex;
    else if (shopStoreDraftDefaultPayMethod == 2)
        defaultPaymethod = oweOption + bankOption + cashOption + checkOption + complex;
    else if (shopStoreDraftDefaultPayMethod == 3)
        defaultPaymethod = complex + bankOption + cashOption + checkOption + oweOption;
    $('#PayMethod').append(defaultPaymethod);

    setValue('#PayMethod');
    setValue('#StoreDraftType');
    if ($('#OweTopicTitle').val() != "") {
        mTreePathWasEmpty = false;
    }



    if (mID == -1) {
        $("#UserID").val(_Context.userID);
        setDefault('Personnel', 'defaultstoredraftperson', "#BuyerName", "#BuyerID");
        _url = 'get.aspx?op=Auto&table=TechnicalRight&qd=gettechnicalright&TaskID=' + toInt($('#DesiredEntryTaskID').val(), 0);
        res = getServerValues(_url);
        if (res) {
            if (toInt(res[0], 0) > 0)
                technicalRight = toInt(res[0], 0);
            if (toInt(res[1], 0) > 0)
                otcTechnicalRight = toInt(res[1], 0);
        }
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
        }
    });

    key.unbind("Ctrl+Enter");
    $('#Comments').focus(function () {
        key("Ctrl+Enter", function () {
            $("#tableItems tr:last .storeservicename").focus();
            return false;
        });
    });


    setChecked('#CommentByBuyerName');
    setChecked('#NoPrintFactorDate');
    setValue("#WorkflowStatus");


    if ($("#TotalAmount").val() == '')
        $("#TotalAmount").val(0);
    if ($("#TotalDiscount").val() == '')
        $("#TotalDiscount").val(0);
    if ($("#TotalPrice").val() == '')
        $("#TotalPrice").val(0);
    if ($("#FactorDate").val() == '')
        $("#FactorDate").val(_Context.today);


    //autoCompleteTreePath2('#OweTopicCode', '#OweTopicTitle', '#OweTreePath', '#OweSel');
    //autoCompleteTreePath2('#DueTopicCode', '#DueTopicTitle', '#DueTreePath', '#DueSel');
    ////autoCompleteTreePath('#DueTreePathName', '#DueTreePath', '#DueSel');
    //autoCompleteTreePath2('#CashTopicCode', '#CashTopicTitle', '#CashTreePath', '#CashSel');
    //autoCompleteTreePath2('#CheckTopicCode', '#CheckTopicTitle', '#CheckTreePath', '#CheckSel');
    //autoCompleteTreePath2('#OwedTopicCode', '#OwedTopicTitle', '#OwedTreePath', '#OwedSel');


    accessAutoCompletes();

    setDefault('StoreDraft', 'lastdrugstoredraftdue', "#DueTreePathName", "#DueTreePath");

    autoCompleteFree('Personnel', 'personnelselectauto', '#BuyerName', '#BuyerID', null
        , function (data, i, n, value) {
            //$('#BuyerID').val('');
            return formatPersonnelItem(data);
        });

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

    autoComplete('Doctor', 'doctorauto', '#DoctorName', '#DoctorID'
        , function (e, data) {
            $('#DoctorID').val(data[0]);
            $('#SType').val(data[2]);
        });

    autoComplete('StoreDraft', 'Patientauto', '#PatientName', '#PatientID');

    var autourl = 'get.aspx?op=Auto&table=InsuranceType&qd=insurancetypeauto1' + appendTime();

    autoComplete('InsuranceType', 'insurancetypeauto1', '#InsuranceTypeName', '#InsuranceTypeID', function (event, data) {
        $('#InsuranceTypeID').val(data[0]);
        if (toInt(data[3] == "True")) {
            $('.offlineinsurance').removeClass('hidden');
        } else {
            $('.offlineinsurance').addClass('hidden');
        }
        setServiceAutoComplete();

    }, null, null, null, autourl);
    autourl = 'get.aspx?op=Auto&table=InsuranceType&qd=insurancetypeauto2' + appendTime();
    autoComplete('InsuranceType', 'insurancetypeauto2', '#SecondInsuranceTypeName', '#SecondInsuranceTypeID', function (event, data) {
        $('#SecondInsuranceTypeID').val(data[0]);
        $('#SecondInsurancePercent').val(data[4]);
        //if (toInt(data[3] == "True")) {
        //    $('.offlineinsurance').removeClass('hidden');
        //} else {
        //    $('.offlineinsurance').addClass('hidden');
        //}

    }, null, null, null, autourl);

    if ((mID > 0 && !editOtherUserFactor) || (workflowStatus == 1 && !changePriceAccess)) {
        $('#InsuranceTypeName').unautocomplete();
        $('#InsuranceTypeName').attr('readonly', 'readonly');
        $('#DoctorName').unautocomplete();
        $('#DoctorName').attr('readonly', 'readonly');
        $('#FactorDate').attr('readonly', 'readonly');
        $('#FactorDate').removeClass('dateSelect');
    }

    dateSelect('.dateSelect');
    //if (mID == -1) {
    //    if (!hasValuePositive($("#InsuranceTypeID").val()))
    //        setDefault('InsuranceType', 'insurancetypeauto1', "#InsuranceTypeName", "#InsuranceTypeID", "1");
    //}
    // -------------- +++++


    // checkAuto();
    // DetailForm
    $('.print').hide();
    $('.storedraftprint').click(function () {
        if ((preScriptionWebServiceType == 2 || preScriptionWebServiceType == 1) && preScriptionSubmittingCode == '') {
            doConfirm(function () {
                sendPrintRequest('', false);
            }, Lang.PrescriptionPrintMsg)
        } else {
            sendPrintRequest('', false);
        }
    });
    fillTable("get.aspx?op=GetXml&qd=drugstoredraftitem&StoreDraftID=" + mID, '#tableItems', addRow);
    $(`.comment, .unitname, .saletype,  .greaterunitamount, .middleunitamount, .littleunitamount, .manualunitcurrencyconverter
        , .patientcontribution, .insuranceprice, .maxcount, .insurancepercent, .secondinsurancepercent, .insurancecontribution
        , .pureinsurancecontribution, .prefexchangeprice, .returnednum
        , .amount, .price, .total, .discount, .tax, .svat`).blur(function () {
        checkExistsItem(this, 'id', '#sdi_');
    });
    $("#tableItems tbody").sortable();
    if (preScriptionWebServiceType == 1 || preScriptionWebServiceType == 2) {// tamin or salamat
        $("#tableItems .sendtowebservice").removeClass("hidden");
        $("#tableItems .sendtowebservice").each(function () {
            var elm = $(this);
            setChecked(elm);
            if (elm.attr('checked') == 'checked') {
                elm.parent().parent().addClass('sendtowebservicerow');
                if ((mID <= 0 || (mID > 0 && editOtherUserFactor)) && (workflowStatus == 0 || (workflowStatus == 1 && changePriceAccess && changeamountAccess))) {
                    $('.deleterowswithouttick').removeClass('hidden');
                }
            }
            else {
                elm.parent().parent().removeClass('sendtowebservicerow');
            }
        });
    }
    $("#tableItems .sendtowebservice").change(function () {
        var elm = $(this);
        hasChangeed = true;
        if (elm.attr('checked') == 'checked') {
            elm.parent().parent().addClass('sendtowebservicerow');
            if ((mID <= 0 || (mID > 0 && editOtherUserFactor)) && (workflowStatus == 0 || (workflowStatus == 1 && changePriceAccess && changeamountAccess))) {
                $('.deleterowswithouttick').removeClass('hidden');
            }
        }
        else {
            elm.parent().parent().removeClass('sendtowebservicerow');
        }
    });
    $("input[type='text']").change(function () {
        if ($(this).attr("id") != "OtpCode")
            hasChangeed = true;
    });
    $('.subscriptioncheck').click(function () { subScriptionCheckClick($(this), 0); });
    if (!accessToChangeSalePrice) {
        $('.price').attr('readonly', true);
    }
    returnedClick();
    $('#StoreDraftType').change(storedraftTypeChange);
    storedraftTypeChange(true);
    $('#PayMethod').change(function () {
        updateTotal();
        PayMethodChange(true);
    });
    PayMethodChange(false);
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

    doMore();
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

    $("#ServiceNameDirectionBaseOnLanguage").change(function () {
        if ($(this)[0].checked) {
            $.cookie("ServiceNameDirectionBaseOnLanguage", 1, { expires: 365 });
            $('.storeservicename').each(function ()
            {
                var serviceName = $(this).val();
                var serviceNamePlaceholder = $(this).attr('placeholder');
                if ((serviceName != '' && !isRTL(serviceName)) || (serviceNamePlaceholder != '' && !isRTL(serviceNamePlaceholder)))
                    $(this).addClass('ltrdir');
            })
            setServiceAutoComplete(); //just for bind event related to servicename direction
        }
        else {
            $.removeCookie('ServiceNameDirectionBaseOnLanguage');
            $('.storeservicename').removeClass('ltrdir');
        }
    });
    if ($.cookie("ServiceNameDirectionBaseOnLanguage") == 1)
        $("#ServiceNameDirectionBaseOnLanguage").attr('checked', true);

    $('#TotalPrice').blur(function () { updateFormTotal(); });
    $('.price, .amount, .discount, .unitname, .patientcontribution, .insurancecontribution').blur(function () { updatePrice(this); });
    $('.insurancepercent').blur(function () { calcOfflineInsurance(this); checkInsuranceObligation(true); });
    $('.secondinsurancepercent').blur(function () { calcSecondInsurance(); checkSecondInsuranceObligation(true); });
    $('.storeservicename').blur(function () {
        var val = $(this).val();
        if (val == '' || val == null || val == undefined)
            return
        updatePrice(this);
    });
    $('.price').blur(function () {
        checkgraterbuyprice($(this));
    });
    $('.amount').blur(function () { checkAvail(this); });
    $('.amount').focusin(function () {
        var value = $(this).val();
        var id = $(this).attr("id");
        id = id.substring(id.indexOf('_', 0) + 1);
        if (toFloat($('#prevamount_' + id).val(), 0) <= 0 && workflowStatus == 1)
            $('#prevamount_' + id).val(value);
    });

    addClick();

    $('#CashPrice,#CheckPrice,#OwedPrice').blur(setRequireds);
    $('#FactorTotalDiscount').blur(function () { updateTotal(); });
    setRequireds();

    updateFormTotal();
    checkInsuranceObligation(false);

    function subScriptionCheckClick(elm, deletedRowCheckCodeOrder) {
        var checkCodeOrder = toInt(elm.attr('checkcodeorder'), 0);
        var maxCheckCodeOrder = toInt(elm.attr('maxcheckcodeorder'), 0);
        var genCode = elm.attr('genCode');
        //if (checkCodeOrder > 0 && checkCodeOrder < maxCheckCodeOrder) {
        //    doConfirm(function () {
        //        var haveUid = toInt(getServerValue('checkhaveuid', 'StoreDraftItems', '&CheckCodeOrder=' + checkCodeOrder + '&StoreDraftID=' + mID), 0);
        //        if (haveUid == 1) {
        //            Growl.Error(Lang.SubScriptionReCheckMsg1, 5000);
        //            return;
        //        }
        //        salamtPrescriptionCall("check", genCode, "", "", deletedRowCheckCodeOrder);
        //    }, Lang.SubScriptionReCheckMsg)
        //}
        //else {
        salamtPrescriptionCall("check", genCode, "", "", deletedRowCheckCodeOrder);
        //}

    }

    function setServiceData(serviceNameInput, data, isBarCode) {
        serviceNameInput.attr('title', data[19]); // StoreName
        if ($.cookie("ServiceNameDirectionBaseOnLanguage") == 1) {
            var serviceName = serviceNameInput.val();
            var serviceNamePlaceholder = serviceNameInput.attr('placeholder');
            if ((serviceName != '' && !isRTL(serviceName)) || (serviceNamePlaceholder != '' && !isRTL(serviceNamePlaceholder)))
                serviceNameInput.addClass('ltrdir');
        }

        var id = serviceNameInput.attr('id');
        id = id.substring(id.indexOf('_') + 1);


        $('#sid_' + id).val(data[0]); // ID

        var percent = 1 + toFloat(data[11], 0) / 100.0;
        var price = 0;
        // has ProfitPercent from service declaration
        // Price priority:
        // 1- GroupingPrice: col10 | col2 = BuyPrice, col17 = SalePrice
        // 2- ProfitPercent: col10 = BasePrice, col2 = SalePrice
        // 3- Last Prices: col12 = LastSalePrice (TheLPSP), col14 = LastBuyPrice (TheLPBP)
        //price = data[2];
        if (data[24] != 4) {
            // ProfitPercent
            if (toFloat(data[11], 0) > 0 || toFloat(data[29], 0) == 0) {
                price = data[2];
            }
            else {
                price = data[29]; // PricingSalePrice
            }
            if (data[10])
                $('#bp_' + id).val(toMonetary(data[10]));
        }
        else {
            // Last Prices
            if (data[12])
                price = data[12];
            if (data[14])
                $('#bp_' + id).val(toMonetary(data[14]));
        }
        if (toFloat(data[16], 0) > 0) {
            price = data[16];
            // BuyPrice is from Old method
        }
        // $('#byp_' + id).val(numberWithCommas((toFloat(toMonetary(data[14]), 0.0)).toFixed(_Context.decimalPoints))); // buy price
        $('#p_' + id).val(numberWithCommas((toFloat(toMonetary(price), 0.0)).toFixed(_Context.decimalPoints))); // price
        $('#hsp_' + id).val(numberWithCommas((toFloat(toMonetary(price), 0.0)).toFixed(_Context.decimalPoints))); // price
        $('#isv_' + id).val(data[21]);//IsVirtaul
        $('#prf_' + id).val(toFloat(data[11], 0));
        //$('#smc_' + id).val(numberWithCommas(data[9])); // salesmancommission
        $('#u_' + id).next().val(data[6]); // unitid
        $('#u_' + id).val(data[7]); // unitname
        var avail = toFloat((data[4] - data[5]), 0);
        $('#avial_' + id).val(avail); // available: income - outcome
        $("#tableItems tr:last .unitname").unautocomplete();
        var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + data[0];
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
        //bindSaleType();
        // ServiceVariate
        if (data[17] > 0) {
            $('#varid_' + id).val(data[17]);
        }
        //$('#a_' + id).val(1);
        //$('#a_' + id).blur();

        var prescriptionAmount = toFloat($('#pr_am_' + id).val(), 0);
        var amount = toFloat($('#a_' + id).val(), 0);
        if (amount <= 0) {
            if (prescriptionAmount > 0 && (avail - prescriptionAmount) >= 0) // when selling with negative amount is not allowed
                $('#a_' + id).val(prescriptionAmount.toFixed(2).replace('.00', ''));
            else
               $('#a_' + id).val(1);
        }
        $('#a_' + id).blur();
        $('#p_' + id).blur();
        if (!isBarCode)
            $('#a_' + id).focus().select();

        $('#hrs_' + id).val(data[25]);
        if (toInt(data[25], 0) == 1) {
            $('#a_' + id).removeClass('no-keydown'); //beacause we add new row after add related services.
        }
        if (data[27] != '')
            $('#ge_' + id).val(data[27]);
        else
            $('#ge_' + id).val(data[13]);
        $('#se_' + id).attr('title', data[28]);
        //if (data[20]) {
        //    var val = toFloat(data[20], 0);
        //    if (val < 0)
        //        $('#d_' + id).val(numberWithCommas((val * -1.0).toFixed(_Context.decimalPoints)) + '%');
        //    else
        //        $('#d_' + id).val(numberWithCommas((val * 1.0).toFixed(_Context.decimalPoints)));
        //}
        calcRowDiscountPercent(id);
        if (_options.viewController == interfaceEnum.DrugStoreKu) {
            $('#co_' + id).val(data[31]); // comments
        }
        if (mID <= 0 && hasTechnicalRight == false && data[27] && data[27].length >= 5)
            hasTechnicalRight = true;
        if (mID <= 0 && hasOtcTechnicalRight == false && toBool(data[32], 0))
            hasOtcTechnicalRight = true;

        if (toInt($('#PreScriptionTechnicalRight').val()) <= 0) {
            if (toInt($('#InsuranceTypeID').val(), 0) > 0 && hasTechnicalRight)
                $('#PreScriptionTechnicalRight').val(toMonetary(toInt(technicalRight, 0)));
            else if (hasOtcTechnicalRight)// HasOtcTechnicalRight
                $('#PreScriptionTechnicalRight').val(toMonetary(toInt(otcTechnicalRight, 0)));
        }
        $('#iss_' + id).val(data[33]); // IsSupplement
        $('#svid_' + id).val(data[34]);
        $('#sbid_' + id).val(data[36] ? data[35] : "");
    }

    function calcRowDiscountPercent(rowId) {
        var percent = 0;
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

    function setServiceAutoComplete() {
        $(".storeservicename").unautocomplete();
        if ((mID <= 0 || (mID > 0 && editOtherUserFactor)) && (workflowStatus == 0 || (workflowStatus == 1 && changePriceAccess && changeamountAccess))) {
            var storeID = toInt($("#StoreID").val(), 0);
            var buyerID = toInt($("#BuyerID").val(), -1);
            var isPrescription = 0;
            if (toInt($('#InsuranceTypeID').val(), 0) > 0)
                isPrescription = 1;

            var table = $("#tableItems");
            var qd = "storeservicesautodrugstore";
            var searchTitleType = $("#ChangeSearchTitle").val();
            if (searchTitleType == "1") {
                qd = "storeservicesautodrugstorebytitle2";
                $("#SearchByTitle2").attr("checked", "checked");
            }
            else {
                $("#SearchByTitle2").removeAttr("checked");
            }
            var _autourl = 'get.aspx?op=Auto&table=StoreServices&qd=' + qd + '&StoreID=' + storeID + '&BuyerID=' + buyerID + '&IsPrescription=' + isPrescription + appendTime();
            autoCompleteFreeDrugStore('StoreServices', qd, ".storeservicename", "#justfurfun",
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

                    setServiceData($(event.target), data, false);
                },
                function (data, i, n, value) {
                    return formatServiceDrugStore(data, searchTitleType);
                },
                null,
                null,
                _autourl);
            if ($.cookie("ServiceNameDirectionBaseOnLanguage") == 1) {
                $(".storeservicename").focus(function () { $(this).removeClass('ltrdir') });
            }
            // Handle barcode reader
            $(".storeservicename", table).blur(function () {
                bindBarcodeBlur(this);
                if ($.cookie("ServiceNameDirectionBaseOnLanguage") == 1) {
                    var serviceName = $(this).val();
                    var serviceNamePlaceholder = $(this).attr('placeholder');
                    if ((serviceName != '' && !isRTL(serviceName)) || (serviceNamePlaceholder != '' && !isRTL(serviceNamePlaceholder)))
                        $(this).addClass('ltrdir');
                }
            });
            $(".storeservicename", table).click(function () {
                bindServicenameClick(this);
            });
        }
        //} else {
        //    $("#tableItems tr:last .storeservicename").unautocomplete();
        //    if ($("#tableItems tr:last .storeservicename").val() != '') {
        //        return;
        //    }
        //    var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=storeservicesauto&StoreID=' + storeID + '&BuyerID=' + buyerID + appendTime();
        //    autoCompleteFree('StoreServices', 'storeservicesauto', "#tableItems tr:last .storeservicename", "#justfurfun"
        //            , function (event, data, formatted) {
        //                $('tr .storeserviceid', table).each(function () {
        //                    if ($(this).attr('id') != $('tr:last .storeserviceid', table).attr('id')) {
        //                        if ($(this).val() == data[0]) {
        //                            alert(Lang.StoreDraftJsM3);
        //                            return false;
        //                        }
        //                    }
        //                });
        //                setServiceData($(event.target), data);
        //            }
        //            , function (data, i, n, value) {
        //                return formatService(data);
        //            }, null, null, _autourl);
        //}

    }

    function doMore() {
        $('.remove').click(function () {
            var element = $(this);
            doConfirm(function () {
                hasChangeed = true;
                removeRow(element);
            }, Lang.ConfirmDelete);
        });
        $('.add').click(function () {
            addClick();
        });

        $('.originality').click(function () {
            var element = $(this);
            originalityClick(element);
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
                    $('#CheckID').val(_Context.resultID);
                }
                _Context.id = oldID;
            }
            _Context.id = -1;
            var _url = 'get.aspx?op=GetHtml&table=Checks&view=checksshop&qd=checkshop&id=-1&PersonnelName=' + encodeURIComponent($('#BuyerName').val()) + "&PersonnelID=" + $('#BuyerID').val()
                + "&FromStoreDraft=1&Amount=" + fromMonetary($('#Total').val(), null) + appendTime();
            //alert(_url);
            showPopup(_url, showcallback, getButtons());
        });

        updateTotal();
        if (editStoreServiceDef) {
            linkClick();
        }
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


    $('#sendToCard').click(function () {
        if (mID <= 0) {
            Growl.Error(Lang.purchaseM6, 3000);
            return false;
        }
        if (workflowStatus === 1) {
            Growl.Error(Lang.PaymentIsntPossiblForConfirmedInvoice, 3000);
            return false;
        }
        let valid = validateInputs('#detailForm');
        if (!valid)
            return false;
        let allowSendToCard = true;
        if (mID > 0) {
            $.ajax({
                url: 'service.asmx/GetReport?table=Storedraft&qd=getStoredraftWorkflowStatus&StoreDraftID=' + mID,
                type: 'GET',
                async: false,
                success: function (result) {
                    let status = JSON.parse(result);
                    if (status.length > 0) {
                        allowSendToCard = false;
                    }
                },
                error: function (xhr, ajaxOptions, thrownError) {

                }
            });
        }
        if (!allowSendToCard) {
            Growl.Error(Lang.PaymentIsntPossiblForConfirmedInvoice, 3000);
            return false;
        }
        $('#sendToCard').attr('disabled', true)
        var posType = $('#SelectedPosType').val();
        var posId = $('#SelectedPosID').val();

        if (toInt(posId, 0) <= 0) {
            Growl.Error(Lang.ChoosePos, 3000);
            $('#sendToCard').attr('disabled', false);
            $('#SelectedPosName').focus();
            return false;
        }
        var payMethod = $("#PayMethod").val();
        var amount = 0;

        amount = toFloat($('#NotConfirmedReturnAmount').val().replace(/,/g, ""), 0);
        amount += toFloat($('#TotalOtherStoreDrafts').val().replace(/,/g, ""), 0);

        if (payMethod == '4') {
            amount += toFloat($('#Total').val().replace(/,/g, ""), 0);
        }
        else if (payMethod == '3') {
            amount += toFloat($("#BankPrice").val().replace(/,/g, ""), 0);
        }

        //  var pos = "topPos.htm";
        //if (posType == 1 || posType == 4 || posType == 5 || posType == 2 || posType == 6) { // parsian || irankish || pasargad || saman || sadad
           // pos = "pos.htm";
            handelPosRequest(posType, posId, amount, doFinalizeAfterBankConfirm);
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

    $('#OtherStoreDraft, #TotalOtherStoreDrafts').blur(function () {
        var otherStoeDraftId = $(this).val();
        var currentTotal = 0;
        if (workflowStatus == 0)
            currentTotal = toFloat($('#Total').val(), 0);
        var otherPayablePrice = 0;
        if (otherStoeDraftId > 0) {
            if (toInt($('#OtherPayStoreDraftID').val(), 0) > 0) {
                Growl.Error(Lang.OtherStoreDraftLimit, 3000);
                setTimeout(function () {
                    $('#OtherStoreDraft').val('');
                    $('#OtherStoreDraft').focus();
                }, 20)
                return;
            }
            $(this).val('');
            if (otherStoeDraftId == mID) {
                Growl.Error(Lang.CurrentStoredraftCanNotBeUsed, 3000);
                setTimeout(function () {
                    $('#OtherStoreDraft').focus();
                }, 20)
                return;
            }

            var _autourl = 'get.aspx?op=Auto&table=StoreDraft&qd=getstoredraftfinalPrice&ID=' + otherStoeDraftId + appendTime();
            var storeDraftInfo = getServerValues(_autourl);


            if (storeDraftInfo != null) {
                otherPayablePrice = toFloat(storeDraftInfo[1], 0);
                if (toInt(storeDraftInfo[2], 0) == 6) //storedraft;
                    $('#OtherPayStoreDraftID').val(storeDraftInfo[0]);
                else //return
                {
                    $('#NotConfirmedReturnID').val(storeDraftInfo[0]);
                    $('#NotConfirmedReturnAmount').val(numberWithCommas(toFloat(- 1 * otherPayablePrice, 0).toFixed(_Context.decimalPoints)));
                    otherPayablePrice = 0;
                }
                if (workflowStatus == 1) {
                    $('#OtherConfirm').removeClass('disabled');
                }
                setTimeout(function () {
                    $('#OtherStoreDraft').focus();
                }, 20)
            } else {
                Growl.Error(Lang.AlreadyPaid, 3000);
                setTimeout(function () {
                    $('#OtherStoreDraft').focus();
                }, 20)
                return;
            }
        }
        var totalOtherStoreDrafts = toFloat($('#TotalOtherStoreDrafts').val(), 0);
        var notConfirmedReturnAmount = toFloat($('#NotConfirmedReturnAmount').val(), 0);
        $('#TotalOtherStoreDrafts').val(numberWithCommas((otherPayablePrice + totalOtherStoreDrafts).toFixed(_Context.decimalPoints)));
        $('#OtherStoreDraft').attr('placeholder', numberWithCommas((otherPayablePrice + totalOtherStoreDrafts + currentTotal + notConfirmedReturnAmount).toFixed(_Context.decimalPoints)));

    });

    function handelBehPardakht() {

        var invocation = new XMLHttpRequest();
        var url = 'http://localhost:1024/bpmpospc/service';


        var payMethod = $("#PayMethod").val();
        var totalOtherStoreDrafts = toFloat($("#TotalOtherStoreDrafts").val(), 0);
        var notConfirmedReturnAmount = toFloat($("#NotConfirmedReturnAmount").val(), 0);
        var amount = totalOtherStoreDrafts + notConfirmedReturnAmount;
        if (workflowStatus == 0) {
            if (payMethod == '4') {
                amount += toFloat($('#Total').val().replace(/,/g, ""), 0);
            }
            else if (payMethod == '3') {
                amount += toFloat($("#BankPrice").val().replace(/,/g, ""), 0);
            }
        }
        if (amount <= 0) {
            Growl.Error(Lang.GreaterThanZero, 3000);
            return false;
        }

        var body = '{"ServiceCode" :"1","Amount":"' + amount + '"}';

        if (invocation) {
            invocation.open('POST', url, true);
            invocation.setRequestHeader('X-PINGARUNER', 'pingpong');
            invocation.setRequestHeader('Content-Type', 'application/json');
            invocation.onreadystatechange = function () {
                if (invocation.readyState == "4") {
                    if (invocation.status == "200") {
                        $('#sendToCard').attr('disabled', false);
                        var response = $.parseJSON(invocation.responseText);
                        var rCode = toInt(response['ReasonCode'], 0);
                        var rnCode = toInt(response['ReturnCode'], 0);
                        switch (rCode) {
                            case 0: {
                                if (rnCode == 100) {
                                    if (doFinalizeAfterBankConfirm == 1) {
                                        if ($(".jqibuttons .workflowbtn").length > 0)
                                            $(".jqibuttons .workflowbtn").first().click();
                                    }
                                    Growl.Notice(Lang.Success, 4000);
                                }
                                else
                                    Growl.Error(Lang.Failed + "(" + rCode + ")", 4000);
                                break;
                            }
                            case 55: {
                                Growl.Error(Lang.CardPassIncorrect, 4000);
                                break;
                            }
                            default: {
                                Growl.Error(Lang.Failed + "(" + rCode + ")", 4000);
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
    if (mID > 0) {
        if ($('#OfflineInsuranceEnabled').val() == 'True') {
            $('#CalcOfflineInsuranceDiv').removeClass('hidden');
            if ($('#InsurancePercentEditable').val() == 'True') {
                $('#InsuranceEdit').removeClass('disableclick');
            }

            $('.offlineinsurance').removeClass('hidden');
        }

        if (toInt($('#SecondInsuranceTypeID').val(), 0) > 0)
            $('#CalcSecondInsuranceDiv').removeClass('hidden');
    }

    // Check access for finalized factors:
    if (workflowStatus == 1) {
        if (changePriceAccess && changeamountAccess && editOtherUserFactor) {
            // it can do everything: add / delete / edit
        }
        else if (!editOtherUserFactor) {
            // it can do nothing
            $('.add').remove();
            $('.remove').remove();
            $('.price').attr('readonly', true);
            $('.amount').attr('readonly', true);
            $('.unitname').attr('readonly', true);
            $('.insurancecontribution').attr('readonly', true);
            $('.discount').attr('readonly', true);
            $('#FactorTotalDiscount').attr('readonly', true);
            $('#InsuranceEdit').addClass('disableclick');
            $('#CalcOfflineInsuranceDiv').addClass('hidden')
        }
        else if (changeamountAccess) {
            // it can not do add or delete
            // it can not change price
            // it can change amount
            $('.add').remove();
            $('.remove').remove();
            $('.price').attr('readonly', true);
            $('#InsuranceEdit').addClass('disableclick');
            $('#CalcOfflineInsuranceDiv').addClass('hidden')
        }
        else if (changePriceAccess) {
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
            $('.price').attr('readonly', true);
            $('.amount').attr('readonly', true);
            $('.unitname').attr('readonly', true);
            $('.insurancecontribution').attr('readonly', true);
            $('.discount').attr('readonly', true);
            $('#FactorTotalDiscount').attr('readonly', true);
            $('#InsuranceEdit').addClass('disableclick');
            $('#CalcOfflineInsuranceDiv').addClass('hidden');
        }
    } else {
        if (mID > 0 && !editOtherUserFactor) {
            // it can do nothing
            $('.add').remove();
            $('.remove').remove();
            $('.price').attr('readonly', true);
            $('.amount').attr('readonly', true);
            $('.unitname').attr('readonly', true);
            $('.insurancecontribution').attr('readonly', true);
            $('.discount').attr('readonly', true);
            $('#FactorTotalDiscount').attr('readonly', true);
            $('#CalcOfflineInsuranceDiv').addClass('hidden');
            $('#InsuranceEdit').addClass('disableclick');
        }
    }
    key("f4", function () {
        var focused = $(':focus');
        focused.blur();
        if ($(".jqibuttons").find(":button[value='OkPayCode']").length == 1)
            $(".jqibuttons").find(":button[value='OkPayCode']").click();
        else
            $(".jqibuttons:last").find(":button[value='OkPayCode']").click();
        return false;
    });

    $("#InsuranceEdit1").click(function () {
        $('.insuranceedit').toggleClass('hidden');

        if (workflowStatus == 1) {
            if ($('.insuranceedit').hasClass('hidden'))
                $('.returnedcolumn').removeClass('hidden');
            else
                $('.returnedcolumn').addClass('hidden');
        }
    });

    $('#CalcOfflineInsurance').click(function () {
        if (mID <= 0) {
            Growl.Error(Lang.purchaseM6, 5000);
            return;
        }
        var doctorId = toInt($('#DoctorID').val(), -1);
        var patientId = toInt($('#PatientID').val(), -1);
        var insuranceTypeID = toInt($('#InsuranceTypeID').val(), -1);
        var rId = 0;
        var genericCode = "";
        var _autourl = "";
        var serviceInsuranceInfo = null;
        var counter = 0;
        var isSupplement = 0;
        $('.genericcode').each(function (index, value) {
            rId = $(value).attr('id');
            rId = rId.substring(rId.indexOf('_') + 1);
            isSupplement = toInt($('#iss_' + rId).val(), 0);
            genericCode = $(value).val();
            if (genericCode != '') {
                _autourl = 'get.aspx?op=Auto&table=ServiceInsurance&qd=getserviceinsuranceinfo&GenericCode=' + genericCode + '&InsuranceTypeID=' + insuranceTypeID + '&DoctorID=' + doctorId + '&PatientID=' + patientId + '' + appendTime();
                serviceInsuranceInfo = getServerValues(_autourl);
                if (serviceInsuranceInfo !== null && typeof serviceInsuranceInfo != 'undefined') {
                    $('#ipr_' + rId).val(numberWithCommas(serviceInsuranceInfo[0]));
                    $('#mc_' + rId).val(numberWithCommas(serviceInsuranceInfo[1]));
                    $('#ip_' + rId).val(numberWithCommas(serviceInsuranceInfo[3]));

                    if (isSupplement == 1) // The priority is Supplement percent
                        $('#ip_' + rId).val(numberWithCommas(serviceInsuranceInfo[6]));

                    if (toInt(serviceInsuranceInfo[11], 0) > 0) // ServiceInsuranceID, The priority is ServiceInsurance
                        $('#ip_' + rId).val(numberWithCommas(serviceInsuranceInfo[2]));

                    if (counter == 0) { // just do it at first time
                        $('#TechnicalRightObligation').val(serviceInsuranceInfo[5]);
                        $('#InsuranceObligation').val(serviceInsuranceInfo[4]);
                        counter += 1;
                    }
                }

                //if (toFloat($('#mc_' + rId).val(), -1) <= 0) {
                //    $('#mc_' + rId).val($('#a_' + rId).val());
                //}
                //if (toFloat($('#ipr_' + rId).val(), -1) <= 0) {
                //    $('#ipr_' + rId).val($('#p_' + rId).val());
                //}
            }

        });
        $('.storeservicename').each(function () {
            calcOfflineInsurance(this);
        });
        checkInsuranceObligation(false);
    });

    $('#CalcSecondInsurance').click(function () {
        if (mID <= 0) {
            Growl.Error(Lang.purchaseM6, 5000);
            return;
        }
        var doctorId = toInt($('#DoctorID').val(), -1);
        var patientId = toInt($('#PatientID').val(), -1);
        var insuranceTypeID = toInt($('#SecondInsuranceTypeID').val(), -1);
        var rId = 0;
        var genericCode = "";
        var _autourl = "";
        var serviceInsuranceInfo = null;
        var counter = 0;
        var isSupplement = 0;
        var secondInsuranceRange = 0;
        $('.genericcode').each(function (index, value) {
            rId = $(value).attr('id');
            rId = rId.substring(rId.indexOf('_') + 1);
            isSupplement = toInt($('#iss_' + rId).val(), 0);
            genericCode = $(value).val();
            if (genericCode != '') {
                _autourl = 'get.aspx?op=Auto&table=ServiceInsurance&qd=getserviceinsuranceinfo&GenericCode=' + genericCode + '&InsuranceTypeID=' + insuranceTypeID + '&DoctorID=' + doctorId + '&PatientID=' + patientId + '' + appendTime();
                serviceInsuranceInfo = getServerValues(_autourl);
                if (serviceInsuranceInfo !== null && typeof serviceInsuranceInfo != 'undefined') {

                    if (counter == 0) { // just do it at first time
                        $('#SecondTechnicalRightObligation').val(serviceInsuranceInfo[5]);
                        $('#SecondInsuranceObligation').val(serviceInsuranceInfo[4]);
                        secondInsuranceRange = toInt(serviceInsuranceInfo[10], 0);
                        counter += 1;
                    }

                    var insurancePercent = toInt(serviceInsuranceInfo[3], 0);

                    if (isSupplement == 1) // The priority is Supplement percent
                        insurancePercent = toInt(serviceInsuranceInfo[6], 0);

                    if (toInt(serviceInsuranceInfo[11], 0) > 0) // // ServiceInsuranceID, The priority is ServiceInsurance
                        insurancePercent = toInt(serviceInsuranceInfo[2], 0);

                    var insuranceContribution = toFloat($('#ic_' + rId).val(), 0);
                    if (secondInsuranceRange == 0) { //both
                        $('#sip_' + rId).val(insurancePercent);
                    }
                    else if (secondInsuranceRange == 1) { // insurance drugs
                        if (insuranceContribution > 0)
                            $('#sip_' + rId).val(insurancePercent);
                        else
                            $('#sip_' + rId).val(0);
                    }
                    else if (secondInsuranceRange == 2) { // free drugs
                        if (insuranceContribution <= 0)
                            $('#sip_' + rId).val(insurancePercent);
                        else
                            $('#sip_' + rId).val(0);

                    }
                }
            }

        });
        calcSecondInsurance();
        checkSecondInsuranceObligation(false);
    });

    //$('#CalcSecondInsurance').click(function () {
    //    if (mID <= 0) {
    //        Growl.Error(Lang.purchaseM6, 5000);
    //        return;
    //    }
    //    //doctorSpecialityType = $('#SType').val();
    //    var doctorId = toInt($('#DoctorID').val(), -1);
    //    var patientId = toInt($('#PatientID').val(), -1);
    //    var insuranceTypeID = $('#SecondInsuranceTypeID').val();
    //    var rId = 0;
    //    var genericCode = "";
    //    var _autourl = "";
    //    var secondInsuranceInfo = null;
    //    _autourl = 'get.aspx?op=Auto&table=InsuranceType&qd=getsecondinsuranceinfo&InsuranceTypeID=' + insuranceTypeID + appendTime();
    //    secondInsuranceInfo = getServerValues(_autourl);
    //    if (secondInsuranceInfo !== null && typeof secondInsuranceInfo != 'undefined') {
    //        var secondInsuranceRange = toInt(secondInsuranceInfo[2], 0);
    //        $('#SecondTechnicalRightObligation').val(secondInsuranceInfo[3]);
    //        var isSupplement = 0;
    //        $('.storeservicename').each(function (index, elm) {
    //            rId = $(elm).attr('id');
    //            rId = rId.substring(rId.indexOf('_') + 1);
    //            isSupplement = toInt($('#iss_' + rId).val(), 0);
    //            serviceName = $(elm).val();
    //            if (serviceName != '') {
    //                if (isSupplement == 1)
    //                    $('#sip_' + rId).val(toInt(secondInsuranceInfo[4], 0));// SupplementPercent
    //                else {
    //                var secondInsurancePercent = toInt(secondInsuranceInfo[1], 0);
    //                var insuranceContribution = toFloat($('#ic_' + rId).val(), 0);
    //                if (secondInsuranceRange == 0) { //both
    //                    $('#sip_' + rId).val(secondInsurancePercent);
    //                }
    //                else if (secondInsuranceRange == 1) { // insurance drugs
    //                    if (insuranceContribution > 0)
    //                        $('#sip_' + rId).val(secondInsurancePercent);
    //                    else
    //                        $('#sip_' + rId).val(0);
    //                }
    //                else if (secondInsuranceRange == 2) { // free drugs
    //                    if (insuranceContribution <= 0)
    //                        $('#sip_' + rId).val(secondInsurancePercent);
    //                    else
    //                        $('#sip_' + rId).val(0);

    //                    }
    //                }
    //            }

    //        });
    //    }
    //    //$('.storeservicename').each(function () {
    //    //    calcSecondInsurance(this);
    //    //});

    //    calcSecondInsurance();
    //    checkSecondInsuranceObligation(true);
    //});

    $('#PrescriptionConfirmWithWarning').click(function () {
        if (hasChangeed) {
            Growl.Error(Lang.PleaseSaveFormBeforConfirmPrescription, 4000);
            return false;
        }
        if (preScriptionWebServiceType == 1)
            prescriptionCall("confirm");
        //else if (preScriptionWebServiceType == 2)
        //   salamtPrescriptionCall("check");
    });

    $('#PrescriptionConfirm').click(function () {
        if (hasChangeed) {
            Growl.Error(Lang.PleaseSaveFormBeforConfirmPrescription, 4000);
            return false;
        }
        if (preScriptionWebServiceType == 1)
            prescriptionCall("confirm");
        else if (preScriptionWebServiceType == 2)
            salamtPrescriptionCall("confirm", "", "", "", 0);
    });

    $('#PrescriptionDelete').click(function () {
        if (preScriptionWebServiceType == 1)
            prescriptionCall("del");
        else if (preScriptionWebServiceType == 2)
            salamtPrescriptionCall("del", "", "", "", 0);

    });

    $('#ReferToDoctor').click(function () {
        if ($('#ReferReason').val() == '') {
            Growl.Error(Lang.PleaseWriteReferReason, 6000);
            $('#ReferReason').focus();
            return;
        }
        prescriptionCall("refer");
    });

    $('#OtpRequest').click(function () {
        if ($('#PatientMobile').val() == '') {
            Growl.Error(Lang.PleaseEnterMobile, 6000);
            $('#PatientMobile').focus();
            return;
        }
        prescriptionCall("otprequest");
    });

    function checkInsuranceObligation(getInsuranceObligationFromServer) {
        var insuranceObligation = toInt($('#InsuranceObligation').val(), 0);
        if (getInsuranceObligationFromServer && insuranceObligation <= 0) {
            var doctorId = toInt($('#DoctorID').val(), -1);
            var patientId = toInt($('#PatientID').val(), -1);
            var insuranceTypeID = $('#InsuranceTypeID').val();
            insuranceObligation = toInt(getServerValue('getinsuranceobligationfromserver', 'InsuranceType', '&InsuranceTypeID=' + insuranceTypeID + '&DoctorID=' + doctorId + '&PatientID=' + patientId), 0);
            $('#InsuranceObligation').val(insuranceObligation);
        }
        if (insuranceObligation > 0) {
            var totalInsuranceContribution = toInt($('#TotalInsuranceContribution').val(), 0);
            if (insuranceObligation < totalInsuranceContribution) {
                Growl.Error(numberWithCommas(totalInsuranceContribution) + ' ---> ' + Lang.MoreThan + ' ' + Lang.Margin + ' ---> ' + numberWithCommas(insuranceObligation), 5000);
                $('#TotalInsuranceContribution').val(insuranceObligation.toFixed(_Context.decimalPoints));
                $('#TotalPatientContribution').val((toInt($('#TotalPrice').val(), 0) - insuranceObligation).toFixed(_Context.decimalPoints));
                updateFormTotal();
            }
        }
    }

    function checkSecondInsuranceObligation(getInsuranceObligationFromServer) {
        var secondinsuranceObligation = toInt($('#SecondInsuranceObligation').val(), 0);
        if (getInsuranceObligationFromServer && secondinsuranceObligation <= 0) {
            var doctorId = toInt($('#DoctorID').val(), -1);
            var patientId = toInt($('#PatientID').val(), -1);
            var secondInsuranceTypeID = $('#SecondInsuranceTypeID').val();
            secondinsuranceObligation = toInt(getServerValue('getinsuranceobligationfromserver', 'InsuranceType', '&InsuranceTypeID=' + secondInsuranceTypeID + '&DoctorID=' + doctorId + '&PatientID=' + patientId), 0);
            $('#SecondInsuranceObligation').val(secondinsuranceObligation);
        }
        if (secondinsuranceObligation > 0) {
            var secondInsuranceContribution = toInt($('#SecondInsuranceContribution').val(), 0);
            if (secondinsuranceObligation < secondInsuranceContribution) {
                Growl.Error(numberWithCommas(secondInsuranceContribution) + ' ---> ' + Lang.MoreThan + ' ' + Lang.Margin + ' ---> ' + numberWithCommas(secondinsuranceObligation), 5000);
                $('#SecondInsuranceContribution').val(secondinsuranceObligation.toFixed(_Context.decimalPoints))
                updateFormTotal();
            }
        }
    }

    function calcOfflineInsurance(elem) {
        var amount = 0;
        var price = 0;
        var insurancePrice = 0;
        var maxCount = 0;
        var InsurancePercent = 0;
        var insuranceAmount = 0;
        if (elem != null) {
            rId = $(elem);
            rId = $(rId).attr('id');
            rId = rId.substring(rId.indexOf('_', 0) + 1);
            amount = toFloat($('#a_' + rId).val(), 0);
            price = toFloat($('#p_' + rId).val(), 0);
            insurancePrice = toFloat($('#ipr_' + rId).val(), 0);
            maxCount = toInt($('#mc_' + rId).val(), 0);
            if (insurancePrice <= 0)
                insurancePrice = price;
            if (maxCount <= 0)
                maxCount = amount;
            InsurancePercent = toFloat($('#ip_' + rId).val(), 0);

            insuranceAmount = (amount * insurancePrice) * (InsurancePercent / 100);
            if (amount > maxCount)
                insuranceAmount = (maxCount * insurancePrice) * (InsurancePercent / 100);

            $('#ic_' + rId).val(numberWithCommas(Math.round(insuranceAmount)));
            updatePrice($('#ic_' + rId));
        }

    }
    function calcSecondInsurance() {
        var amount = 0;
        var price = 0;
        var insurancePrice = 0;
        var maxCount = 0;
        var secondInsurancePercent = 0;
        var totalsecondInsuranceAmount = 0.0;

        $('.storeservicename').each(function (index, elm) {
            rId = $(elm).attr('id');
            rId = rId.substring(rId.indexOf('_') + 1);
            serviceName = $(elm).val();
            if (serviceName != '') {

                amount = toFloat($('#t_' + rId).val(), 0);
                insurancePrice = toFloat($('#ic_' + rId).val(), 0);

                secondInsurancePercent = toFloat($('#sip_' + rId).val(), 0);

                totalsecondInsuranceAmount += (amount - insurancePrice) * (secondInsurancePercent / 100);
            }

        });
        var technicalRightInsurance = toFloat($('#TechnicalRightObligation').val(), 0);
        var technicalRight = toFloat($('#PreScriptionTechnicalRight').val(), 0);
        if (technicalRightInsurance < 0)
            technicalRightInsurance = ((technicalRightInsurance * -1) / 100) * technicalRight;
        else {
            if (technicalRightInsurance > technicalRight)
                technicalRightInsurance = technicalRight;
        }
        technicalRight = technicalRight - technicalRightInsurance;

        // after calc technical right main amount
        var secondTechnicalRightInsurance = 0.0;
        if (technicalRight > 0) {
            secondTechnicalRightInsurance = toFloat($('#SecondTechnicalRightObligation').val(), 0);
            if (secondTechnicalRightInsurance < 0)
                secondTechnicalRightInsurance = ((secondTechnicalRightInsurance * -1) / 100) * technicalRight;
            else {
                if (secondTechnicalRightInsurance > technicalRight)
                    secondTechnicalRightInsurance = technicalRight;
            }
        }

        if (secondTechnicalRightInsurance > 0)
            totalsecondInsuranceAmount += secondTechnicalRightInsurance;
        $('#SecondInsuranceContribution').val(totalsecondInsuranceAmount.toFixed(_Context.decimalPoints));

        updateFormTotal();
    }
    function prescriptionCall(subType) {
        somethingChanged = false;
        var submittingCode = $('#PreScriptionSubmittingCode').val();

        var _url = "set.aspx?op=PrescriptionFetch&type=1&subType=" + subType + "&sId=" + $('#MasterID').val()
            + "&tCode=" + $('#PreScriptionTrackingCode').val() + "&submittingCode=" + $('#PreScriptionSubmittingCode').val()
            + "&tSubmittingCode=" + $('#PreScriptionTemporarySubmittingCode').val()
            + "&rReason=" + $('#ReferReason').val()
            + "&pmobile=" + $('#PatientMobile').val()
            + "&otpcode=" + $('#OtpCode').val() + appendTime();
        $(".loader-gif").show();
        $.ajax({
            type: "GET",
            url: _url,
            async: true,
            success: function (html) {
                var res = JSON.parse(html);
                var msgList = '';
                $("#Warning").empty();
                if (res.type == 'warning') {
                    if (!(typeof (res.msg) == 'string')) {
                        var warnings = res.msg;
                        for (i = 0; i < warnings.length; i++) {
                            msgList += '<p>' + warnings[i].WarningMessage + '</p >';
                        }
                    } else {
                        msgList = res.msg;
                    }
                    if (toInt(res.temporarySubmittingCode, 0) > 0) {
                        $('#PreScriptionTemporarySubmittingCode').val(res.temporarySubmittingCode);
                        $('#PrescriptionConfirm').addClass('hidden');
                        $('#PrescriptionConfirmWithWarning').removeClass('hidden');

                    }
                    $("#Warning").html('<br /><div class="alert alertwarning alert-dismissible">' + msgList + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    $(".loader-gif").hide();
                    //alert(html);
                }
                else if (res.type == 'error') {
                    if (!(typeof (res.msg) == 'string')) {
                        var errors = res.msg;
                        for (i = 0; i < errors.length; i++) {
                            msgList += '<p>' + errors[i].ErrorMessage + '</p >';
                        }
                    } else {
                        msgList = res.msg;
                    }
                    $("#Warning").html('<br /><div class="alert alertdanger alertdismissible">' + msgList + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    $(".loader-gif").hide();
                    //alert(html);
                }
                else if (res.type == 'ok') {
                    var storedrfatId = res.msg;
                    if (subType == 'del') { // delete request

                        $('#PreScriptionSubmittingCode').val('');
                        $('#PrescriptionConfirm').removeClass('hidden');
                        $('#PrescriptionDelete').addClass('hidden');
                        $("#Warning").html('<br /><div class="alert alertsuccess alert-dismissible">' + res.msg + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    } else if (subType == 'refer') {
                        $("#Warning").html('<br /><div class="alert alertsuccess alert-dismissible">' + res.msg + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    } else if (subType == 'otprequest') {
                        $("#Warning").html('<br /><div class="alert alertsuccess alert-dismissible">' + res.msg + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    }
                    else {
                        Growl.Notice(Lang.Success, 4000)
                        somethingChanged = false;
                        $('.cancel').click();
                        drugStoredraftShow(storedrfatId);
                    }
                    $(".loader-gif").hide();
                }
                else {
                    Growl.Error(html, 6000);
                    $(".loader-gif").hide();
                }
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert('Status=' + xhr.status + ' StatusText=' + xhr.statusText + ' thrownError=' + thrownError);
                $(".loader-gif").hide();
            }
        });
    };

    function salamtPrescriptionCall(subType, genCode, ircCode, ircbasePrice, deletedRowCheckCodeOrder) {
        somethingChanged = false;
        var storedraftId = $('#MasterID').val();
        var _url = "set.aspx?op=PrescriptionFetch&type=2&snewmethod=1&subtype=" + subType + "&sId=" + storedraftId
            + "&tCode=" + $('#PreScriptionTrackingCode').val()
            + "&submittingCode=" + $('#PreScriptionSubmittingCode').val()
            + "&genCode=" + genCode
            + "&serviceIrc=" + ircCode
            + "&serviceIrcPrice=0" //+ ircbasePrice
            + "&deletedRowCheckCodeOrder=" + deletedRowCheckCodeOrder
            //+ "&tSubmittingCode=" + $('#PreScriptionTemporarySubmittingCode').val()
            //+ "&rReason=" + $('#ReferReason').val()
            + appendTime();
        $(".loader-gif").show();
        $.ajax({
            type: "GET",
            url: _url,
            async: true,
            success: function (html) {
                var res = JSON.parse(html);
                var msgList = '';
                $('#IrcModalClose').click();
                $("#Warning").empty();
                if (res.type == 'warning') {
                    if (subType == 'check') {
                        if (res.showIrcList == 1) {
                            showIrcList(res.msg, genCode)
                            $(".loader-gif").hide();
                        } else {
                            storedraftId = res.storedraftId;
                            Growl.Notice(Lang.Success, 4000)
                            somethingChanged = false;
                            $('.cancel').click();
                            $('#msg').val(html); // because sometimes hrml is too long and we could not send it by url
                            drugStoredraftShow(storedraftId, null, null, null, null, "");
                            $(".loader-gif").hide();
                        }
                    }
                    else if (subType == 'confirm' || subType == 'del') {
                        //Growl.Notice(res.msg, 8000)
                        somethingChanged = false;
                        $('.cancel').click();
                        $('#msg').val(html); // because sometimes hrml is too long and we could not send it by url
                        drugStoredraftShow(storedraftId, null, null, null, null, "");
                        $(".loader-gif").hide();
                    }
                    //if (!(typeof (res.msg) == 'string')) {
                    //    var warnings = res.msg;
                    //    for (i = 0; i < warnings.length; i++) {
                    //        msgList += '<p>' + warnings[i].WarningMessage + '</p >';
                    //    }
                    //} else {
                    //    msgList = res.msg;
                    //}
                    ////if (toInt(res.temporarySubmittingCode, 0) > 0) {
                    ////    $('#PreScriptionTemporarySubmittingCode').val(res.temporarySubmittingCode);
                    ////    $('#PrescriptionConfirm').addClass('hidden');
                    ////    $('#PrescriptionConfirmWithWarning').removeClass('hidden');

                    ////}
                    //$("#Warning").html('<br /><div class="alert alertwarning alert-dismissible">' + msgList + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    ////alert(html);
                }
                else if (res.type == 'error') {
                    if (!(typeof (res.msg) == 'string')) {
                        var errors = res.msg;
                        for (i = 0; i < errors.length; i++) {
                            msgList += '<p>' + errors[i].text + '</p >';
                        }
                    } else {
                        msgList = res.msg;
                    }
                    $("#Warning").html('<br /><div class="alert alertdanger alert-dismissible">' + msgList + '<a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a></div>');
                    $(".loader-gif").hide();
                    //alert(html);
                }
                else if (res.type == 'ok') {
                    if (subType == 'check') {
                        if (res.showIrcList == 1) {
                            showIrcList(res.msg, genCode)
                            $(".loader-gif").hide();
                        } else {
                            storedraftId = res.storedraftId;
                            Growl.Notice(Lang.Success, 4000)
                            somethingChanged = false;
                            $('.cancel').click();
                            $('#msg').val(html); // because sometimes hrml is too long and we could not send it by url
                            updateStoredraftAndDocumentAccounting();
                            drugStoredraftShow(storedraftId, null, null, null, null, "");
                            $(".loader-gif").hide();
                        }
                    }
                    else if (subType == 'confirm' || subType == 'del') {
                        //Growl.Notice(res.msg, 8000)
                        somethingChanged = false;
                        $('.cancel').click();
                        $('#msg').val(html); // because sometimes hrml is too long and we could not send it by url
                        drugStoredraftShow(storedraftId, null, null, null, null, "");
                        $(".loader-gif").hide();
                    }

                }
                else {
                    Growl.Error(html, 6000);
                    $(".loader-gif").hide();
                }
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert('Status=' + xhr.status + ' StatusText=' + xhr.statusText + ' thrownError=' + thrownError);
                $(".loader-gif").hide();
            }
        });
    };

    function showIrcList(list, genCode) {
        //var pScriptionList = JSON.parse(list);
        var link = "";
        for (i = 0; i < list.length; i++) {
            link += '<a href="#" class="list-group-item list-group-item-info irclist" ircCode="' + list[i].nationalNumber + '" basePrice="' + list[i].basePrice + '">'
                + list[i].fullName + ' __ ' + list[i].nationalNumber
                + '__' + list[i].basePrice
                //+ '__' + (list[i].state.isCovered ? + Lang.InsuranceCovered : Lang.NoInsuranceCovered)
                + '</a>';
        }
        $('#IrcLinks .list-group').empty();
        $('#IrcLinks .list-group').append(link);

        $('.irclist').click(function () {
            var ircCode = $(this).attr('ircCode');
            var ircbasePrice = $(this).attr('basePrice');
            salamtPrescriptionCall("check", genCode, ircCode, ircbasePrice, 0);
        });
        $('#IrcModalTitle').text("IRC_List_" + genCode);
        $('#IrcModalClick').click();
    }

    function updateStoredraftAndDocumentAccounting() {
        if (workflowStatus === 1) {
            var _url = "set.aspx?op=RunQuery&table=StoreDraft&qd=updatestoredraftanddocumentaccounting&StoreDraftID=" + mID + appendTime();
            $.ajax({
                type: "GET",
                url: _url,
                async: true
            });
        }
    }

    $('.paraphrase').click(function () {
        event.preventDefault();
        var focused = $(':focus');
        focused.blur();
        var address = `http://${printerIP}:9091/api/Printer/DrugStoredraft_Paraphrase`;
        if ((preScriptionWebServiceType == 2 || preScriptionWebServiceType == 1) && preScriptionSubmittingCode == '') {
            doConfirm(function () {
                sendPrintRequest(address, true);
            }, Lang.PrescriptionPrintMsg)
        } else {
            sendPrintRequest(address, true);
        }
    })

    $('.paraphrase2').click(function () {
        if (preScriptionWebServiceType == 2 && preScriptionSubmittingCode == '') {
            Growl.Error(Lang.PleaseConfirmPrescriptionThenRequestPrint, 4000);
            return false;
        }
        event.preventDefault();
        var focused = $(':focus');
        focused.blur();
        var address = `http://${printerIP}:9091/api/Printer/DrugStoredraft_Paraphrase2`;
        if ((preScriptionWebServiceType == 2 || preScriptionWebServiceType == 1) && preScriptionSubmittingCode == '') {
            doConfirm(function () {
                sendPrintRequest(address, true);
            }, Lang.PrescriptionPrintMsg)
        } else {
            sendPrintRequest(address, true);
        }
    })



    function sendPrintRequest(address, isParaphrasePrint) {


        var factorTotalDiscount = $('#FactorTotalDiscount').val().replace(/\,/g, '');
        if (factorTotalDiscount.indexOf('%') >= 0) {
            factorTotalDiscount = -1 * toFloat(factorTotalDiscount.replace('%', ''), 0);
        }
        var totalInsuranceContribution = toInt($('#TotalInsuranceContribution').val(), 0);// just for check it is a free insurance / OTC or main insurance

        var factorAndItemsTotalDiscount = toFloat(factorTotalDiscount, 0);
        var hasReturn = false;

        var StoredrafItems = '['
        var elem, rowid, serviceName, buyPrice, salePrice, insurancePrice, num, patientContribution, insuranceContribution, itemDiscount, count, pureInsuranceContribution, prefExchangePrice, comment = '', returnNum,
            count = 0, originNum = 0;
        var printDrugInstruction = getDrugStoreSettings('PrintDrugInstruction');
        var totalPrice = toFloat($('#TotalPrice').val(), 0);
        $('.storeservicename').each(function () {
            elem = $(this);
            rowid = $(elem).attr('id');
            rowid = rowid.substring(rowid.indexOf('_', 0) + 1);
            if (printDrugInstruction == 1) {
                comment = $('#co_' + rowid).val();
                if (_options.viewController != interfaceEnum.DrugStoreKu) { //ku_drugstore
                    if (comment != '' && typeof comment !== 'undefined') {
                        comment = comment.substring(0, comment.indexOf('تعداد مجاز')).replace(/\n/g, ' ');
                        comment = comment.replace('تعداد/مقدار:', ' : ');
                    }
                }
            }
            serviceName = $('#se_' + rowid).val(); // + ' ' + comment;
            buyPrice = toMonetary(toFloat($('#bp_' + rowid).val(), 0));
            salePrice = $('#p_' + rowid).val().replace(/\,/g, '');
            if (isParaphrasePrint) {
                insurancePrice = $('#ipr_' + rowid).val().replace(/\,/g, '');
                if (toFloat(insurancePrice, 0) > 0)
                    salePrice = insurancePrice; // insurancePrice
            }

            num = toFloat($('#a_' + rowid).val(), 0) * toFloat($('#ucc_' + rowid).val(), 1);
            returnNum = toFloat($('#rn_' + rowid).attr("placeholder"), 0);
            patientContribution = $('#pc_' + rowid).val() ? $('#pc_' + rowid).val().replace(/\,/g, '') : 0;
            insuranceContribution = $('#ic_' + rowid).val() ? $('#ic_' + rowid).val().replace(/\,/g, '') : 0;
            pureInsuranceContribution = $('#pi_' + rowid).val() ? $('#pi_' + rowid).val().replace(/\,/g, '') : 0;
            prefExchangePrice = $('#pe_' + rowid).val() ? $('#pe_' + rowid).val().replace(/\,/g, '') : 0;
            if (toInt(prefExchangePrice, 0) == 0)
                prefExchangePrice = 0;
            itemDiscount = $('#d_' + rowid).val().replace(/\,/g, '');
            if (itemDiscount.indexOf('%') >= 0) {
                itemDiscount = patientContribution * toFloat(itemDiscount.replace('%', ''), 0) / 100;
            }
            originNum = num;
            if (returnNum > 0 && !hasReturn) {
                hasReturn = true;
            }
            if (serviceName != '') {
                num = num - returnNum;
                if (num > 0) {

                    if (returnNum > 0) {
                        var insuranceContributionItem = insuranceContribution / originNum;
                        insuranceContribution = num * insuranceContributionItem
                        var patientContributionItem = (num * salePrice) - insuranceContribution;
                        var pureInsuranceContributionItem = pureInsuranceContribution / originNum;
                        pureInsuranceContribution = num * pureInsuranceContributionItem;
                        var prefExchangePriceItem = prefExchangePrice / originNum;
                        prefExchangePrice = num * prefExchangePriceItem;
                        var itemDiscountItem = itemDiscount / originNum;
                        itemDiscount = num * itemDiscountItem;
                        totalPrice = totalPrice - (returnNum * salePrice);
                    }

                    if (!isParaphrasePrint || (isParaphrasePrint && ((toFloat(insuranceContribution, 0) > 0 && totalInsuranceContribution > 0) || (totalInsuranceContribution <= 0)))) {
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
                            + '"PatientContribution": ' + patientContribution + ','
                            + '"InsuranceContribution": ' + insuranceContribution + ','
                            + '"ItemDiscount": ' + itemDiscount + ','
                            + '"Comment": "' + comment + '",'
                            + '"PureInsuranceContribution": ' + pureInsuranceContribution + ','
                            + '"PrefExchangePrice": ' + prefExchangePrice
                            + ' }'
                    }
                }
                else {
                    totalPrice = totalPrice - (originNum * salePrice);
                }
            }
            factorAndItemsTotalDiscount += toFloat(itemDiscount, 0);
        });

        StoredrafItems += ']';
        if (StoredrafItems != '[]') {
            var _autourl = 'get.aspx?op=Auto&table=Config&qd=getcompanyinfo' + appendTime();
            var companyInfo = getServerValues(_autourl);
            if (companyInfo == null || typeof companyInfo == 'undefined') {
                companyInfo = ['', '123456789', Lang.STest];
            }
            var doctorName = $('#DoctorName').val();
            var patientName = $('#PatientName').val();
            if (patientName != "" && patientName.indexOf('_') <= 0) {
                var nationalCode = $('#PatientNationalCode').val();
                if (nationalCode != '') {
                    patientName = patientName + ' _ ' + nationalCode;
                }
            }
            var factorComment = $('#Comments').val();
            if ((doctorName != '' && factorComment.indexOf($.trim(doctorName.substring(0, doctorName.indexOf('_')))) <= 0) || (patientName != '' && factorComment.indexOf($.trim(patientName.substring(0, patientName.indexOf('_')))) <= 0)) {
                buyerName = Lang.Name + ': ' + patientName + ' / ' + Lang.DoctorName + ': ' + doctorName
            } else {

                var buyerName = $('#BuyerName').val();
                if (factorComment != '' && factorComment != ' _webkiosk_ ') {
                    buyerName = factorComment;
                }
            }
            //if (toInt($('#NumPrints').val(), 0) > 0) {
            //    buyerName += ' / ' + Lang.RPrint
            //}
            var technicalRightInsurance = toFloat($('#TechnicalRightObligation').val(), 0);
            var technicalRight = toFloat($('#PreScriptionTechnicalRight').val(), 0);
            if (technicalRightInsurance < 0)
                technicalRightInsurance = ((technicalRightInsurance * -1) / 100) * technicalRight;
            else {
                if (technicalRightInsurance > technicalRight)
                    technicalRightInsurance = technicalRight;
            }
            var secondInsuranceContribution = toFloat($('#SecondInsuranceContribution').val(), 0);
            if (hasReturn) {
                var _autourl = 'get.aspx?op=Auto&table=Returns&qd=getreturnprescriptioninfo' + '&StoreDraftID=' + mID + appendTime();
                var returnInfo = getServerValues(_autourl);
                if (returnInfo) {
                    var returntTechnicalRight = toFloat(returnInfo[0], 0);
                    technicalRight = technicalRight - returntTechnicalRight;
                    if (technicalRight < 0)
                        technicalRight = 0;

                    var returntSecondInsuranceContribution = toFloat(returnInfo[1], 0);
                    secondInsuranceContribution = secondInsuranceContribution - returntSecondInsuranceContribution;
                    if (secondInsuranceContribution < 0)
                        secondInsuranceContribution = 0;
                }
            }
            if (address == '' || address == null) {
                address = `http://${printerIP}:9091/api/Printer/DrugStoredraft`;
                if (toInt($('#InsuranceTypeID').val(), 0) <= 0 && _options.viewController != interfaceEnum.DrugStoreKu) {
                    buyerName += '----> OTC'
                    address = `http://${printerIP}:9091/api/Printer/DrugStoredraft_Otc`;
                }
            }

            var storeDraft =
            {
                "StoreDraftId": mID,
                "CompanyName": companyInfo[2],
                "CompanyPhone": companyInfo[1],
                "CompanyComment": companyInfo[0],
                "NoSerial": $('#NOSerial').val(),
                "FactorDate": $('#DateTime').val(),
                "BuyerName": buyerName,
                "InsuranceTypeName": $('#InsuranceTypeName').val(),
                "SecondInsuranceTypeName": $('#SecondInsuranceTypeName').val(),
                "FactorTotalDiscount": factorTotalDiscount,
                "FactorAndItemsTotalDiscount": factorAndItemsTotalDiscount, //$('#TotalDiscount').val().replace(/\,/g, '')
                "FactorTotalPrice": totalPrice, //$('#TotalPrice').val().replace(/\,/g, '')
                "PreScriptionTechnicalRight": technicalRight,//$('#PreScriptionTechnicalRight').val().replace(/\,/g, ''),
                "TechnicalRightInsurance": technicalRightInsurance,
                "SecondInsuranceContribution": secondInsuranceContribution,
                "Difference": $('#Difference').val().replace(/\,/g, ''),
                "TotalInsuranceContribution": $('#TotalInsuranceContribution').val().replace(/\,/g, ''),
                "InsuranceObligation": $('#InsuranceObligation').val().replace(/\,/g, ''),
                "StoredraftItems": JSON.parse(StoredrafItems),
                "Username": _Context.userName
            }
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
        else {
            Growl.Error(Lang.NoItem, 4000);
        }
    }
    $("#Comments").keydown(function (e) {
        if (e.keyCode == 13) {
            setTimeout(function () {
                $(".storeservicename").last().focus();
            }, 50);
        }
    });
    function showstoreservicedefcallback(v, m, f) {
        var res = newShowcallback(v, m, f, 'storeservicedefupdate', 'storeservicedefinsert', 'StoreServiceDef', '#subDetailForm', showstoreservicedef);
        if (!res && targetId >= 0) {
            $("#se_" + targetId).attr("title", f.StoreLayoutName + "   (" + Lang.ChangeStoreLayoutMsg + ")")
        }
        targetId = null;
        _Context.id = mID;
    }
    function showstoreservicedef(id) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=StoreServiceDef&view=storeservicedefsimple&qd=storeservicedefsimple&ID=' + id + appendTime();
        showPopup(_url, showstoreservicedefcallback, getButtons());
    }
    var targetId = null;
    function linkClick() {
        $('.link').click(function () {
            var id = $(this).attr('id').substring(2, $(this).attr('id').length);
            targetId = id;
            var storeServiceID = $('#sid_' + id).val();
            if (editStoreServiceDef)
                showstoreservicedef(storeServiceID);
        });
    }
    $('#DeleteRowsWithoutTick').click(function () {
        hasChangeed = true;
        $('.sendtowebservice').each(function () {
            elm = $(this);
            if (elm.attr('checked') !== 'checked') {
                var id = elm.attr('id');
                id = id.substring(id.indexOf('_', 0) + 1);
                removeRow($('#r_' + id));
            }
        });
    });
    //sendPrintRequest();
    //sendPayCodePrintRequest($('#MasterID').val(), $('#Total').val().replace(/\,/g, ''));

    if (!hasGeneralAccess("alloweditfinalized", generalSettings)) {
        $('.returnedcolumn').addClass('hidden');
    }

    if (insertStoreDraftWithNegitiveServiceRemain != 1) {
        $('.amount').focusin();
        $('.amount').blur();
        $('.amount').each(function () {
            let id = $(this).attr('id');
            if (id && id != undefined && id != null) {
                id = id.substring(id.indexOf('_', 0) + 1);
                let amount = toFloat($('#a_' + id).val(), 0);
                let pr_am = toFloat($('#pr_am_' + id).val(), 0);
                if (amount < pr_am) {
                    $('#pr_am_text_' + id).removeClass('floatingErrorBlack');
                    $('#pr_am_text_' + id).addClass('floatingErrorRed');
                }
            }
        });
    }

    if (_options.viewController == interfaceEnum.TaxPayer) //taxpayer
    {
        $('.not_taxpayer').hide();
    }
        
}