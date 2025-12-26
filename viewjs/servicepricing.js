function view_servicepricing() {
    function handlePrice() {
        var _autourl = 'get.aspx?op=Auto&table=SaleType&qd=allsaletypes' + appendTime();
        var saleTypes = getServerRows(_autourl);
        if (saleTypes) {
            var head = "<thead><tr class='th'>";
            head += "<th class='width-150  align-center'><Label>" + Lang.Service + "</Label><input  type='text' id='sfilter' placeholder='filter' /></th>";
            head += "<th class='width-90  align-center buyprice'><Label>" + Lang.BuyPrice + "</Label></th>";
            head += "<th class='width-90  align-center'><Label>" + Lang.SalePrice + "</Label></th>";
            for (var i = 0; i < saleTypes.length - 1; i++) {
                head += "<th class='width-90  align-center'>";
                head += "<Label>" + saleTypes[i];
                head += "</Label>";
                head += "</th>";
            }
            head += '</tr></thead><tbody">';
            $('#tablePrice').append(head);
        }

        var cnt = 1;
        function addPrice(node) {
            var serviceName = getNodeVal(node, "ServiceName");
            var row = '<tr>';
            row += '<td class="align-center">' + serviceName + '</td>';
            row += '<td class="align-center buyprice"><input type="text" name="BuyPrice" readonly="readonly" value="' + getNodeVal(node, "BuyPrice") + '" class=" buyprice monetary form-control align-center input-sm" /></td>';
            row += '<td class="align-center"><input type="text" name="SalePrice" readonly="readonly" value="' + getNodeVal(node, "SalePrice") + '" class="monetary form-control align-center input-sm" /></td>';
            for (var j = 1; j <= saleTypes.length - 1; j++) {
                $('#HiddenInputs').append('<input type="hidden" id="spid' + cnt + '"  name="ServicePriceID" title="' + serviceName + '" value="' + getNodeVal(node, "ServicePriceID" + j) + '" class="input-sm" />');
                $('#HiddenInputs').append('<input type="hidden" id="stid' + cnt + '"  name="SaleTypeID" value="' + getNodeVal(node, "SaleTypeID" + j) + '" class="input-sm" /><br/>');
                row += '<td class="align-center">'
                    + '<input type="text" name="Price" value="' + getNodeVal(node, "Price" + j) + '" class="monetary Price validate[custom[integer]] form-control align-center input-sm col-xs-11" /><Lable><a id="l' + cnt + '" class="link" href="#" title="' + Lang.Records + '">::</a></Lable></td>';
                cnt++;
            }
            row += '</tr>';
            return row; //.replace(/\.0000/g, '');
        }
        fillTable("get.aspx?op=GetXml&qd=purchaseservicepricing&Date=" + $('#ReceiptDate').val() + '&PurchaseID=' + $("#PurchaseID").val() + '&ServicePriceID=' + $("#SPriceID").val(), '#tablePrice', addPrice);
        $('#tablePrice').append('</tbody>');

        $('#sfilter').keyup(function () {
            var w = $('#sfilter').val();
            $('#tablePrice tr').each(function (index) {
                if (index > 0)
                    if (w == '' || $(this).html().toLowerCase().indexOf(w.toLowerCase()) > 0)
                        $(this).removeClass('hidden');
                    else
                        $(this).addClass('hidden');
            });
        });

    }
    function putComma() {
        $('.monetary').keyup(function () {
            $(this).val(numberWithCommasAllowDP(stripCommas($(this).val())));
        });
    }
    function takeComma() {
        $('.monetary').each(function () {
            $(this).val(fromMonetary($(this).val().replace(/\,/g, '')));
        });
    }
    function insertDefaultComma() {
        $('.monetary').each(function () {
            $(this).val(numberWithCommas(toMonetary($(this).val())));
            if ($(this).val() == 0) {
                $(this).val('');
            }
        });
    }
    $(function () {
        handlePrice();
        tabify();
        $('.link').click(function () {
            var id = $(this).attr('id').substring(1, $(this).attr('id').length);
            var servicePriceID = $('#spid' + id).val();
            var saleTypeID = $('#stid' + id).val();
            var sName = $('#spid' + id).attr('title');
            var th = $('#tablePrice th').eq($(this).parent().parent().index());
            var saleTypeName = th.text();
            var _url = 'get.aspx?op=GetHtml&table=SaleTypeItem&view=servicepriceinformation&ServicePriceID=' + servicePriceID + '&STypeID=' + saleTypeID + '&ServiceName=' + sName + '&SaleTypeName=' + saleTypeName + appendTime();
            showPopup(_url, function (v, m, f) {
                return true;
            }, getCloseButtons());
        });
        insertDefaultComma();
        putComma();
    });
}