<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="servicepricingcitybase, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <input type="hidden" runat="server" id="mMsg" class="mMsg" />
    <div>
        <div id='tabPrice' class='tab_content'>
            <div class="row">
                <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                    <div class="form-group">
                        <label for='Date' class="datelable left-aligned-label col-xs-12 col-sm-4"></label>
                        <div class="col-xs-12 col-sm-8 form-col-without-padding">
                            <input type="text" ID="Date" name="Date" runat="server" class='date dateSelect form-control input-sm' />
                        </div>
                    </div>
                </div>
                <asp:Panel ID="panelPersonGroup" CssClass="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" runat="server">
                    <div class="form-group">
                        <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.City</asp:Label>
                        <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                            <asp:DropDownList ID="mPersonGroup" runat="server" CssClass="chosen-select chosen-rtl" />
                        </div>
                    </div>
                </asp:Panel>
                <asp:Panel ID="panelServiceGroup" CssClass="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container" runat="server">
                    <div class="form-group">
                        <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.ServiceType</asp:Label>
                        <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                            <asp:DropDownList ID="mServiceGroup" runat="server" CssClass="chosen-select chosen-rtl" />
                        </div>
                    </div>
                </asp:Panel>
                <div class="col-xs-12 col-sm-12 col-md-12 col-lg-12 form-group-container servicepricingbtndiv" align="center">
                    <div class="form-group">
                        <div class="col-xs-12 col-sm-12 form-col-without-padding">
                            <%--<input type="Button" ID="Show" class="btn btn-primary" />--%>
                            <asp:Button runat="server" ID="doSavePrice" OnClick="doSavePrice_Click" style="height: 35px" Text="Lang.Save (F2)" CssClass="btn btn-primary doSavePrice" />
                            <input type="Button" ID="Print" class="btn btn-primary print" />
                            <a href="#" onClick ="$('#tablePrice').tableExport({type:'excel',escape:'false'});" class="btn btn-primary">XLS</a>
                        </div>
                    </div>
                </div>
            </div>
            <div id="HiddenInputs" class="display-none">
            </div>
            <div id="grid-view-container">
            <table id="tablePrice" class="table-with-border awesome-table" >
            </table>
            </div>
            <br />
        </div>
      </div>
      <script type="text/javascript" src="js/jsexport/tableExport.js"></script>
      <script type="text/javascript" src="js/jsexport/jquery.base64.js"></script>
      <script type="text/javascript" src="js/jsexport/html2canvas.js"></script>
      <script type="text/javascript" src="js/jsexport/sprintf.js"></script>
      <script type="text/javascript" src="js/jsexport/jspdf.js"></script>
      <script type="text/javascript" src="js/jsexport/base64.js"></script>
    <script>
        
        function linkClick() {
            var id = $(this).attr('id').substring(1, $(this).attr('id').length);
            var servicePriceID = $('#spid' + id).val();
           // var saleTypeID = $('#stid' + id).val();
            var sName = $('#spid' + id).attr('title');
            var th = $('#tablePrice th').eq($(this).parent().parent().index());
            var saleTypeName = th.text();
            var _url = 'get.aspx?op=GetHtml&table=SaleTypeItem&view=servicepricecitybaseinformation&ServicePriceID=' + servicePriceID + '&CityGroupID=' + $("#<%=mPersonGroup.ClientID %>").val() + '&ServiceName=' + sName + '&SaleTypeName=' + saleTypeName + appendTime();
            showPopup(_url, function (v, m, f) {
            return true;
            }, getCloseButtons());
        };

        function handlePrice() {
            if (true) {
                var head = "<thead><tr class='th tableFixHead'>";
                head += "<th class='width-20  align-center'><Label>" + Lang.Row + "</Label></th>";
                head += "<th class='width-150  align-center'><Label>" + Lang.Service + "</Label><input  type='text' id='sfilter' placeholder='" + Lang.FFilter + "' /></th>";
                head += "<th class='width-90  align-center buyprice'><Label>" + Lang.BuyPrice + "</Label></th>";
                head += "<th class='width-90  align-center'><Label>" + Lang.SalePrice + "</Label></th>";
                head += "<th class='width-120  align-center'>";
                head += "<Label>" + Lang.PriceIn + ' ' + $('#<%=mPersonGroup.ClientID %> option:selected').text();
                head += "</Label>";
                head += "</th>";
                head += '</tr></thead><tbody">';
                $('#tablePrice').append(head);
            }

            var cnt = 1;
            function addPrice(node) {
                var serviceName = getNodeVal(node, "ServiceName");
                var row = '<tr>';
                row += '<td class="align-center">' + cnt + '</td>';
                row += '<td class="align-center">' + serviceName + '</td>';
                row += '<td class="align-center buyprice"><input type="text" name="BuyPrice" readonly="readonly" value="' + getNodeVal(node, "BuyPrice") + '" class=" buyprice monetary form-control align-center input-sm" /></td>';
                row += '<td class="align-center"><input type="text" name="SalePrice" readonly="readonly" value="' + getNodeVal(node, "SalePrice") + '" class="monetary form-control align-center input-sm" /></td>';
                $('#HiddenInputs').append('<input type="hidden" id="spid' + cnt + '"  name="ServicePriceID" title="' + serviceName + '" value="' + getNodeVal(node, "ServicePriceID") + '" class="input-sm" />');
                $('#HiddenInputs').append('<input type="hidden" id="stid' + cnt + '"  name="SaleTypeID" value="' + getNodeVal(node, "SaleTypeID") + '" class="input-sm" /><br/>');
                row += '<td class="align-center">'
                    + '<input type="text" name="Price" autocomplete="off" value="' + getNodeVal(node, "Price") + '" class="monetary Price validate[custom[integer]] form-control align-center input-sm col-xs-9" /><Lable><a id="l' + cnt + '" class="link" href="#">' + Lang.Records + '</a></Lable></td>';
                cnt++;
                row += '</tr>';
                return row; //.replace(/\.0000/g, '');
            }
            debugger;
   
            fillTable("get.aspx?op=GetXml&qd=allservicepricingcitybase&Date=" + $('.date').val() + '&PersonGroupID=' + $("#<%=mPersonGroup.ClientID %>").val()
                + '&ServiceGroupID=' + $("#<%=mServiceGroup.ClientID %>").val(), '#tablePrice', addPrice);
            $('#tablePrice').append('</tbody>');
            cnt = 1;
            $('.doSavePrice').click(function () {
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

            $('.link').click(linkClick);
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

            key("f2", function () {
                $('.doSavePrice').click();
                return false;
            });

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
                insertDefaultComma();
                putComma();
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

            $("#<%=mPersonGroup.ClientID %>, #<%=mServiceGroup.ClientID %>")
                .change(function() {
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
    </script>
</asp:Content>
