/*
1402-05-31: file created
*/
function view_exchangebetweencustomer() {
    makeChosen();
    // ------------------------------
    // startup code
    // -----------------------------
    var id = toInt($('#ID').val(), 0);
    dateSelect('.dateSelect');
    if (id <= 0) {
        $('#Date').val(_Context.today);
        $('#Status').attr('v', '1');
    }
    setChecked("#Status");
    var spid = toInt($('#SourcePersonID').val(), 0);
    if (spid > 0) {
        loadPersonMonetaryBalance(spid,'.sourcepersonbalance');
    }
    var dpid = toInt($('#DestinationPersonID').val(), 0);
    if (dpid > 0) {
        loadPersonMonetaryBalance(dpid, '.destinationpersonbalance');
    }

    autoComplete('MonetaryUnit', 'enumauto', "#SourceMonetaryName", "#SourceMonetaryUnitID"
        , function (e, data) {
            $('#SourceMonetaryUnitID').val(data[0]);
            $('#DestinationMonetaryUnitID').val(data[0]);
            $('#DestinationMonetaryName').val(data[1]);
        });
    autoComplete('MonetaryUnit', 'enumauto', "#DestinationMonetaryName", "#DestinationMonetaryUnitID");
    autoComplete('Personnel', 'personnelselectauto', '#DestinationPersonName', '#DestinationPersonID'
        , function (event, data, formatted) {
            $('#DestinationPersonID').val(data[0]);
            loadPersonMonetaryBalance(data[0], '.destinationpersonbalance');
        }
        , function (data, i, n, value) {
            $('#DestinationPersonID').val('');
            return formatPersonnelItem(data, null, false);
        });

    autoComplete('Personnel', 'personnelselectauto', '#SourcePersonName', '#SourcePersonID'
        , function (event, data, formatted) {
            $('#SourcePersonID').val(data[0]);
            loadPersonMonetaryBalance(data[0], '.sourcepersonbalance');
        }
        , function (data, i, n, value) {
            $('#SourcePersonID').val('');
            return formatPersonnelItem(data, null, false);
        });

    $('#NewPerson2').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
                if (!_Context.success)
                    return false;
                $('#DestinationPersonName').val(f.Name + ' ' + f.Surname);
                $('#DestinationPersonID').val(_Context.resultID);
                loadPersonMonetaryBalance(_Context.resultID, '.destinationpersonbalance');
            }
            _Context.id = oldID;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=Personnel&id=-1&view=person' + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

    $('#NewPerson').click(function () {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
                if (!_Context.success)
                    return false;
                $('#SourcePersonName').val(f.Name + ' ' + f.Surname);
                $('#SourcePersonID').val(_Context.resultID);
                loadPersonMonetaryBalance(_Context.resultID, '.sourcepersonbalance');
            }
            _Context.id = oldID;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=Personnel&id=-1&view=person' + appendTime();
        showPopup(_url, showcallback, getButtons());
    });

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

        $('#SourceTotalAmount').val(numberWithCommas(toMonetary(Math.round(sourceAmount + sourceCommission))));

        $('#DestinationAmount').val(numberWithCommas(toMonetary(Math.round((sourceAmount) / exchangeRate))));

        $('#DestinationTotalAmount').val(numberWithCommas(Math.round((sourceAmount + sourceIntermediaryCommission) / exchangeRate)));
    }

    $('.sourceamount, .sourcecommission, .sourceintermediarycommission, .sourceexchangerate, .destinationamount, .destinationcommission, .destinationintermediarycommission').blur(calcTotalAmount);

    calcTotalAmount();
    insertValidation();
    commaInputs();
}