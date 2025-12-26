<%@ page title="" language="C#" masterpagefile="MasterPage.master" autoeventwireup="true" inherits="servicepricing, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
  

</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <input type="hidden" runat="server" id="mMsg" class="mMsg" />
    <div>
        <div id='tabPrice' class='tab_content'>
            <div class="row">
                <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                    <div class="form-group">
                        <label for='Date' class="datelable left-aligned-label col-xs-12 col-sm-4"></label>
                        <div class="col-xs-12 col-sm-8 form-col-without-padding">
                            <input type="text" id="Date" name="Date" runat="server" class='date dateSelect form-control input-sm' />
                        </div>
                    </div>
                </div>
                <asp:Panel ID="panelServiceGroup" CssClass="col-xs-12 col-sm-6 col-md-6 col-lg-5 form-group-container" runat="server">
                    <div class="form-group">
                        <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Service</asp:Label>
                        <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                            <asp:DropDownList ID="mServiceGroup" runat="server" CssClass="chosen-select chosen-rtl" />
                        </div>
                    </div>
                </asp:Panel>
<%--                <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                    <div class="form-group">
                        <label for='Show' class="col-xs-12 col-sm-4"></label>
                        <div class="col-xs-12 col-sm-8 form-col-without-padding">
                            <%--<input type="Button" ID="Show" class="btn btn-primary show" />
                        </div>
                    </div>
                </div>--%>
                <div class="col-xs-12 col-sm-12 col-md-4 col-lg-4 form-group-container">
                    <div class="form-group">
                        <div class="col-xs-12 col-sm-8 form-col-without-padding">
                            <asp:Button runat="server" ID="doSavePrice1" OnClick="doSavePrice_Click" style="height: 35px" Text="Lang.Save" CssClass="btn btn-primary doSavePrice" />
                            <input type="Button" ID="Print" class="btn btn-primary print" style="height: 35px" />
                            <a href="#" onClick ="$('#tablePrice').tableExport({type:'excel',escape:'false'});" class="btn btn-primary" style="height: 35px">XLS</a>
                            <input type="Button" ID="PercentagePricing" onclick="showPercentagePricingForm()" class="btn btn-primary print" style="height: 35px">
                        </div>
                    </div>
                </div>
            </div>
            <br />
             <br />
            <div id="HiddenInputs" class="display-none">
            </div>
            <table id="tablePrice" class="table-with-border awesome-table" >
            </table>
            <br />
            <div class="align-center display-none">
                <asp:Button runat="server" ID="doSavePrice" OnClick="doSavePrice_Click" Text="Lang.Save" CssClass="btn btn-primary doSavePrice" />
                <!--<asp:Button runat="server" ID="doUpdate" Text="Lang.Update (F3)" CssClass="btn btn-primary doUpdate" />-->
            </div>
        </div>
      </div>
      <script type="text/javascript" src="js/jsexport/tableExport.js"></script>
      <script type="text/javascript" src="js/jsexport/jquery.base64.js"></script>
      <script type="text/javascript" src="js/jsexport/html2canvas.js"></script>
      <script type="text/javascript" src="js/jsexport/sprintf.js"></script>
      <script type="text/javascript" src="js/jsexport/jspdf.js"></script>
      <script type="text/javascript" src="js/jsexport/base64.js"></script>
    <script>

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
            fillTable("get.aspx?op=GetXml&qd=allservicepricing&Date=" + $('.date').val() + '&ServiceTypeID=' + $("#<%=mServiceGroup.ClientID %>").val(), '#tablePrice', addPrice);
            $('#tablePrice').append('</tbody>');
            cnt = 1;
            $('.doSavePrice, .doSavePrice1').click(function () {
                takeComma();
            });
            //$('.doUpdate, .doUpdate1').click(function () {
            //    takeComma();
            //});
            $('#sfilter').keyup(function () {
                var w = $('#sfilter').val();
                $('#tablePrice tr').each(function (index) {
                    if (index > 0)
                        if (w == '' || $(this).html().indexOf(w) > 0)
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
        $(function () {
           // $('#filter').attr('class', 'display-none');
            $('#Print').attr('value', Lang.Print);
            $('#Print').click(function () {
                $('#sfilter').hide();
                var head = Lang.ServicePricing;
                printTable('#tablePrice', '', head);
                $('#sfilter').show();
            });

            //key("f2", function () {
            //    $('.doSavePrice, .doSavePrice1').click();
            //});

            //key("f3", function () {
            //    $('.doUpdate, .doUpdate1').click();
            //});

            $('.sidebar').addClass('collapsed');
            tabify();
            dateSelect('.dateSelect');
            $('#Show').val(Lang.Display);
            $('.datelable').text(Lang.Date);

            handlePrice();

            function reload() {
                $("#tablePrice").empty();
                $('#HiddenInputs').empty();
                handlePrice();
                putComma();
                insertDefaultComma();
                Growl.Notice(Lang.Success, 3000);
            };

            var currentDate = $("#<%=Date.ClientID %>").val();
            $("#<%=Date.ClientID %>").blur(function () {
                var newDate = $(this).val();
                if (newDate !== currentDate) {
                    currentDate = newDate;
                    reload();
                }
            });

            $('.link').click(function() {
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

            $('#Show').click(function () {
                reload();
            });
            $("#<%=mServiceGroup.ClientID %>")
                .change(function () {
                    reload();
                });

            function insertDefaultComma() {
                $('.monetary').each(function () {
                    $(this).val(numberWithCommas(toMonetary($(this).val())));
                    if ($(this).val() == 0) {
                        $(this).val('');
                    }
                });
            }

            //alert(numberWithCommas(toMonetary(60)));

            insertDefaultComma();
            putComma();
            var msg = $('.mMsg').val();
            if (msg)
                Growl.Notice(msg);
        });
        $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
            makeChosen();
        });
        function showPercentagePricingForm() {
            if (!hasAccess('', 'sales', 'servicepricing')) {
                Growl.Error(Lang.AccessToThisPageIsProhibited, 2500)
                return;
            }
            var btns = {};
            btns[Lang.OK] = 'OK';
            btns[Lang.Close] = 'Cancel';
            btns[Lang.Restore] = 'Restore';
            var _url = 'get.aspx?op=GetHtml&table=ServicePrice&view=percentagepricing' + appendTime();
            showPopup(_url, function (v, m, f) {
                $("#Message").html('');
                if (v == 'Cancel') {
                    somethingChanged = false;
                    return true;
                }
                if (v == 'Restore') {
                    doConfirm(function () {
                        $.ajax({
                            url: "service.asmx/GetReport?table=ServicePrice&qd=restoreservicepricebypercentage&GroupingMemberCode=" + f.GroupingMemberCode + "&ServiceTypeCode=" + f.ServiceTypeCode + "&UserID=" + _Context.userID,
                            type: 'GET',
                            async: false,
                            success: function () {
                                $("#Message").html(
                                    Lang.RestorePreviousPriceSuccessful + '. ' +
                                    '<a href="list.aspx?table=Service&view=changedserviceprice" class="error-title" target="_blank">' + Lang.ShowAllChangedPrice + '</a>');
                            },
                            error: ajaxError
                        });
                    }, Lang.CommoditiesWhosePricesChangeedWillRestore + '<br/>' + Lang.ConfirmQuestion);
                    return false;
                }
                if (!f.ServiceTypeCode && !f.GroupingMemberCode) {
                    alert(Lang.PleaseSelectGroup);
                    return false;
                }
                if (toFloat(f.Percentage, 0) <= 0) {
                    alert(Lang.PleaseEnterPositivepercentage);
                    return false;
                }
                $.ajax({
                    url: "service.asmx/GetReport?table=ServicePrice&qd=getservicecountbygrouptype&GroupingMemberCode=" + f.GroupingMemberCode + "&ServiceTypeCode=" + f.ServiceTypeCode,
                    type: 'GET',
                    async: false,
                    success: function (result) {
                        var count = JSON.parse(result)[0].Count;
                        doConfirm(function () {
                            $.ajax({
                                url: "service.asmx/GetReport?table=ServicePrice&qd=updateservicepricebypercentage&GroupingMemberCode=" + f.GroupingMemberCode + "&ServiceTypeCode=" + f.ServiceTypeCode + "&Percentage=" + f.Percentage + "&UserID=" + _Context.userID,
                                type: 'GET',
                                async: false,
                                success: function () {
                                    $("#Message").html(
                                        Lang.PriceUpdateSuccessful + '. ' +
                                        Lang.NumServices + ': ' + count + ' ' + 
                                        '<a href="list.aspx?table=Service&view=changedserviceprice" class="error-title" target="_blank">' + Lang.ShowAllChangedPrice + '</a>');
                                },
                                error: ajaxError
                            });
                        }, Lang.NumberOfCommoditiesWhosePricesWillChange + ': ' + count + '<br/>' + Lang.ConfirmQuestion);
                    },
                    error: ajaxError
                });
                return false;
            }, btns);
        }

        $(document).ready(function () {
            $('#PercentagePricing').attr('value', Lang.PercentagePricing);
        });

    </script>
</asp:Content>
