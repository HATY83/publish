/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
94-09-12: file created
*/
function view_assetlevel() {
    makeChosen();
    // ------------------------------
    // startup code
    // -----------------------------
    dateSelect('.dateSelect');
    //autoComplete('AssetLevel', 'enumauto1', "#AssetLevelName", "#AssetLevelID");
    //autoComplete('DecayRule', 'enumauto1', "#DecayRuleName", "#DecayRuleID");
    autoCompleteTreePath('#AssetLevelTreePathName', '#AssetLevelTreePath', '#AssetLevelSel', 'assetleveltreesauto');
    autoCompleteTreePath('#AssetLevelSumTreePathName', '#AssetLevelSumTreePath', '#AssetLevelSumSel', 'assetleveltreesauto');
    autoCompleteTreePath('#AssetLevelCostTreePathName', '#AssetLevelCostTreePath', '#AssetLevelCostSel', 'assetleveltreesauto');
    autoCompleteTreePath('#AssetLevelPrePaymentInsuranceTreePathName', '#AssetLevelPrePaymentInsuranceTreePath', '#AssetLevelPrePaymentInsuranceSel', 'assetleveltreesauto');
    autoCompleteTreePath('#AssetLevelInsuranceCostTreePathName', '#AssetLevelInsuranceCostTreePath', '#AssetLevelInsuranceCostSel', 'assetleveltreesauto');
    autoCompleteTreePath('#AssetLevelProfitTreePathName', '#AssetLevelProfitTreePath', '#AssetLevelProfitSel', 'assetleveltreesauto');
    insertValidation();
}