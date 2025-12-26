/*
1402-05-31: file created
*/
function view_exchangebetweentopic() {
    makeChosen();
    // ------------------------------
    // startup code
    // -----------------------------
    var id = toInt($('#ID').val(), 0);
    dateSelect('.dateSelect');
    if (id <= 0) {
        $('#Date').val(_Context.today);
        setDefaultByTitle('TreePath', 'settingtreesauto', '#SourceTreepathName', '#SourceTreepath', 'FundTreePath');
        setDefaultByTitle('TreePath', 'settingtreesauto', '#DestinationTreepathName', '#DestinationTreepath', 'FundTreePath');
        $('#Status').attr('v', '1');
    }
    setChecked("#Status");

    var streepath = $('#SourceTreepath').val();
    if (streepath != '') {
        loadTopicMonetaryBalance(streepath, '.sourcetopicbalance');
    }
    var dtreepath = $('#DestinationTreepath').val();
    if (dtreepath != '') {
        loadTopicMonetaryBalance(dtreepath, '.destinationtopicbalance');
    }

    autoComplete('MonetaryUnit', 'enumauto', "#SourceMonetaryName", "#SourceMonetaryUnitID"
        , function (e, data) {
            $('#SourceMonetaryUnitID').val(data[0]);
            $('#DestinationMonetaryUnitID').val(data[0]);
            $('#DestinationMonetaryName').val(data[1]);
        });
    autoComplete('MonetaryUnit', 'enumauto', "#DestinationMonetaryName", "#DestinationMonetaryUnitID");

    autoCompleteTreePath('#SourceTreepathName', '#SourceTreepath', '#SrcTreePath', 'treesauto'
        , function (e, data) {
            $('#SourceTreepath').val(data[0]);
            loadTopicMonetaryBalance(data[0], '.sourcetopicbalance');
        }
    );
    autoCompleteTreePath('#DestinationTreepathName', '#DestinationTreepath', '#DestTreePath', 'treesauto'
        , function (e, data) {
            $('#DestinationTreepath').val(data[0]);
            loadTopicMonetaryBalance(data[0], '.destinationtopicbalance');
        }
    );


    function calcTotalAmount() {
        var sourceAmount = toFloat($('#SourceAmount').val(), 0);
        var exchangeRate = toFloat($('#SourceExchangeRate').val(), 1);
        if (exchangeRate == 0) {
            $('#DestinationMonetaryUnitID').val($('#SourceMonetaryUnitID').val());
            $('#DestinationMonetaryName').val($('#SourceMonetaryName').val());
            exchangeRate = 1;

        }


        var destinationCommission = toFloat($('#DestinationCommission').val(), 0);
        var destinationIntermediaryCommission = toFloat($('#DestinationIntermediaryCommission').val(), 0);

        if (destinationCommission > 0) {
            $('#SourceCommission').val(numberWithCommas(Math.round(destinationCommission * exchangeRate)))
        }
        if (destinationIntermediaryCommission > 0) {
            $('#SourceIntermediaryCommission').val(numberWithCommas(Math.round(destinationIntermediaryCommission * exchangeRate)))
        }

        var sourceCommission = toFloat($('#SourceCommission').val(), 0);
        var sourceIntermediaryCommission = toFloat($('#SourceIntermediaryCommission').val(), 0);

        $('#SourceCommissionRemain').val(numberWithCommas(toMonetary(Math.round(sourceCommission - sourceIntermediaryCommission))));
        $('#DestinationCommissionRemain').val(numberWithCommas(toMonetary(Math.round(destinationCommission - destinationIntermediaryCommission))));

        $('#SourceTotalAmount').val(numberWithCommas(toMonetary(Math.round(sourceAmount))));

        $('#DestinationAmount').val(numberWithCommas(toMonetary(Math.round((sourceAmount) / exchangeRate))));

        $('#DestinationTotalAmount').val(numberWithCommas(Math.round((sourceAmount - sourceCommission) / exchangeRate)));
    }

    $('.sourceamount, .sourcecommission, .sourceintermediarycommission, .sourceexchangerate, .destinationamount, .destinationcommission, .destinationintermediarycommission').blur(calcTotalAmount);

    calcTotalAmount();
    insertValidation();
    commaInputs();

}