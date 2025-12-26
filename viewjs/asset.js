/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
95-12-27: file created
*/
function view_asset() {
    makeChosen();
    // ------------------------------
    // startup code
    // -----------------------------
    var mId = toInt($('#ID').val(), -1);
    if (mId > 0) {
        $('#AssetTreePathName, #AssetSumTreePathName, #CostTreePathName').addClass('validate[required]');
    } else {
        $('#Title').focus();
    }
    dateSelect('.dateSelect');
    autoComplete('Ward', 'orgunitauto', "#SeatingName", "#SeatingID");
    autoComplete('AssetLevel', 'assetlevelauto', "#AssetLevelName", "#AssetLevelID");
    autoCompleteTreePath('#AssetTreePathName', '#AssetTreePath', '#AssetSel');
    autoCompleteTreePath('#AssetSumTreePathName', '#AssetSumTreePath', '#AssetSumSel');
    autoCompleteTreePath('#CostTreePathName', '#CostTreePath', '#CostSel');
    autoCompleteTreePath('#ProfitTreePathName', '#ProfitTreePath', '#ProfitSel');
    autoCompleteTreePath('#PrePaymentInsuranceTreePathName', '#PrePaymentInsuranceTreePath', '#PrePaymentInsuranceSel');
    autoCompleteTreePath('#InsuranceCostTreePathName', '#InsuranceCostTreePath', '#InsuranceCostSel');
    autoCompleteTreePath('#DueTreePathName', '#DueTreePath', '#DueTreeSel');
    //autoComplete('AssetGroup', 'assetgroupauto', '#AssetGroupName', '#AssetGroupID', null);
    autoComplete('DecayRule', 'enumauto1', "#DecayRuleName", "#DecayRuleID");
    autoComplete('Ward', 'assetwardauto', '#WardName', '#WardID', null);
    
    setValue('#PurchaseType');
    var purchaseType = toInt($("#PurchaseType").val(), -1);
    if (purchaseType === 0) {
        $(".directpurchase").show();
        $(".purchasefromstore").hide();
    }
    if (purchaseType === 1) {
        $(".purchasefromstore").show();
        $(".directpurchase").hide();
    }
    $("#PurchaseType")
        .change(function() {
            var val = toInt($(this).val(), -1);
            if (val === 0) {
                $(".purchasefromstore").hide();
                $(".directpurchase").show();
            }
            if (val === 1) {
                $(".purchasefromstore").show();
                $(".directpurchase").hide();
            }
        });

    $('#selectItems').click(function () {
        var _url = 'get.aspx?op=GetHtml&table=StoreDraft&view=storedraftassetselect' + appendTime();
        var btns = {};
        btns[Lang.Cancel] = "_CANCEL_";
        btns[Lang.OK] = "OK";
        showPopup(_url, function (v, m, f) {
            if (v == "OK") {

                var amount = toFloat(_Context.selectResult[0].UnitCurrencyConverter, 0) *
                    toFloat(_Context.selectResult[0].Num, 0);

                var price = amount * toFloat(_Context.selectResult[0].Price, 0);

                $('#Title').val(_Context.selectResult[0].StoreServiceName);
                $('#StoreDraftItemID').val(_Context.selectResult[0].StoreDraftItemID);
                $('#Amount').val(amount);
                $('#Price').val(numberWithCommas(price));
                $('#StoreDraftNo').val(f.SStoreDraftName);
            }
        }, btns);
    });

    $('#Price, #InstallationCost, #OtherCost')
        .blur(function() {
            calcFinalPrice();
        });
    calcFinalPrice();
    function calcFinalPrice() {
        var accumulatedDepreciationPrice = toFloat($('#AccumulatedDepreciationPrice').val(), 0);
        var price = toFloat($('#Price').val(), 0);
        var installationCost = toFloat($('#InstallationCost').val(), 0);
        var otherCost = toFloat($('#OtherCost').val(), 0);
        var totalPrice = price + installationCost + otherCost;
        $('#FinalPrice').val(numberWithCommas(totalPrice));
    }

    var amount = toFloat($('#Amount').val(), 0);
    if (amount <= 0) {
        $('#Amount').val(1);
    }
    insertValidation();
    commaInputs();
}