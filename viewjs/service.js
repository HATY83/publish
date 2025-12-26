/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-04: file created
*/
function view_service() {
    makeChosen();
    $("#tableServicePrice").smartTable();
    $("#tableUnits").smartTable();
    $("#tableGroup").smartTable();

    var cnt = 0, cnt2 = 0, cnt3 = 0, cnt4 = 0, cnt5 = 0, cnt6 = 0, cnt7 = 0, cnt8 = 0, cnt9 = 0, cntSV = 0, cntSP = 0, cntSM = 0, cnt12 = 0, cnt13=0;
    var mID = -1;
    var oldparentmetaId = 0;
    var currentPricingSalePrice = 0;

    function updateVolume(was) {
        var id = $(was).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1); // len1_90  -->  90
        var len = toFloat($('#len1_' + id).val(), 0);
        var width = toFloat($('#wd1_' + id).val(), 0);
        var height = toFloat($('#hgt1_' + id).val(), 0);
        var vol = len * width * height;
        $('#vl1_' + id).val((vol).toFixed(_Context.decimalPoints)); // total
    }
    function updateUVolume(was) {
        var id = $(was).attr('id');
        id = id.substring(id.indexOf('_', 0) + 1); // len1_90  -->  90
        var len = toFloat($('#ulen1_' + id).val(), 0);
        var width = toFloat($('#uwd1_' + id).val(), 0);
        var height = toFloat($('#uhgt1_' + id).val(), 0);
        var vol = len * width * height;
        $('#uvl1_' + id).val((vol).toFixed(_Context.decimalPoints)); // total
    }

    $("#ChangePricingSalePrice").change(function () {
        if (this.checked)
            $("#psp_0").attr('readonly', false);
        else {
            $("#psp_0").attr('readonly', true);
            $.ajax({
                url: "service.asmx/GetReport?table=ServicePrice&qd=getCurrentSalePrice&ServiceID=" + mID,
                type: 'GET',
                async: false,
                success: function (result) {
                    var data = JSON.parse(result);
                    if (data.length > 0) {
                        if (data[0].PricingSalePrice)
                            $(".pricingsaleprice").val(numberWithCommasOrNull(Math.round(data[0].PricingSalePrice), _Context.decimalPoints));
                        else
                            $(".pricingsaleprice").val(numberWithCommasOrNull(currentPricingSalePrice));
                    }
                },
                error: function () {

                }
            });
        }
    });


    function showChangedPriceLog() {
        $.ajax({
            url: "service.asmx/GetReport?table=Service&qd=getlastservicechangedprice&ServiceID=" + mID,
            type: 'GET',
            async: true,
            success: function (result) {
                var data = JSON.parse(result);
                if (data.length > 0) {
                    let prompt = Lang.LastPriceChange + '&nbsp;&nbsp;&nbsp;';
                    if (data[0].ChangePriceType === 1 || data[0].ChangePriceType === 2 || data[0].ChangePriceType === 3) {
                        prompt += '<b>' + Lang.PreviousSalePrice + '</b>' + ': ' + data[0].OldTheLPSP + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        prompt += '<b>' + Lang.NewPrice + '</b>' + ': ' + data[0].NewTheLPSP + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        prompt += '<b>' + Lang.By + '</b>' + ': ' + Lang.UpdateDrugPrice + ' - ';
                        if (data[0].ChangePriceType === 1)
                            prompt += '<b>' + Lang.Type + '</b>' + ': ' + Lang.Manual;
                        else if (data[0].ChangePriceType === 1)
                            prompt += '<b>' + Lang.Type + '</b>' + ': ' + Lang.taminejtemaeiInsurance;
                        else
                            prompt += '<b>' + Lang.Type + '</b>' + ': ' + Lang.TTAC;
                        prompt += '&nbsp;&nbsp;&nbsp;&nbsp;';
                    }
                    else if (data[0].ChangePriceType === 4 || data[0].ChangePriceType === 7 || data[0].ChangePriceType === 8) {
                        if (data[0].BuyPricingType === 4) {
                            if (data[0].OldTheLPBP !== data[0].NewTheLPBP) {
                                prompt += '<b>' + Lang.PreviousBuyPrice + '</b>' + ': ' + data[0].OldTheLPBP + '&nbsp;&nbsp;&nbsp;&nbsp;';
                                prompt += '<b>' + Lang.BuyPriceNew + '</b>' + ': ' + data[0].NewTheLPBP + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            }
                            if (data[0].OldTheLPSP !== data[0].NewTheLPSP) {
                                prompt += '<b>' + Lang.PreviousSalePrice + '</b>' + ': ' + data[0].OldTheLPSP + '&nbsp;&nbsp;&nbsp;&nbsp;';
                                prompt += '<b>' + Lang.NewPrice + '</b>' + ': ' + data[0].NewTheLPSP + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            }
                        } else {
                            if (data[0].OldProfitPercent !== data[0].NewProfitPercent) {
                                prompt += '<b>' + Lang.PreviousProfitPercent + '</b>' + ': ' + (data[0].OldProfitPercent !== null ? data[0].OldProfitPercent : 0) + '&nbsp;&nbsp;&nbsp;&nbsp;';
                                prompt += '<b>' + Lang.NewProfitPercent + '</b>' + ': ' + (data[0].NewProfitPercent !== null ? data[0].NewProfitPercent : 0) + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            }
                            if (data[0].OldPricingSalePrice !== data[0].NewPricingSalePrice) {
                                prompt += '<b>' + Lang.PreviousSalePrice + '</b>' + ': ' + data[0].OldPricingSalePrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                                prompt += '<b>' + Lang.NewPrice + '</b>' + ': ' + data[0].NewPricingSalePrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            }
                        }
                        if (data[0].OldConsumerPrice !== data[0].NewConsumerPrice) {
                            prompt += '<b>' + Lang.PreviousConsumerPrice + '</b>' + ': ' + data[0].OldConsumerPrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            prompt += '<b>' + Lang.NewConsumerPrice + '</b>' + ': ' + data[0].NewConsumerPrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        }
                        if (data[0].ChangePriceType === 4)
                            prompt += '<b>' + Lang.By + '</b>' + ': ' + Lang.ServiceForm + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        else if (data[0].ChangePriceType === 7)
                            prompt += '<b>' + Lang.By + '</b>' + ': ' + Lang.PercentagePricing + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        else if (data[0].ChangePriceType === 8)
                            prompt += '<b>' + Lang.By + '</b>' + ': ' + Lang.RestorePercentagePricing + '&nbsp;&nbsp;&nbsp;&nbsp;';
                    } else if (data[0].ChangePriceType === 5) {
                        if (data[0].OldFreeBase !== data[0].NewFreeBase) {
                            prompt += '<b>' + Lang.PreviousBuyPrice + '</b>' + ': ' + data[0].OldFreeBase + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            prompt += '<b>' + Lang.BuyPriceNew + '</b>' + ': ' + data[0].NewFreeBase + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        }
                        if (data[0].OldPricingSalePrice !== data[0].NewPricingSalePrice) {
                            prompt += '<b>' + Lang.PreviousSalePrice + '</b>' + ': ' + data[0].OldPricingSalePrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            prompt += '<b>' + Lang.NewPrice + '</b>' + ': ' + data[0].NewPricingSalePrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        }
                        if (data[0].OldConsumerPrice !== data[0].NewConsumerPrice) {
                            prompt += '<b>' + Lang.PreviousConsumerPrice + '</b>' + ': ' + data[0].OldConsumerPrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                            prompt += '<b>' + Lang.NewConsumerPrice + '</b>' + ': ' + data[0].NewConsumerPrice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                        }
                        prompt += '<b>' + Lang.By + '</b>' + ': ' + Lang.PurchaseInvoice + '&nbsp;&nbsp;&nbsp;&nbsp;';
                    }

                    prompt += '<b>' + Lang.Date + '</b>' + ': ' + data[0].ChangingDate + '&nbsp;&nbsp;&nbsp;&nbsp;';
                    prompt += '<b>' + Lang.Duration + '</b>' + ': ' + data[0].ChangingTime + '&nbsp;&nbsp;&nbsp;&nbsp;';
                    prompt += '<b>' + Lang.User + '</b>' + ': ' + data[0].Username + '&nbsp;&nbsp;&nbsp;&nbsp;';
                    prompt += '<a href="list.aspx?table=Service&view=changedserviceprice&ServiceID=' + mID + '" class="error-title" target="_blank">' + Lang.ShowAllChangedPrice + '</a>';
                    $('#LastChangedPrice').html(prompt);
                }
            },
            error: function () {

            }
        });
    }


    // ---------------------
    // Add Rows
    // ---------------------
    function addServicePrice(node) {
        var pricingSalePrice = getNodeVal(node, "PricingSalePrice");
        currentPricingSalePrice = pricingSalePrice;
        var pricingSalePricereadonly = "";
        var determinePricingSalePriceFromPurchase = getSettings('DeterminePricingSalePriceFromPurchase');
        var profitPercent = toFloat(getNodeVal(node, "ProfitPercent"), 0);
        if (profitPercent > 0) {
            pricingSalePricereadonly = 'readonly="readonly"';
            var basePrice = toFloat(getNodeVal(node, "FreeBase"), 0);
            pricingSalePrice = Math.round(basePrice + (basePrice * (profitPercent / 100)), _Context.decimalPoints);
            $('#ChangePricingSalePrice').hide();
            $('#ChangePricingSalePriceLabel').hide();
        }
        if (determinePricingSalePriceFromPurchase === '1') {
            $('#ChangePricingSalePrice').hide();
            $('#ChangePricingSalePriceLabel').hide();
        }
        else if (determinePricingSalePriceFromPurchase === '0' && getNodeVal(node, "ChangePricingSalePrice") == 'False')
            pricingSalePricereadonly = 'readonly="readonly"';

        if (cnt6 == 0) {
            var changePricingSalePrice = getNodeVal(node, "ChangePricingSalePrice") == 'False' ? false : true;
            $('#ChangePricingSalePrice').attr('checked', changePricingSalePrice);
        }

        //alert(node);
        var row = '<tr>';
        row += '<td class="row-cell" data-th=" ' + Lang.Row + '">' + (cnt6 + 1)
            + '<input type="hidden" name="ID5" class="servicepriceid" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '</td>';

        if (!_Context.isAccountingVer) {
            row += '<td>'
                + '<input type="text" id="smn_' + cnt6 + '" name="StartDatesp' + cnt6 + '" value="' + getNodeVal(node, "StartDatesp")
                + '" class="form-control input-sm dateSelect StartDatesp" />'
                + '</td>';
        }

        row += '<td class="pricing buyprice" data-th="' + Lang.BuyPrice + '">'
            + '<input type="text" id="fb1_' + cnt6 + '" name="FreeBase" readonly value="' + numberWithCommas(getNodeVal(node, "FreeBase"))
            + '" class="monetary validate[custom[integer]] FreeBase form-control input-sm align-center" />'
            + '</td>';


        row += '<td class="pricing buyprice" data-th="' + Lang.ProfitPercent + '">'
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="prf_' + cnt6 + '" name="ProfitPercent" value="' + numberWithCommas(getNodeVal(node, "ProfitPercent"))
            + '" class="validate[custom[number]] form-control align-center ProfitPercent" />'
            + '<span class="input-group-addon">%</span>'
            + '</div>'
            + '</td>';
        row += '<td class="pricing buyprice" data-th="' + Lang.SalePrice + '" class="align-center acc">'
            + '<input type="text"' + pricingSalePricereadonly + 'id="psp_' + cnt6 + '" name="PricingSalePrice" value="'
            + pricingSalePrice + '" class="acc pricingsaleprice monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';
        row += '<td class="nopricing buyprice" data-th="' + Lang.TheLPBP + '" class="align-center acc">'
            + '<input type="text" id="bp_' + cnt6 + '" name="TheLPBP" value="'
            + getNodeVal(node, "TheLPBP") + '" class="acc TheLPBP monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="nopricing" data-th="' + Lang.TheLPSP + '" class="align-center acc">'
            + '<input type="text" id="sp_' + cnt6 + '" name="TheLPSP" value="'
            + getNodeVal(node, "TheLPSP") + '" class="acc TheLPSP monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.ConsumerPrice + '" class="align-center acc">'
            + '<input type="text" id="cp_' + cnt6 + '" name="ConsumerPrice" value="'
            + getNodeVal(node, "ConsumerPrice") + '" class="acc consumerprice monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.SalesManCommission + '">'
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="SMC_' + cnt6 + '" name="SalesManCommission" value="'
            + numberWithCommas(getNodeVal(node, "SalesManCommission")) + '" class="validate[custom[number]] SalesManCommission form-control align-center" />'
            + '<span class="input-group-addon">%</span>'
            + '</div>'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.DefaultDiscount + '">'
            + '<input type="text" id="DD_' + cnt6 + '" name="DefaultDiscount" value="'
            + numberWithCommas(getNodeVal(node, "DefaultDiscount")) + '" class="DefaultDiscount percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.TabletAvailable + '">'
            + '<input type="text" id="aa_' + cnt6 + '" name="AppAvailable" value="' + getNodeVal(node, "AppAvailable") + '" class="appavailable percent form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Model + '">'
            + '<input type="text" id="m1_' + cnt6 + '" name="ModelName" value="' + getNodeVal(node, "ModelName")
            + '" class="modelname form-control input-sm align-center" />'
            + '<input type="hidden" name="Model" value="' + getNodeVal(node, "Model") + '" />'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Length + '">'
            + '<input type="text" id="len1_' + cnt6 + '" name="Length" value="' + getNodeVal(node, "Length")
            + '" class="length form-control input-sm align-center" />'
            + '</td>';
        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Width + '">'
            + '<input type="text" id="wd1_' + cnt6 + '" name="Width" value="' + getNodeVal(node, "Width")
            + '" class="width form-control input-sm align-center" />'
            + '</td>';
        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Height + '">'
            + '<input type="text" id="hgt1_' + cnt6 + '" name="Height" value="' + getNodeVal(node, "Height")
            + '" class="height form-control input-sm align-center" />'
            + '</td>';
        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Volume + '">'
            + '<input type="text" id="vl1_' + cnt6 + '" name="Volume" value="' + getNodeVal(node, "Volume")
            + '" class="volume form-control input-sm align-center" />'
            + '</td>';
        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Weight + '">'
            + '<input type="text" id="wgt1_' + cnt6 + '" name="Weight" value="' + getNodeVal(node, "Weight")
            + '" class="weight form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="not_ku_drugstore not_taxpayer" data-th="' + Lang.Comments + '">'
            + '<input id="des_' + cnt6 + '" name="Description" value="' + getNodeVal(node, "Description") + '" class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove hidden">'
            + '<a id="r6_' + cnt6 + '" class="btn btn-danger btn-xs btn-block btn-remove removeServicePrice">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt6++;
        return row;
    }
    //--------------------------------------
    function addUnits(node) {
        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt8 + 1)
            + '<input type="hidden" name="ID7" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.UnitsName + '">'
            + '<input type="text" id="un_' + cnt8 + '" name="UnitsName" value="' + getNodeVal(node, "UnitsName") + '" class="unitsname form-control input-sm" />'
            + '<input type="hidden"  name="UnitsID" value="' + getNodeVal(node, "UnitsID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.CurrencyConverter + '">'
            + '<input type="text" name="CurrencyConverter"  value="' + getNodeVal(node, "CurrencyConverter") + '" class="form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Length + '">'
            + '<input type="text" id="ulen1_' + cnt8 + '" name="ULength" value="' + getNodeVal(node, "ULength")
            + '" class="ulength form-control input-sm align-center" />'
            + '</td>';
        row += '<td data-th="' + Lang.Width + '">'
            + '<input type="text" id="uwd1_' + cnt8 + '" name="UWidth" value="' + getNodeVal(node, "UWidth")
            + '" class="uwidth form-control input-sm align-center" />'
            + '</td>';
        row += '<td data-th="' + Lang.Height + '">'
            + '<input type="text" id="uhgt1_' + cnt8 + '" name="UHeight" value="' + getNodeVal(node, "UHeight")
            + '" class="uheight form-control input-sm align-center" />'
            + '</td>';
        row += '<td data-th="' + Lang.Volume + '">'
            + '<input type="text" id="uvl1_' + cnt8 + '" name="UVolume" value="' + getNodeVal(node, "UVolume")
            + '" class="uvolume form-control input-sm align-center" />'
            + '</td>';
        row += '<td data-th="' + Lang.Weight + '">'
            + '<input type="text" id="uwgt1_' + cnt8 + '" name="UWeight" value="' + getNodeVal(node, "UWeight")
            + '" class="uweight form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="ru_' + cnt8 + '" class="btn btn-danger btn-xs btn-block btn-remove removeunits" href="#">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt8++;
        return row;
    }
    //--------------------------------------------
    function addGroup(node) {
        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt9 + 1) + '</td>';

        row += '<td data-th="' + Lang.Groups + '">'
            + '<input type="hidden" name="ID8" value="' + getNodeVal(node, "GroupingID", -1) + '" />'
            + '<input type="text" id="g_' + cnt9 + '" name="GroupingName" value="'
            + getNodeVal(node, "GroupingName") + '" class="groupingname form-control input-sm" />'
            + '<input type="hidden" name="GroupingID" value="' + getNodeVal(node, "GroupingID") + '" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="r_' + cnt9 + '" class="btn btn-danger btn-xs btn-block btn-remove removeGroup" href="#">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt9++;
        return row;
    }
    //-------------------------------------------

    function addNormal(node) {
        var row = '<tr>';
        if (node) {
            row += '<td>' + (cnt2 + 1) + '</td><td><input type="hidden" name="ID" value="' + node.attr("ID") + '" /><input type="text" id="req2_' + cnt2 + '" name="KitName" value="' + node.attr("KitName") + '" class="kitname" /><input type="hidden" name="KitID" value="' + node.attr("KitID") + '" /></td>';
            row += '<td><input type="text" id="g1_' + cnt2 + '" name="GenderName" value="' + node.attr("GenderName") + '" class="gendername narrow1" /><input type="hidden" name="GenderID" value="' + node.attr("GenderID") + '" /></td>';
            row += '<td><input type="text" id="n1_' + cnt2 + '" name="StartAge" value="' + node.attr("StartAge") + '" class="validate[custom[number]] narrow startage" /></td>';
            row += '<td><select id="ft1_' + cnt2 + '" name="Kind" style="width:80px;min-width:80px">';
            row += '    <option value="0" ' + (node.attr("Kind") == '0' ? 'selected=selected' : '') + '>' + Lang.Day + '</option>';
            row += '    <option value="1" ' + (node.attr("Kind") == '1' ? 'selected=selected' : '') + '>' + Lang.Month + '</option>';
            row += '    <option value="2" ' + (node.attr("Kind") == '2' ? 'selected=selected' : '') + '>' + Lang.Year + '</option>';
            row += '</select></td>';
            row += '<td><input type="text" id="mi1_' + cnt2 + '" name="Minimum" value="' + node.attr("Minimum") + '" class="narrow15 Minimum" /></td>';
            row += '<td><input type="text" id="ma2_' + cnt2 + '" name="Maximum" value="' + node.attr("Maximum") + '" class="narrow15 Maximum" /></td>';
            row += '<td><input type="text" id="c1_' + cnt2 + '" name="NComments" value="' + node.attr("NComments") + '" class="narrow15 NComments" /></td>';
            row += '<td><input type="checkbox" id="ifr1_' + cnt2 + '" name="Enabled1' + cnt2 + '" ' + (node.attr("Enabled1") == '1' || node.attr("Enabled1") == 'True' ? 'checked=checked' : '') + ' /></td>';
        }
        else {
            row += '<td>' + (cnt2 + 1) + '</td><td><input type="hidden" name="ID" value="-1" /><input type="text" id="req2_' + cnt2 + '" name="KitName" value="" class="kitname" /><input type="hidden" name="KitID" value="" /></td>';
            row += '<td><input type="text" id="g1_' + cnt2 + '" name="GenderName" value="" class="gendername narrow1" /><input type="hidden" name="GenderID" value="" /></td>';
            row += '<td><input type="text" id="n1_' + cnt2 + '" name="StartAge" value="" class="validate[custom[number]] narrow startage" /></td>';
            row += '<td><select id="ft1_' + cnt2 + '" name="Kind" style="width:80px;min-width:80px">';
            row += '    <option value="0">' + Lang.Day + '</option>';
            row += '    <option value="1">' + Lang.Month + '</option>';
            row += '    <option value="2">' + Lang.Year + '</option>';
            row += '</select></td>';
            row += '<td><input type="text" id="mi1_' + cnt2 + '" name="Minimum" value="" class="narrow15 Minimum" /></td>';
            row += '<td><input type="text" id="ma2_' + cnt2 + '" name="Maximum" value="" class="narrow15 Maximum" /></td>';
            row += '<td><input type="text" id="c1_' + cnt2 + '" name="NComments" value="" class="narrow15 NComments" /></td>';
            row += '<td><input type="checkbox" id="ifr1_' + cnt2 + '" name="Enabled1' + cnt2 + '" /></td>';
        }
        row += '<td><img src="img/delete.gif" id="r2_' + cnt2 + '" class="removeNormal" /></td>';
        row += '</tr>';
        cnt2++;
        return row;
    }
    function addServiceRelation(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt3 + 1) + '</td>';
        row += '<td data-th="' + Lang.RelatedName + '">'
            + '<input type="hidden" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="rn_' + cnt3 + '" name="RelatedName" value="'
            + getNodeVal(node, "RelatedName") + '" class="relatedname form-control input-sm" />'
            + '<input type="hidden" id="rid_' + cnt3 + '" name="RelatedID" value="' + getNodeVal(node, "RelatedID") + '" />'
            + '</td>';

        //row += '<td data-th="' + Lang.Type + '">'
        //    + '<select id="t_' + cnt3 + '"  class="Type" name="Type" v="' + getNodeVal(node, "Type") + '" >'
        //    + '<option value="2">' + Lang.Related + '</option>'
        //    + '<option value="1">' + Lang.ServiceVariate + '</option>'
        //    + '</select>'
        //    + '</td>';

        row += '<td data-th="' + Lang.CurrencyConverter + '">'
            + '<input type="text" id="n2_' + cnt3 + '" name="Num"  value="' + getNodeVal(node, "Num") + '" class="validate[custom[number]] num form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="rsr_' + cnt3 + '" class="btn btn-danger btn-xs btn-block btn-remove removeServiceRelation" href="#">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';
        row += '</tr>';
        cnt3++;
        //setValue('.Type');
        return row;
    }
    function addPanelServices(node) {
        var row = '<tr>';
        if (node) {
            row += '<td>' + (cnt4 + 1) + '</td><td><input type="hidden" name="ID3" value="' + node.attr("ID") + '" /><input type="text" id="prn_' + cnt4 + '" name="PropName" value="' + node.attr("PropName") + '" class=" narrow title" style="width:300px;min-width:80px" /></td>';
            row += '<td><input type="text" id="req4_' + cnt4 + '" name="SubServiceName" value="' + node.attr("SubServiceName") + '" class="subservicename" style="width:300px;min-width:80px"/><input type="hidden" name="SubServiceID" value="' + node.attr("SubServiceID") + '" /></td>';
        }
        else {
            row += '<td>' + (cnt4 + 1) + '</td><td><input type="hidden" name="ID3" value="-1" /><input type="text" id="prn_' + cnt4 + '" name="PropName" value="" class=" narrow title" style="width:300px;min-width:80px" value=""/></td>';
            row += '<td><input type="text" id="req4_' + cnt4 + '" name="SubServiceName" value="" class="subservicename" style="width:300px;min-width:80px"/><input type="hidden" name="SubServiceID"  /></td>';
        }
        row += '<td><img src="img/delete.gif" id="r4_' + cnt4 + '" class="removePanelServices" /></td>';
        row += '</tr>';
        cnt4++;
        return row;
    }
    function addServiceItems(node) {
        // id="x" --> the validationEngine requires ID
        var row = '<tr>';
        if (node) {
            row += '<td>' + (cnt5 + 1) + '</td><td><input type="hidden" name="ID4" value="' + node.attr("ID") + '" /><input type="text" id="req5_' + cnt5 + '" name="ItemName" value="' + node.attr("ItemName") + '" class=" narrow itemname" style="width:300px;min-width:80px" /></td>';
            row += '<td><select id="ty5_' + cnt5 + '" name="ItemType" style="width:80px;min-width:80px">';
            row += '    <option value="0" ' + (node.attr("ItemType") == '0' ? 'selected=selected' : '') + '>Quantity</option>';
            row += '    <option value="1" ' + (node.attr("ItemType") == '1' ? 'selected=selected' : '') + '>Enum</option>';
            row += '    <option value="2" ' + (node.attr("ItemType") == '2' ? 'selected=selected' : '') + '>Ordinal</option>';
            row += '    <option value="3" ' + (node.attr("ItemType") == '3' ? 'selected=selected' : '') + '>Boolean</option>';
            row += '    <option value="4" ' + (node.attr("ItemType") == '4' ? 'selected=selected' : '') + '>Count</option>';
            row += '    <option value="5" ' + (node.attr("ItemType") == '5' ? 'selected=selected' : '') + '>Proportion</option>';
            row += '    <option value="6" ' + (node.attr("ItemType") == '6' ? 'selected=selected' : '') + '>Interalint</option>';
            row += '    <option value="7" ' + (node.attr("ItemType") == '7' ? 'selected=selected' : '') + '>string</option>';
            row += '</select></td>';
            row += '<td><input type="text" id="iet_' + cnt5 + '" name="ItemEnumTable" value="' + node.attr("ItemEnumTable") + '" class="narrow15 ItemEnumTable" /></td>';
        }
        else {
            row += '<td>' + (cnt5 + 1) + '</td><td><input type="hidden" name="ID4" value="-1" /><input type="text" id="req5_' + cnt5 + '" name="ItemName" value="" class=" narrow itemname" style="width:300px;min-width:80px" value=""/></td>';
            row += '<td><select id="ty5_' + cnt5 + '" name="ItemType" style="width:80px;min-width:80px">';
            row += '    <option value="0">Quantity</option>';
            row += '    <option value="1">Enum</option>';
            row += '    <option value="2">Ordinal</option>';
            row += '    <option value="3">Boolean</option>';
            row += '    <option value="4">Count</option>';
            row += '    <option value="5">Proportion</option>';
            row += '    <option value="6">Intervalint</option>';
            row += '    <option value="7">string</option>';
            row += '</select></td>';
            row += '<td><input type="text" id="iet_' + cnt5 + '" name="ItemEnumTable" class="narrow15 ItemEnumTable" /></td>';
        }
        row += '<td><img src="img/delete.gif" id="r5_' + cnt5 + '" class="removeServiceItems" /></td>';
        row += '</tr>';
        cnt5++;
        return row;
    }

    function addServiceVariate(node) {
        //alert(node);
        var row = '<tr>';
        row += '<td class="row-cell" data-th=" ' + Lang.Row + '">' + (cntSV + 1)
            + '<input type="hidden" id="i_' + cntSV + '" name="ID9" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.Name + '">'
            + '<input type="text" id="svart_' + cntSV + '" name="VarTitle" value="' + getNodeVal(node, "VarTitle")
            + '" class="Title form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Barcode + '">'
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="svarbar_' + cntSV + '" name="VarBarCode" value="' + getNodeVal(node, "VarBarCode")
            + '" class="form-control align-center VarBarCode" />'
            + '</div>'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a id="r10_' + cntSV + '" class="btn btn-danger btn-xs btn-block btn-remove removeServiceVariate" href="#">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cntSV++;
        return row;
    }
    function addServiceProperty(node) {
        //alert(node);
        var row = '<tr>';
        row += '<td class="row-cell" data-th=" ' + Lang.Row + '">' + (cntSP + 1)
            + '<input type="hidden" id="i_' + cntSP + '" name="ID10" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.Property1 + '">'
            + '<input type="text" id="pro1_' + cntSP + '" name="Property1" value="' + getNodeVal(node, "Property1")
            + '" class="property1 form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Property2 + '">'
            + '<input type="text" id="pro2_' + cntSP + '" name="Property2" value="' + getNodeVal(node, "Property2")
            + '" class="property2 form-control input-sm align-center property2textdir" />'
            + '</td>';

        row += '<td data-th="' + Lang.ShowingPriority + '">'
            + '<input type="text" id="dp2_' + cntSP + '" name="DisplayPriority" value="' + getNodeVal(node, "DisplayPriority", cntSP)
            + '" class="displaypriority form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="spp_' + cntSP + '" name="PropertyPrice" value="' + numberWithCommas(getNodeVal(node, "PropertyPrice"))
            + '" class="monetary validate[custom[integer]] Price form-control input-sm align-center" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<div class="row margin-0">'
            + '<div class="col-xs-3 padding-0"><input type="checkbox" name="UseInPrint' + cntSP + '" class="useinprint" title="' + Lang.Printable + '" id="uip_' + cntSP + '" v="' + getNodeVal(node, "UseInPrint", 0) + '" /></div>'
            + '<div class="col-xs-3 padding-0"><input type="checkbox" name="PropertyEnabled' + cntSP + '" class="propertyenabled" title="' + Lang.Enabled + '" id="pen_' + cntSP + '" v="' + getNodeVal(node, "PropertyEnabled", 0) + '" /></div>'
            + '<div class="col-xs-6"><a class="btn btn-danger btn-xs btn-block btn-remove removeServiceProperty" id="r11_' + cntSP + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a></div></div>'
            + '</td>';

        row += '</tr>';
        cntSP++;
        return row;
    }
    function addServiceMeta(node) {
        var row = '';
        var curparentId = getNodeVal(node, "ParentMetaID", 0);
        if (curparentId !== oldparentmetaId) {
            row = '<tr>';
            row += '<td colspan="3" class="align-center">'
                + '<b>' + getNodeVal(node, "ParentName") + '</b>'
                + '</td>';
            row += '</tr>';
        }
        oldparentmetaId = curparentId;
        row += '<tr>';
        row += '<td class="row-cell" data-th=" ' + Lang.Row + '">' + (cntSM + 1)
            + '<input type="hidden" id="i_' + cntSM + '" name="ID11" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '</td>';



        row += '<td data-th="' + Lang.MetaSpecification + '">'
            + '<input type="text" id="mn_' + cntSM + '" name="MetaName" value="' + getNodeVal(node, "MetaName")
            + '" class="metaname form-control input-sm align-center" disabled />'
            + '<input type="hidden" id="mi_' + cntSM + '" name="MetaID" value="' + getNodeVal(node, "MetaID") + '" calss="metaid"/>'
            + '</td>';
        var selectionType = getNodeVal(node, "SelectionType", "0");
        if (selectionType === "0") {
            row += '<td data-th="' + Lang.Value + '">'
                + '<select id="mv_' + cntSM + '" name="MetaValueID" value="' + getNodeVal(node, "MetaValueID") + '">' + metaValueAutoComplete(getNodeVal(node, "MetaID"), getNodeVal(node, "MetaValueID")) + '</select>'
                + '</td>';
        } else {
            row += '<td data-th="' + Lang.Value + '">'
                + metaValueCheckBox(getNodeVal(node, "MetaID"), getNodeVal(node, "MetaValueID"), cntSM)
                + '<input type="hidden" id="mv_' + cntSM + '" name="MetaValueID" value="' + getNodeVal(node, "MetaValueID") + '"/>'
                + '</td>';
        }

        row += '</tr>';

        cntSM++;
        return row;
    }
    function addServiceInsurance(node) {
        var row = '<tr>';
        row += '<td class="align-center">' + (cnt12 + 1) + '</td>'
        row += '<td><input type="hidden" name="ID12" value="' + getNodeVal(node, "ID", -1) + '" /> '
        row += '<input type="text" id="itn_' + cnt12 + '" name="InsuranceTypeName" value="' + getNodeVal(node, "InsuranceTypeName", "") + '" class="insurancetypename form-control input-sm validate[required]" />'
        row += '<input type="hidden" id="iti_' + cnt12 + '" name="InsuranceTypeID" value="' + getNodeVal(node, "InsuranceTypeID", "-1") + '" /></td >';

        row += '<td><input type="text" id="ig_' + cnt12 + '" name="InsuranceGenericCode" value="' + getNodeVal(node, "InsuranceGenericCode", "") + '" class="insurancegenericcode form-control input-sm align-center" /></td>';
        row += '<td><input type="text" id="fd_' + cnt12 + '" name="FromDate' + cnt12 + '" value="' + getNodeVal(node, "FromDate", "") + '" class="dateSelect fromdate form-control input-sm align-center validate[required]" /></td>';
        row += '<td><input type="text" id="ip_' + cnt12 + '" name="InsurancePrice" value="' + getNodeVal(node, "InsurancePrice", "") + '" class="monetary validate[custom[integer]] insuranceprice form-control input-sm align-center validate[required]" /></td>';
        row += '<td><input type="text" id="ipe_' + cnt12 + '" name="InsurancePercent" value="' + getNodeVal(node, "InsurancePercent", "") + '" class="validate[custom[integer]] insurancepercent form-control input-sm align-center" /></td>';
        //row += '<td><input type="text" id="dpe_' + cnt12 + '" name="DifferencePercent" value="' + getNodeVal(node, "DifferencePercent", "") + '" class="validate[custom[integer]] differencepercent form-control input-sm align-center" /></td>';
        row += '<td><input type="text" id="mc_' + cnt12 + '" name="MaxCount" value="' + getNodeVal(node, "MaxCount", "") + '" class="validate[custom[integer]] maxcount form-control input-sm align-center validate[required]" /></td>';
        row += '<td><input type="text" id="spn_' + cnt12 + '" name="SpecialtyName" value="' + getNodeVal(node, "SpecialtyName", "") + '" class="specialtyname form-control input-sm" />'
        row += '<input type="hidden" id="spi_' + cnt12 + '" name="SpecialtyID" value="' + getNodeVal(node, "SpecialtyID", "-1") + '" /></td >';
        row += '<td class="width-60 align-center"><input type="checkbox" id="s_' + cnt12 + '" name="Specialist' + cnt12 + '" ' + (getNodeVal(node, "Specialist", "0") == '0' || getNodeVal(node, "Specialist") == 'False' ? '' : 'checked=checked') + ' class="specialist" /></td>';
        row += '<td class="width-60 align-center"><input type="checkbox" id="ss_' + cnt12 + '" name="SuperSpecialist' + cnt12 + '" ' + (getNodeVal(node, "SuperSpecialist", "0") == '0' || getNodeVal(node, "SuperSpecialist", "0") == 'False' ? '' : 'checked=checked') + ' class="superspecialist" /></td>';
        row += '<td class="width-60 align-center"><input type="checkbox" id="d_' + cnt12 + '" name="Dentist' + cnt12 + '" ' + (getNodeVal(node, "Dentist", "0") == '0' || getNodeVal(node, "Dentist", "0") == 'False' ? '' : 'checked=checked') + ' class="dentist" /></td>';
        row += '<td class="width-60 align-center"><input type="checkbox" id="m_' + cnt12 + '" name="Midwife' + cnt12 + '" ' + (getNodeVal(node, "Midwife", "0") == '0' || getNodeVal(node, "Midwife", "0") == 'False' ? '' : 'checked=checked') + ' class="midwife" /></td>';
        row += '<td class="width-60 align-center"><input type="checkbox" id="p_' + cnt12 + '" name="Public' + cnt12 + '" ' + (getNodeVal(node, "Public", "0") == '0' || getNodeVal(node, "Public", "0") == 'False' ? '' : 'checked=checked') + ' class="public" /></td>';
        //row += '<td class="width-60 align-center"><input type="checkbox" id="rbi_' + cnt12 + '" name="RequiresBarcodeInquiry' + cnt12 + '" ' + (getNodeVal(node, "RequiresBarcodeInquiry", "0") == '0' || getNodeVal(node, "RequiresBarcodeInquiry", "0") == 'False' ? '' : 'checked=checked') + ' class="requiresbarcodeinquiry" /></td>';

        row += '<td class="align-center action-remove">'
            + '<a id="rsi_' + cnt12 + '" class="btn btn-danger btn-xs btn-block btn-remove removeServiceInsurance" href="#">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';
        cnt12++;
        return row;
    }
    function addServiceStore(node) {
        var readonly = (node != null) ? ' readonly="readonly" ' : '';
        var row = '<tr>';
        row += '<td class="align-center">' + (cnt13 + 1) + '</td>'
        row += '<td><input type="hidden" name="ID13" value="' + getNodeVal(node, "ID", -1) + '" /> '
        row += '<input type="text" id="sn_' + cnt13 + '" name="StoreName" value="' + getNodeVal(node, "StoreName", "") + '" class="storename form-control input-sm validate[required]" ' + readonly + '/>'
        row += '<input type="hidden" id="si_' + cnt13 + '" name="StoreID" value="' + getNodeVal(node, "StoreID", "-1") + '" /></td>';
        row += '<td><input type="text" id="sln_' + cnt13 + '" name="StoreLayoutName" value="' + getNodeVal(node, "StoreLayoutName", "") + '" class="storelayoutname form-control input-sm" />'
        row += '<input type="hidden" id="sli_' + cnt13 + '" name="StoreLayoutID" value="' + getNodeVal(node, "StoreLayoutID", "-1") + '" /></td>';
        row += '<td><input type="text" id="mis_' + cnt13 + '" name="MinStock" value="' + getNodeVal(node, "MinStock", "0") + '" class="minstock form-control input-sm align-center" /></td>';
        row += '<td><input type="text" id="mas_' + cnt13 + '" name="MaxStock" value="' + getNodeVal(node, "MaxStock", "0") + '" class="maxstock form-control input-sm align-center" /></td>';
        row += '<td><input type="text" id="op_' + cnt13 + '" name="OrderPoint" value="' + getNodeVal(node, "OrderPoint", "0") + '" class="orderpoint form-control input-sm align-center" /></td>';
        /*row += '<td><input type="text" id="ic_' + cnt13 + '" name="Income" value="' + getNodeVal(node, "income", "") + '" class="income form-control input-sm align-center" /></td>';*/
        row += '<td><input type="hidden" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID", -1) + '" /> '
        row += '<input type="text" id="med_' + cnt13 + '" name="ExpireDate' + cnt13 + '" value="' + getNodeVal(node, "ExpireDate", "") + '" class="dateSelect expiredate form-control input-sm align-center validate[required]" /></td>';


        row += '<td class="align-center action-remove">'
            + '<a id="rss_' + cnt13 + '" class="btn btn-danger btn-xs btn-block btn-remove removeServiceStore" href="#">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';
        cnt13++;
        return row;
    }
    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]); // ID
    }
    function groupAutoPostPack(event, data, formatted) {
        $(event.target).prev("input").val(data[0]);
        $(event.target).next().val(data[0]); // ID
    }

    // ---------------------
    // Remove Rows
    // ---------------------
    function removeServiceStore($who) {
        var id = $who.attr('id'); // rsi_1
        id = id.substring(4); // r_1  -->  1
        $('#sn_' + id).val(""); // StoreName
        $('#si_' + id).val(-1); // StoreID
        $('#sln_' + id).val(""); // StoreLayoutName
        $('#sln_' + id).next().val(-1); // StoreLayoutID
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);

    }
    //------------
    function removeServiceInsurance($who) {
        var id = $who.attr('id'); // rsi_1
        id = id.substring(4); // r_1  -->  1
        $('#itn_' + id).val(""); // InsuranceTypeName
        $('#itn_' + id).next().val(-1); // InsuranceTypeID
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);

    }
    //------------
    function removeServicePrice($who) {
        var id = $who.attr('id'); // r6_1
        id = id.substring(3); // r6_1  -->  1
        $('#smn_' + id).val(""); // 
        $('#m1_' + id).val("");
        $('#m1_' + id).next().val(-1); //
        $('#des_' + id).val("");
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    //---------------------
    function removeUnits($who) {
        var id = $who.attr('id'); // pn_1
        id = id.substring(3); // pn_1  -->  1
        $('#un_' + id).val("");
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    //---------------------------
    function RemoveGroup($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        //alert(id);
        $('#g_' + id).val(""); // 
        $('#g_' + id).next().val(-1); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    //----------------------------
    function removeNormal($who) {
        var id = $who.attr('id'); // r2_1
        id = id.substring(3); // r2_1  -->  1
        $('#req2_' + id).val(""); // InsuranceTypeName
        $('#req2_' + id).next().val(-1); // InsuranceTypeID
        $who.parent().parent().hide();

    }
    function removeServiceRelation($who) {
        var id = $who.attr('id'); // rsr_1-->  1
        id = id.substring(4); // rsr_1  -->  1
        $('#rn_' + id).val(""); // relatedname
        $('#rn_' + id).next().val(-1); // relatedid
        $who.parent().parent().hide();

    }
    function removePanelServices($who) {
        var id = $who.attr('id'); // r4_1
        id = id.substring(3); // r4_1  -->  1
        $('#req4_' + id).val(""); // 
        $('#req4_' + id).next().val(-1); // 
        $who.parent().parent().hide();
    }
    function removeServiceItems($who) {
        var id = $who.attr('id'); // r5_1
        id = id.substring(3); // r5_1  -->  1
        $('#req5_' + id).val(""); // 
        $('#req5_' + id).next().val(-1); // 
        $who.parent().parent().hide();

    }
    function removeServiceSpeciality($who) {
        var id = $who.attr('id'); // r5_1
        id = id.substring(3); // r5_1  -->  1
        $('#spe6_' + id).val(""); // 
        $('#spe6_' + id).next().val(-1); // 
        $who.parent().parent().hide();

    }
    function removeServiceVariate($who) {
        var id = $who.attr('id'); // r10_1
        id = id.substring(4); // r10_1  -->  1
        $('#svart_' + id).val("");
        $('#svarbar_' + id).val(""); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    function removeServiceProperty($who) {
        var id = $who.attr('id'); // r11_1
        id = id.substring(4); // r11_1  -->  1
        $('#pro1_' + id).val("");
        $('#pro2_' + id).val(""); // 
        $who.parent().parent().parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    function removeServiceMeta($who) {
        var id = $who.attr('id'); // r11_1
        id = id.substring(4); // r11_1  -->  1
        $('#mn_' + id).val("");
        $('#mn_' + id).next().val(-1);
        $('#mv_' + id).val(""); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
    function showTypeDiv() {
        $('#label1').hide(); $('#TwoUnitName').hide();

        // ServicePrice is for all types
        $('#tServicePrice, tabServicePrice').show();
        $('#tServiceInsurancePrice, tabServiceInsurancePrice').show();
    }
    function addNewServicePriceRow() {
        var table = $("#tableServicePrice");
        $('tr:last', table).after(addServicePrice(null));
        var lastRow6 = $('tr:last', table);

        $('.removeServicePrice', lastRow6).click(function () {
            removeServicePrice($(this));
        });
        dateSelect('.dateSelect', lastRow6);
        $('.dateSelect', lastRow6).keydown(function (e) {
            if (e.keyCode == 40)
                displayDatePicker2(this);
        });
        autoCompleteFree('Supplier', 'supplierauto', "#tableServicePrice tr:last .modelname", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        $('.width, .length, .height', lastRow6).blur(function () { updateVolume(this); });
        commaInputs('#subDetailForm');
        monetaryKeys('#subDetailForm');
        Growl.Notice(Lang.RowAddedSuccessfully);
    }
    function addNewServiceInsuranceRow() {
        if ($('#GenericCode').val() == '') {
            Growl.Error(Lang.PleaseEnterGenericCode, 4000);
            return;
        }
        var table = $("#tableServiceInsurance");
        $('tr:last', table).after(addServiceInsurance(null));
        var lastRow6 = $('tr:last', table);

        $('.removeServiceInsurance', lastRow6).click(function () {
            removeServiceInsurance($(this));
        });
        dateSelect('.dateSelect', lastRow6);
        $('.dateSelect', lastRow6).keydown(function (e) {
            if (e.keyCode == 40)
                displayDatePicker2(this);
        });

        $('.StoreDraftDate').each(function () {
            if ($(this).val() == '') {
                $(this).val(_Context.today);
            }
        });

        $('.fromdate', lastRow6).val(_Context.today);

        autoComplete('InsuranceType', 'insurancetypeauto3', "#tableServiceInsurance tr:last .insurancetypename", '#justfurfun'
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            }, null);
        autoComplete('Specialty', 'specialtyauto', "#tableServiceInsurance tr:last .specialtyname", '#justfurfun'
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            }, null);
        commaInputs('#subDetailForm');
        monetaryKeys('#subDetailForm');
        Growl.Notice(Lang.RowAddedSuccessfully);
    }
    function addNewServiceVariateRow() {
        var table = $("#tableServiceVariate");
        $('tr:last', table).after(addServiceVariate(null));
        var lastRow6 = $('tr:last', table);

        $('.removeServiceVariate', lastRow6).click(function () {
            removeServiceVariate($(this));
        });
        $('.VarBarCode', lastRow6).blur(function () {
            var barcode = $(this).val();
            if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
                barcode = barcode.substring(3, 16);
            }
            if (barcode !== '' && typeof barcode !== "undefined")
                $(this).val(fa2En(barcode));
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_') + 1);
            id = $('#i_' + id).val();
            checkBarCodeRepetition($(this), -1, toInt(id, -1));
        });
        Growl.Notice(Lang.RowAddedSuccessfully);
    }
    function addNewServicePropertyRow() {
        var table = $("#tableServiceProperty");
        $('tr:last', table).after(addServiceProperty(null));
        var lastRow6 = $('tr:last', table);

        disableKeydownOnLastInputByName('PropertyPrice');

        $('.removeServiceProperty', lastRow6).click(function () {
            removeServiceProperty($(this));
        });
        //setChecked('.propertyenabled');
        //setChecked('.useinprint');
        setTimeout(function () {
            $('.property1', lastRow6).focus();
        }, 10);
        commaInputs('#subDetailForm');
        Growl.Notice(Lang.RowAddedSuccessfully);
    }
    function addNewServiceMetaRow() {
        var table = $("#tableServiceMeta");
        $('tr:last', table).after(addServiceMeta(null));
        var lastRow6 = $('tr:last', table);

        $('.removeServiceMeta', lastRow6).click(function () {
            removeServiceMeta($(this));
        });
        setTimeout(function () {
            $('.metaname', lastRow6).focus();
        }, 10);
        commaInputs('#subDetailForm');
        Growl.Notice(Lang.RowAddedSuccessfully);
    }
    function addNewServiceStoreRow() {
        var table = $("#tableServiceStore");
        $('tr:last', table).after(addServiceStore(null));
        var lastRow6 = $('tr:last', table);

        $('.removeServiceStore', lastRow6).click(function () {
            removeServiceInsurance($(this));
        });
        dateSelect('.dateSelect', lastRow6);
        $('.dateSelect', lastRow6).keydown(function (e) {
            if (e.keyCode == 40)
                displayDatePicker2(this);
        });
        var _autourl = 'get.aspx?op=Auto&table=Store&qd=storeauto' + appendTime();
        autoComplete('Store', 'storeauto', "#tableServiceStore tr:last .storename", '#justfurfun'
            , function (event, data, formatted) {
                $(event.target).next().val(data[0]);
                $("#tableServiceStore tr:last .storelayoutname").unautocomplete();
                var more = 'StoreID=' + data[0];
                var _autourl1 = 'get.aspx?op=Auto&table=StoreLayout&qd=storlayoutauto';
                autoComplete('StoreLayout', 'storlayoutauto', "#tableServiceStore tr:last .storelayoutname", "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                    }
                    , null, null, more, _autourl1);
            }
            , function (data, i, n, value) {
                return data[1];
            }, null,null,_autourl);

        if (_options.dateType == 'fa')
            $('#tableServiceStore tr:last .expiredate').val('1490/01/01');
        else
            $('#tableServiceStore tr:last .expiredate').val('21/03/2111');
        commaInputs('#subDetailForm');
        monetaryKeys('#subDetailForm');
        Growl.Notice(Lang.RowAddedSuccessfully);
    }
    function bindAdds() {
        $('.addServiceInsurancePrice').click(function () {
            var table = $(this).closest('table');
            $('tr:last', table).after(addServiceInsurancePrice(null));
            var lastRow = $('tr:last', table);
            autoComplete('Insurance', 'insuranceauto', "#tableServiceInsurancePrice .insurancename", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1] + ' (' + data[2] + ')';
                });
            autoComplete('PatientType', 'enumauto2', "#tableServiceInsurancePrice .patienttypename", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1] + ' (' + data[2] + ')';
                });


            $('.removeServiceInsurancePrice', lastRow).click(function () {
                removeServiceInsurancePrice($(this));
            });
            dateSelect('.dateSelect', lastRow);
            $('.dateSelect', lastRow).keydown(function (e) {
                if (e.keyCode == 40)
                    displayDatePicker2(this);
            });
            bindIsFranchise();
            checkIsFranchise();
        });
        //-----------------------
        $('.addServicePrice').click(addNewServicePriceRow);
        $('.addServiceVariate').click(addNewServiceVariateRow);
        $('.addServiceProperty').click(addNewServicePropertyRow);
        $('.addServiceMeta').click(addNewServiceMetaRow);
        //-------------------------------
        $('.addUnits').click(function () {
            var table = $("#tableUnits");
            $('tr:last', table).after(addUnits(null));
            var lastRow6 = $('tr:last', table);

            $('.removeunits', lastRow6).click(function () {
                removeUnits($(this));
            });
            autoComplete('Units', 'enumauto', "#tableUnits .unitsname", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1];
                });
            $('.uwidth, .ulength, .uheight', lastRow6).blur(function () { updateUVolume(this); });

            Growl.Notice(Lang.RowAddedSuccessfully);
        });
        //--------------------------
        $('.addGroup').click(function () {
            var table = $("#tableGroup");
            var tableID = table.attr("id");
            $('tr:last', table).after(addGroup(null));
            var lastRow = $('tr:last', table);
            if (_Context.isStoreUser) {
                autoComplete('Grouping', 'storeusergroupserviceauto', "#tableGroup tr:last .groupingname", "#justfurfun"
                    , groupAutoPostPack
                    , function (data, i, n, value) {
                        return data[1];
                    });
            } else {
                autoComplete('Grouping', 'groupserviceauto', "#tableGroup tr:last .groupingname", "#justfurfun"
                    , groupAutoPostPack
                    , function (data, i, n, value) {
                        return data[1];
                    });
            }
            $('.removeGroup', lastRow).click(function () {
                RemoveGroup($(this));
            });
            Growl.Notice(Lang.RowAddedSuccessfully);
        });
        //-----------------------------

        $('.addNormal').click(function () {
            var table = $(this).closest('table');
            var tableID = table.attr("id");
            $('tr:last', table).after(addNormal(null));
            var lastRow1 = $('tr:last', table);
            autoComplete('Service', 'enumauto', "#tableNormal .kitname", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1] + ' (' + data[2] + ')';
                });
            autoComplete('Gender', 'enumauto', "#tableNormal .gendername", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1] + ' (' + data[2] + ')';
                });

            $('.removeNormal', lastRow1).click(function () {
                removeNormal($(this));
            });
        });
        //--------------
        $('.addServiceSpeciality').click(function () {
            var table = $(this).closest('table');
            var tableID = table.attr("id");
            $('tr:last', table).after(addServiceSpeciality(null));
            var lastRow8 = $('tr:last', table);
            autoComplete('Specialty', 'enumauto', "#tableServiceSpecialityl .specialtyname", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1] + ' (' + data[2] + ')';
                });


            $('.removeServiceSpeciality', lastRow8).click(function () {
                removeServiceSpeciality($(this));
            });
        });
        //--------------
        $('.addServiceRelation').click(function () {
            var table = $(this).closest('table');
            var tableID = table.attr("id");
            $('tr:last', table).after(addServiceRelation(null));
            var lastRow2 = $('tr:last', table);
            disableKeydownOnLastInputByName('Num');
            if (_Context.isStoreUser) {
                autoComplete('Service',
                    'storeuserserviceauto',
                    "#tableServiceRelation .relatedname",
                    "#justfurfun",
                    autoPostPack,
                    function (data, i, n, value) {
                        return data[1];
                    });
            } else {
                autoComplete('Service',
                    'service2auto',
                    "#tableServiceRelation .relatedname",
                    "#justfurfun",
                    autoPostPack,
                    function (data, i, n, value) {
                        return data[1];
                    });
            }

            $('.removeServiceRelation', lastRow2).click(function () {
                removeServiceRelation($(this));
            });

            setTimeout(function () {
                $("#tableServiceRelation tr:last .relatedname").focus();
            }, 10);
        });

        $('.addPanelServices').click(function () {
            var table = $(this).closest('table');
            var tableID = table.attr("id");
            $('tr:last', table).after(addPanelServices(null));
            var lastRow4 = $('tr:last', table);
            autoComplete('Service', 'testdefinition2auto', "#tablePanelServices tr:last .subservicename", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1] + ' (' + data[2] + ')';
                });
            $('.removePanelServices', lastRow4).click(function () {
                removePanelServices($(this));
            });
        });

        $('.addServiceItems').click(function () {
            var table = $(this).closest('table');
            var tableID = table.attr("id");
            $('tr:last', table).after(addServiceItems(null));
            var lastRow5 = $('tr:last', table);

            $('.removeServiceItems', lastRow5).click(function () {
                removeServiceItems($(this));
            });
        });

        $('.addServiceInsurance').click(addNewServiceInsuranceRow);
        $('.addServiceStore').click(addNewServiceStoreRow);
    }
    function bindRemoves() {
        //$('.removeNormal').unbind('click');
        $('.removeServiceInsurance').click(function () {
            removeServiceInsurance($(this));
        });
        //-----------
        $('.removeServicePrice').click(function () {
            removeServicePrice($(this));
        });
        $('.removeServiceVariate').click(function () {
            removeServiceVariate($(this));
        });
        $('.removeServiceProperty').click(function () {
            removeServiceProperty($(this));
        });
        //-------------
        $('.removeunits').click(function () {
            removeUnits($(this));
        });
        //---------------------
        $('.removeGroup').click(function () {
            RemoveGroup($(this));
        });
        //-----------------------------
        $('.removeNormal').click(function () {
            removeNormal($(this));
        });
        $('.removeServiceRelation').click(function () {
            removeServiceRelation($(this));
        });
        $('.removePanelServices').click(function () {
            removePanelServices($(this));
        });
        $('.removeServiceItems').click(function () {
            removeServiceItems($(this));
        });
        $('.removeServiceSpeciality').click(function () {
            removeServiceSpeciality($(this));
        });
        $('.removeServiceMeta').click(function () {
            removeServiceMeta($(this));
        });
        $('.removeServiceStore').click(function () {
            removeServiceStore($(this));
        });
    }
    function bindIsFranchise() {
        $('#tableServicePrice .IsFranchise').unbind('blur').unbind('click');
        $('#tableServicePrice .IsFranchise').blur(function () {
            checkIsFranchise();
        }).click(function () {
            checkIsFranchise();
        });
    }

    function checkIsFranchise() {
        $('#tableServicePrice .IsFranchise').each(function (index, value) {
            var ch = $(this).is(":checked");
            if (ch) {
                $(this).parent().parent().find('.FreePrice').hide();
                $(this).parent().parent().find('.BookletPrice').hide();
                $('#m').hide();
                $('#m1').hide();
            }
            else {
                $(this).parent().parent().find('.FreePrice').show();
                $(this).parent().parent().find('.BookletPrice').show();
                $('#m').show();
                $('#m1').show();
            }
        });
    }

    function handleSingleModel() {
        if (mID <= 0) {
            var _autourl = 'get.aspx?op=Auto&table=Supplier&qd=supplierdefaultauto' + appendTime();
            var row = getServerValues(_autourl);
            if (row && row.length && row.length > 2) {
                addNewServicePriceRow();
                $("#tableServicePrice .modelname").next().val(row[0]);
                $("#tableServicePrice .modelname").val(row[1]);
            }
        }
    }
    function handlePurchases() {
        var _url = 'service.asmx/GetQueryList?table=Purchase&qd=servicepurchases&ID=' + mID + appendTime();
        $("#flexiPurchases").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.Service, name: 'ServiceFullName', sortable: true, css_class: 'width-300 align-center' },
                            { display: Lang.Store, name: 'StoreTitle', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.Price, name: 'Price', process: showMonetary, sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.No, name: 'NOSerial', sortable: true, css_class: 'width-100 align-center' },
                            { display: Lang.FactorDate, name: 'ReceiptDate', sortable: true, css_class: 'width-70 align-center' },
                            { display: Lang.Seller, name: 'SellerName', sortable: true }
                        ],
                    buttons: [],
                    searchitems: null,
                    sortname: "ReceiptDate",
                    sortorder: "desc",
                    usepager: true,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: popupGridWidth,
                    height: 160,
                    resizable: false,
                    singleSelect: false
                });
    }
    function pricingChange() {
        var pricing = $('#Pricing').val();
        if (toInt(pricing, 1) === 4) {
            $('.nopricing').show();
            $('.pricing').hide();
            $('.ProfitPercent').val('');
        }
        else {
            $('.nopricing').hide();
            $('.pricing').show();
        }
        var buyPriceAccess = "";
        if (!hasGeneralAccess("seebuyprice", generalSettings)) {
            $('.buyprice').addClass('hidden');
        }
        if (toInt(pricing, 1) === 1) { //|| toInt(pricing, 1) === 2
            $(".pricingsaleprice").hide();
        } else {
            $(".pricingsaleprice").show();
        }
    }
    // ------------------------------
    // startup code
    // ------------------------------
    // Master Form
    mID = toInt($('#MasterID', '#subDetailForm').val(), -1);
    $("#ResultType").val('@ResultType');
    $('#ResultType').change(function () {
        setresulttype();
    });

    if ($('#FromPreviousYear').val() === 'checked') {
        $('#Title').attr('readonly', 'readonly');
        $('#Code').attr('readonly', 'readonly');
    }


    $('#DiscountStartTime,#DiscountEndTime').timeEntry(
        { spinnerImage: 'img/timeentry/spinnerDefault.png', spinnerSize: [20, 20, 0] }); //برای نمایش آیکون مربوط به ساعت
    if (_Context.isStoreUser) {
        $('.discountdatetime').show();
        $('.shop-panel').show();
        //add for Description
        tinyMCE.remove();
        tinyMCE.init({
            plugins: 'print preview paste importcss searchreplace autolink autosave save directionality code visualblocks visualchars fullscreen image link media template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists wordcount imagetools textpattern noneditable help charmap quickbars emoticons',
            menubar: 'file edit view insert format tools table help',
            toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media template link anchor codesample | ltr rtl',
            toolbar_sticky: true,
            selector: 'textarea',
            directionality: 'rtl',
            setup: function (editor) {
                editor.on('change', function () {
                    tinyMCE.triggerSave(true, true);
                });
            }
        });
    }
    if (mID == -1)
        $('#Enabled').attr("checked", 'checked');
    else
        setChecked("#Enabled");
    setChecked("#IsYaraneh");
    $("#Global").attr("checked", '@Global');
    $("#Midwife").attr("checked", '@Midwife');
    $("#Expert").attr("checked", '@Expert');
    $("#Drug").attr("checked", '@Drug');
    $("#Hoteling").attr("checked", '@Hoteling');
    $("#Emergency").attr("checked", '@Emergency');
    setChecked("#HasTechnicalRight");
    setChecked("#NeedToTTACRegister");
    setChecked("#IsDangerousDrug");
    setChecked("#CoverPrice");
    setChecked("#Taxable");
    setValue('#Pricing');
    autoComplete('ServiceCoding', 'servicecodingauto', "#ServiceCodingName", "#ServiceCodingID");

    if (false /*toInt($('#ServiceTypeID').val(), 0) > 0 || mID > 0*/) {
        $("#ServiceTypeName2Container").hide();
    } else {
        autoComplete('ServiceType', 'servicetypeauto', "#ServiceTypeName", "#ServiceTypeID", function (event, data, formatted) {
            $("#ServiceTypeName").val($("#ServiceTypeName").val());
            $("#ServiceTypeID").val($("#ServiceTypeID").val());
            //showTypeDiv();
        }, function (data, i, n, value) {
            return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Code + ': ' + data[2] + '</div>';
        });
    }
    autoComplete('Units', 'enumauto', "#UnitName", "#UnitID");
    // autoComplete('Pricing', 'enumauto', "#PricingName", "#PricingID");
    autoComplete('Units', 'enumauto', "#TwoUnitName", "#TwoUnitID");
    autoComplete('DrugType', 'enumauto', "#DrugTypeName", "#DrugTypeID");
    autoComplete('ConsumptionType', 'enumauto', "#ConsumptionTypeName", "#ConsumptionTypeID");
    autoComplete('TestType', 'enumauto', "#TestTypeName", "#TestTypeID");
    autoComplete('RSType', 'enumauto', "#RSTypeName", "#RSTypeID");
    autoComplete('RSNormal', 'enumauto', "#RSNormalName", "#RSNormalID");
    //     autoComplete('RSConsume', 'enumauto', "#RSConsumeName", "#RSConsumeID");
    autoComplete('SurgeryType', 'enumauto', '#SurgeryTypeName', '#SurgeryTypeID');
    autoComplete('SurgeryGroup', 'enumauto', '#SurgeryGroupName', '#SurgeryGroupID');
    autoComplete('Storing', 'enumauto', '#StoringName', '#StoringID');
    function setresulttype() {
        var t = $("#ResultType").val();

        if (t == 1) {
            $('#enums').show();
            $('#EnumTable').show();
        }
        else {
            $('#enums').hide();
            $('#EnumTable').hide();

        }
    }

    showTypeDiv();

    tabify();

    fillTable("get.aspx?op=GetXml&qd=serviceprice&ServiceID=" + mID, '#tableServicePrice', addServicePrice);
    $('.width, .length, .height').blur(function () { updateVolume(this); });

    fillTable("get.aspx?op=GetXml&qd=servicevariate&ServiceID=" + mID, '#tableServiceVariate', addServiceVariate);

    fillTable("get.aspx?op=GetXml&qd=serviceproperties&ServiceID=" + mID, '#tableServiceProperty', addServiceProperty);

    fillTable("get.aspx?op=GetXml&qd=serviceunits&ServiceID=" + mID, '#tableUnits', addUnits);
    $('.uwidth, .ulength, .uheight').blur(function () { updateUVolume(this); });

    fillTable("get.aspx?op=GetXml&qd=servicegrouping&ServiceID=" + mID, '#tableGroup', addGroup);
    fillTable("get.aspx?op=GetXml&qd=ServiceRelation&ServiceID=" + mID, '#tableServiceRelation', addServiceRelation);
    fillTable("get.aspx?op=GetXml&qd=ServiceMeta&ServiceID=" + mID, '#tableServiceMeta', addServiceMeta);
    fillTable("get.aspx?op=GetXml&qd=serviceinsurance&GenericCode=" + $('#GenericCode').val(), '#tableServiceInsurance', addServiceInsurance);
    fillTable("get.aspx?op=GetXml&qd=servicestore&ServiceID=" + mID, '#tableServiceStore', addServiceStore);
    //setValue('.Type');
    setChecked('.propertyenabled');
    setChecked('.useinprint');
    //metaValueAutoComplete();
    var repeat = $("#Repeat").val();
    if (toInt(repeat, 0) === 1) {
        $("#Code, #BarCode").val("");
        $("#MasterID").val(-1);
        $(".servicepriceid").val(-1);
        _Context.id = -1;
    }

    if (_Context.isAccountingVer) {
        $('#tableServiceInsurancePrice, #tServiceInsurancePrice').hide();
        $('#tServicePrice').click();
        $('#tabServicePrice').click();
    }
    else {
        alert(0);
        fillTable("get.aspx?op=GetXml&qd=serviceinsuranceprice&ServiceID=" + mID, '#tableServiceInsurancePrice', addServiceInsurancePrice);
        fillTable("get.aspx?op=GetXml&qd=servicespeciality&ServiceID=" + mID, '#tableServiceSpecialityl', addServiceSpeciality);
        fillTable("get.aspx?op=GetXml&qd=normal&ServiceID=" + mID, '#tableNormal', addNormal);
        //fillTable("get.aspx?op=GetXml&qd=ServiceRelation&ServiceID=" + mID, '#tableServiceRelation', addServiceRelation);
        fillTable("get.aspx?op=GetXml&qd=panelservice&ServiceID=" + mID, '#tablePanelServices', addPanelServices);
        fillTable("get.aspx?op=GetXml&qd=serviceitem&ServiceID=" + mID, '#tableServiceItems', addServiceItems);
    }
    handlePurchases();
    function doMore() {
        dateSelect('.dateSelect');
        $('.dateSelect').keydown(function (e) {
            if (e.keyCode == 40)
                displayDatePicker2(this);
        });

        function autoPostPack(event, data, formatted) {
            $(event.target).next().val(data[0]); // ID
        }
        autoComplete('Insurance', 'insuranceauto', "#tableServiceInsurancePrice .insurancename", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        autoCompleteFree('Supplier', 'supplierauto', "#tableServicePrice .modelname", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        autoComplete('Units', 'enumauto', "#tableUnits .unitsname", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            });
        if (_Context.isStoreUser) {
            autoComplete('Grouping', 'storeusergroupserviceauto', "#tableGroup .groupingname", "#GroupingID", groupAutoPostPack, function (data, i, n, value) {
                return data[1];
            });
        } else {
            autoComplete('Grouping', 'groupserviceauto', "#tableGroup .groupingname", "#GroupingID"
                , groupAutoPostPack
                , function (data, i, n, value) {
                    return data[1];
                });
        }

        autoComplete('Service', 'enumauto', "#tableNormal .kitname", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        autoComplete('Gender', 'enumauto', "#tableNormal .gendername", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        if (_Context.isStoreUser) {
            autoComplete('Service', 'storeuserserviceauto', "#tableServiceRelation .relatedname", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1];
                });
        } else {
            autoComplete('Service', 'service2auto', "#tableServiceRelation .relatedname", "#justfurfun"
                , autoPostPack
                , function (data, i, n, value) {
                    return data[1];
                });
        }

        autoComplete('Service', 'testdefinition2auto', "#tablePanelServices .subservicename", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        autoComplete('Specialty', 'enumauto', "#tableServiceSpecialityl .specialtyname", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1] + ' (' + data[2] + ')';
            });
        autoComplete('Store', 'storeauto', "#tableServiceStore .storename", '#justfurfun'
            , function (event, data, formatted) {
                $(event.target).next().val(data[0]);
            }
            , function (data, i, n, value) {
                return data[1];
            }, null);
        $('#tableServiceStore .storename').each(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_') + 1);
            var storelayoutName = $('#sln_' + id);
            var storeId = $('#si_' + id).val();
            if (storeId > 0) {
                $(storelayoutName).unautocomplete();
                var more = 'StoreID=' + storeId;
                var _autourl1 = 'get.aspx?op=Auto&table=StoreLayout&qd=storlayoutauto';
                autoComplete('StoreLayout', 'storlayoutauto', storelayoutName, "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                    }
                    , null, null, more, _autourl1);
            }
        });
        $('#tableServiceStore .storelayoutname').blur(function () {
            if ($(this).val() == "") {
                $(this).next().val(-1);
            }
            var newValue = $(this).val();
            var id13Value = $(this).closest('tr').find('input[name="ID13"]').val();
            var storeLayoutID = $(this).closest('tr').find('input[name="StoreLayoutID"]').val();
            $('.storelayoutname').each(function () {
                var currentId13Value = $(this).closest('tr').find('input[name="ID13"]').val();
                if (currentId13Value === id13Value) {
                    $(this).val(newValue);
                    $(this).closest('tr').find('input[name="StoreLayoutID"]').val(storeLayoutID);
                }
            });
        });

        $('#tableServiceStore .expiredate').blur(function () {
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
        bindAdds();
        bindRemoves();
        checkIsFranchise();
        bindIsFranchise();
        insertValidation('#subDetailForm');
        monetaryKeys();
        commaInputs();
        // percentInputsSet('#subDetailForm');
    }
    doMore();
    handleSingleModel();
    pricingChange();
    $('#Pricing').change(function () {
        pricingChange();
    });
    if (_Context.isAccountingVer) {
        $('.noacc').hide();
        $('#tServicePrice').html(Lang.Model);
    }
    monetaryInputsSet('#subDetailForm', '#Date');
    commaInputs('#subDetailForm');
    monetaryKeys('#subDetailForm');
    insertValidation('#subDetailForm');
    if (_options.viewController == interfaceEnum.DrugStoreKu) //ku_drugstore
    {
        $('.not_ku_drugstore').hide();
    }
    else if (_options.viewController == interfaceEnum.TaxPayer) //taxpayer
    {
        $('.not_taxpayer').hide();
        $("#IsVirtual").attr('v', 1);
        if (!hasValuePositive(mID)) {
            setDefaultByTitle('ServiceType', 'servicetypeauto', "#ServiceTypeName", "#ServiceTypeID", null);
        }
    }

    setChecked("#IsVirtual");


    //uploadify('#ChooseFile', '#FeaturedImage', '#StartUpload', 'services'
    //                , function (fileName) {
    //                    var link = fileName.toLowerCase();
    //                    if (link.indexOf('.png') > 0 || link.indexOf('.gif') > 0 || link.indexOf('.jpg') > 0 || link.indexOf('.jpeg') > 0)
    //                        $('#preview').attr('src', "files/services/" + link);
    //                });
    //var link = $('#FeaturedImageLink').text().toLowerCase();
    //if (link.indexOf('.png') > 0 || link.indexOf('.gif') > 0 || link.indexOf('.jpg') > 0 || link.indexOf('.jpeg') > 0)
    //    $('#preview').attr('src', $('#FeaturedImageLink').attr('href'));
    var path = "services";
    setFile("#FeaturedImage", path, true);
    var imageUpload = $('#ImageUpload');
    FileUploadEvents(imageUpload, path, false, true);

    percentInputsSet('#subDetailForm');

    function checkBarCodeRepetition(elm, serviceId, serviceVariatId) {
        var val = $(elm).val();
        var ok = getServerValue('checkbarcoderepetition', 'Service', 'BarCode=' + val + '&ServiceId=' + serviceId + '&ServiceVariatId=' + serviceVariatId);
        if (toInt(ok, 0) === 1) {
            $(elm).val('');
            $(elm).focus();
            Growl.Error(Lang.BarcodeRepetitionMsg, 3000);
        }
    }

    $('#BarCode').blur(function () {
        var barcode = $(this).val();
        if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
            barcode = barcode.substring(3, 16);
        }
        if (barcode !== '' && typeof barcode !== "undefined")
            $(this).val(fa2En(barcode));
        var id = toInt($('#MasterID').val(), -1);
        checkBarCodeRepetition($(this), toInt(id, -1), -1);
    });
    $('.VarBarCode').blur(function () {
        var barcode = $(this).val();
        if (barcode.length > 40) {   // 01 06260154699213 21 12960030242921255153 17 220406 10 20003
            barcode = barcode.substring(3, 16);
        }
        if (barcode !== '' && typeof barcode !== "undefined")
            $(this).val(fa2En(barcode));
        var id = $(this).attr('id');
        id = id.substring(id.indexOf('_') + 1);
        id = $('#i_' + id).val();
        checkBarCodeRepetition($(this), -1, toInt(id, -1));
    });
    $("body").on('click', '.meta-checkbox', function () {
        var cnt = $(this).attr("data-cnt");
        var res = "";
        $("#mv_" + cnt).parent().find('input[type="checkbox"]').each(function (i, check) {
            if ($(check).attr("checked") === 'checked') {
                res = res + $(check).val() + ",";
            }
        });
        res = res.slice(0, -1);
        $("#mv_" + cnt).val(res);
    });
    function metaValueAutoComplete(id, valueId) {
        var url = 'get.aspx?op=Auto&table=MetaSpecificationValue&qd=metaspecificationvalueauto&more=' + encodeURIComponent("MetaID=" + id) + appendTime();
        var res = getRowtable(url);
        var metavalueoptions = "<option value=''></option>";
        if (res && res.length > 0) {
            for (var i = 0; i < res.length - 1; i++) {
                if (res[i][0] === valueId) {
                    metavalueoptions += "<option value='" + res[i][0] + "' selected>" + res[i][1] + "</option>";
                } else {
                    metavalueoptions += "<option value='" + res[i][0] + "'>" + res[i][1] + "</option>";
                }
            }
        }
        return metavalueoptions;
    }
    function metaValueCheckBox(id, valueId, cnt) {
        var url = 'get.aspx?op=Auto&table=MetaSpecificationValue&qd=metaspecificationvalueauto&more=' + encodeURIComponent("MetaID=" + id) + appendTime();
        var res = getRowtable(url);
        var metavaluechecks = "";
        if (res && res.length > 0) {
            for (var i = 0; i < res.length - 1; i++) {
                if (valueId.includes(res[i][0])) {
                    metavaluechecks += '<label class="form-check form-check-inline"><input class="form-check-input meta-checkbox" type="checkbox" value="' + res[i][0] + '" data-cnt="' + cnt + '" checked><label class="form-check-label">' + res[i][1] + '</label></label>';
                } else {
                    metavaluechecks += '<label class="form-check form-check-inline"><input class="form-check-input meta-checkbox" type="checkbox" value="' + res[i][0] + '" data-cnt="' + cnt + '"><label class="form-check-label">' + res[i][1] + '</label></label>';
                }
            }
        }
        return metavaluechecks;
    }
    $("#searchFromTax").click(function () {
        var _url = 'get.aspx?op=GetHtml&table=Service&qd=service&view=searchtaxservice&id=-1' + appendTime();
        function showcallback(v, m, f) {
            if (v == 'Choose') {
                $("#ServiceTaxTitle").val(f.TaxTitle);
                $('#ServiceTaxCode').val(f.TaxCode);
                $('#ServiceTaxVat').val(f.TaxVat);
                // ذخیره آخرین مقدار انتخابی برای جلوگیری از پاک شدن ناخواسته
                $('#ServiceTaxCode').data('last-tax', f.TaxCode);
                $('#ServiceTaxVat').data('last-tax-vat', f.TaxVat);
            }
            return true;
        }
        var btns = {};
        btns[Lang.Choose] = "Choose";
        btns[Lang.Close] = "Cancel";
        showPopup(_url, showcallback, btns);
    });

    // اگر به‌صورت اتفاقی خالی شد، مقدار آخر انتخاب‌شده را برگردان
    $('#ServiceTaxCode').on('blur', function () {
        if (!$(this).val()) {
            var keep = $(this).data('last-tax');
            if (keep) $(this).val(keep);
        }
    });
    $('#ServiceTaxVat').on('blur', function () {
        if (!$(this).val()) {
            var keep = $(this).data('last-tax-vat');
            if (keep) $(this).val(keep);
        }
    });
    $('#newServiceType').click(function () {
        var serviceId = _Context.id;
        function _showcallback(v, m, f) {
            if (v == 'OK') {
                newShowcallback(v, m, f, 'servicetypeupdate', 'servicetypeinsert', "ServiceType", '#detailFormServiceType', function () { });
                if (!_Context.success)
                    return false;
                $('#ServiceTypeID').val(_Context.resultID);
                var title = f.Title;
                if (f.Parent != '')
                {
                    title = f.Parent + '-' + f.Title;
                }
                $('#ServiceTypeName').val(title);
                $('#ServiceTypeName').attr('title', title);
            }
            _Context.id = serviceId;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=servicetype&qd=servicetype&id=-1' + appendTime();
        showPopup(_url, _showcallback, getButtons());
    });
    $('#newUnit').click(function () {
        var unitId = _Context.id;
        function _showcallback(v, m, f) {
            if (v == 'OK') {
                newShowcallback(v, m, f, 'enumupdate', 'enuminsert', "Units", '#detailFormEnum', function () { });
                if (!_Context.success)
                    return false;
                $('#UnitID').val(_Context.resultID);
                $('#UnitName').val(f.Title);
            }
            _Context.id = unitId;
            _Context.title = oldtitle;
            $('.popupTitle').html(_Context.title);
        }
        _Context.id = -1;
        var oldtitle = _Context.title;
        _Context.title = Lang.MeasurementValue;
        var _url = 'get.aspx?op=GetHtml&table=Units&qd=enum&id=-1' + appendTime();
        showPopup(_url, _showcallback, getButtons());
    });

    $('#GetServiceInfoFromTTAC').click(function () {
        var ircCode = $('#IrcCode').val();
        if (ircCode != '' && $.isNumeric(ircCode)) {
            $.ajax({
                url: "service.asmx/getDrugInfo?ircCode=" + ircCode,
                type: 'GET',
                async: false,
                success: function (result)
                {
                    if (result == "" || result == null) {
                        Growl.Error(Lang.NoInfoForTheIrc, 3000);
                        return;
                    }
                    else {
                        var info = JSON.parse(result);
                        if (info.latin_brand_name != 'NaN')
                            $('#Title').val(info.latin_brand_name + ' _ ' + info.latin_supplier_name);
                        if (info.brand_name != 'NaN')
                            $('#Title2').val(info.brand_name + ' _ ' + info.supplier_name);
                        if (info.gtin_code != 'NaN')
                            $('#BarCode').val((info.gtin_code).toString().replace('.0', ''));
                        if (info.generic_code != 'NaN') {
                            var genCode = info.generic_code.replace('.0', '');
                        while (genCode.length < 5)
                            genCode = '0' + genCode;
                            $('#GenericCode').val(genCode);
                        
                    }
                    if (info.consumer_price != 'NaN')
                        $('#psp_0, #sp_0').val(numberWithCommas(info.consumer_price))
                        Growl.Notice(Lang.Success, 3000);
                        return;
                    }
                },
                error: function ()
                {
                    Growl.Error(Lang.PosIsBusy, 3000);
                }
            });
        } else
        {
            Growl.Error(Lang.PleaseEnterIrcCode, 3000)
        }
    });

    $('#GetServiceInfoFromTTAC_Barcode').click(function() {
        var barcode = $('#BarCode').val();
        if (barcode != '' && $.isNumeric(barcode)) {
            $.ajax({
                url: "service.asmx/getDrugInfo_Barcode?barcode=" + barcode,
                type: 'GET',
                async: false,
                success: function (result) {
                    if (result == "" || result == null) {
                        Growl.Error(Lang.NoInfoForTheIrc, 3000);
                        return;
                    }
                    else {
                        var info = JSON.parse(result);
                        if (info.latin_brand_name != 'NaN')
                            $('#Title').val(info.latin_brand_name);
                        if (info.latin_brand_name != 'NaN')
                            $('#Title2').val(info.brand_name);
                        if (info.generic_code != 'NaN') {
                            var genCode = info.generic_code.replace('.0', '');
                        while (genCode.length < 5)
                                genCode = '0' + genCode;                       
                            $('#GenericCode').val(genCode);
                        }
                        if (info.consumer_price != 'NaN')
                        $('#psp_0, #sp_0').val(numberWithCommas(info.consumer_price))
                        Growl.Notice(Lang.Success, 3000);
                        return;
                    }
                },
                error: function () {
                    Growl.Error(Lang.PosIsBusy, 3000);
                }
            });
        } else {
            Growl.Error(Lang.PleaseEnterIrcCode, 3000)
        }
    });


    $('#SelServiceType').click(function () {
        var _url = 'get.aspx?op=GetHtml&table=ServiceType&view=servicetypeselect' + appendTime();
        var btns = {};
        btns[Lang.Cancel] = "_CANCEL_";
        showPopup(_url, function (v, m, f) {
            if (f.SServiceTypeID != '') {
                $('#ServiceTypeName').val(f.SServiceTypeTitle);
                $('#ServiceTypeName').attr('title', f.SServiceTypeTitle);
                $('#ServiceTypeID').val(f.SServiceTypeID);
                $('#ServiceTypeName').focus();
            }
            // In the shown popup, we unbind the up/down keys, so we need to re-bind them here!
        }, btns);
    });

    showChangedPriceLog();

    $(".ProfitPercent").on("input", function () {
        let freeBase = toFloat($(".FreeBase").val().replace(",", ""), 0);
        if (!$(this).val() || $(this).val() == 0) {
            $("#psp_0").attr('readonly', false);
            $.ajax({
                url: "service.asmx/GetReport?table=ServicePrice&qd=getCurrentSalePrice&ServiceID=" + mID,
                type: 'GET',
                async: false,
                success: function (result) {
                    var data = JSON.parse(result);
                    if (data.length > 0) {
                        if (data[0].PricingSalePrice)
                            $(".pricingsaleprice").val(numberWithCommasOrNull(Math.round(data[0].PricingSalePrice), _Context.decimalPoints));
                        else
                            $(".pricingsaleprice").val(numberWithCommasOrNull(currentPricingSalePrice));
                    }
                },
                error: function () {

                }
            });
        } else {
            $("#psp_0").attr('readonly', true);
            $(".pricingsaleprice").val(numberWithCommasOrNull(Math.round(freeBase + (freeBase * $(this).val() / 100)), _Context.decimalPoints));
        }
    });

    $(".pricingsaleprice").focusout(function () {
        if (!$(this).val() || $(this).val() == 0) {
            $.ajax({
                url: "service.asmx/GetReport?table=ServicePrice&qd=getCurrentSalePrice&ServiceID=" + mID,
                type: 'GET',
                async: false,
                success: function (result) {
                    var data = JSON.parse(result);
                    if (data.length > 0) {
                        if (data[0].PricingSalePrice)
                            $(".pricingsaleprice").val(numberWithCommasOrNull(Math.round(data[0].PricingSalePrice), _Context.decimalPoints));
                        else
                            $(".pricingsaleprice").val(numberWithCommasOrNull(currentPricingSalePrice));
                    }
                },
                error: function () {

                }
            });
        }
    });

    if (!_Context.isStoreUser) {
        checkAccessSubFrom(['stores,service'], $("#subDetailForm"));
    }

    $('.minstock').on('input', function () {
        var newValue = $(this).val();
        var id13Value = $(this).closest('tr').find('input[name="ID13"]').val();
        $('.minstock').each(function () {
            var currentId13Value = $(this).closest('tr').find('input[name="ID13"]').val();
            if (currentId13Value === id13Value) {
                $(this).val(newValue);
            }
        });
    });

    $('.maxstock').on('input', function () {
        var newValue = $(this).val();
        var id13Value = $(this).closest('tr').find('input[name="ID13"]').val();
        $('.maxstock').each(function () {
            var currentId13Value = $(this).closest('tr').find('input[name="ID13"]').val();
            if (currentId13Value === id13Value) {
                $(this).val(newValue);
            }
        });
    });

    $('.orderpoint').on('input', function () {
        var newValue = $(this).val();
        var id13Value = $(this).closest('tr').find('input[name="ID13"]').val();
        $('.orderpoint').each(function () {
            var currentId13Value = $(this).closest('tr').find('input[name="ID13"]').val();
            if (currentId13Value === id13Value) {
                $(this).val(newValue);
            }
        });
    });

    $('.storelayoutname').on('input', function () {
        var newValue = $(this).val();
        var id13Value = $(this).closest('tr').find('input[name="ID13"]').val();
        $('.storelayoutname').each(function () {
            var currentId13Value = $(this).closest('tr').find('input[name="ID13"]').val();
            if (currentId13Value === id13Value) {
                $(this).val(newValue);
            }
        });
    });
}
