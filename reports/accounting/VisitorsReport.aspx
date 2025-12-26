<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="reports_accounting_VisitorsReport, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<%@ Register Src="~/controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>

<asp:content id="Content1" contentplaceholderid="head" runat="Server">
</asp:content>
<asp:content id="Content2" contentplaceholderid="cnt" runat="Server">
    <div id="bar">
    </div>

    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 form-group-container" hidden>
                <div class="form-group" visible="false">
                    <asp:Label ID="userLable" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.User</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mUsers" runat="server" CssClass="chosen-select chosen-rtl " />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm" ></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm" ></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-3">
                <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
            </div>
            <div class="col-xs-12 col-lg-3 form-group-container" hidden>
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Type</asp:Label>
                    <div class="col-xs-12 col-sm-7 form-col-without-padding">
                        <asp:DropDownList ID="mTypes" runat="server" CssClass="input-sm">
                            <asp:ListItem Value="-1" Text="" Selected="True"></asp:ListItem>
                            <asp:ListItem Value="0" Text="Lang.WFTTransfer"></asp:ListItem>
                            <asp:ListItem Value="1" Text="Lang.WFTRequest"></asp:ListItem>
                            <asp:ListItem Value="2" Text="Lang.Purchase"></asp:ListItem>
                            <asp:ListItem Value="3" Text="Lang.PurchaseRequest"></asp:ListItem>
                            <asp:ListItem Value="4" Text="Lang.WFTReturn"></asp:ListItem>
                            <asp:ListItem Value="5" Text="Lang.WFTRefuse"></asp:ListItem>
                            <asp:ListItem Value="6" Text="Lang.StoreDraft"></asp:ListItem>
                            <asp:ListItem Value="7" Text="Lang.BuildOrder"></asp:ListItem>
                            <asp:ListItem Value="8" Text="Lang.DocumentAccounting"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-5-top" hidden>
            <div class="col-md-8 col-lg-6 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>
            </div>
        </div>
    </div>

       <div class="container position-relative">
           <div class="loader-gif">
               <img src="../../img/spinner.gif" />
           </div>
            <ul class="nav nav-tabs">
                <li class="active" id="t1"><a id="SaleOfSeller" data-toggle="tab" href="#tab1"></a></li>
                <li id="t2" class="disableclick"><a id="SaleOfCity" data-toggle="tab" href="#tab2"></a></li>
                <li id="t3" class="disableclick"><a id="SaleOfCustomer" data-toggle="tab" href="#tab3"></a></li>
                <li id="t4" class="disableclick"><a id="StoreDrafts" data-toggle="tab" href="#tab4"></a></li>
                <li id="t5" class="disableclick"><a id="CommodityDetail" data-toggle="tab" href="#tab5"></a></li>
            </ul>
            <div class="tab-content">
                <div id="tab1" class="tab-pane fade in active">
                    <asp:Panel ID="gridPanel" runat="server" Visible="false">
                        <div class="row">
                            <div class="col-xs-12" id="grid-view-container">
                                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                                    AllowSorting="true" OnSorting="mGrid_Sorting" >
                                    <RowStyle HorizontalAlign="Center" />
<%--                                    <FooterStyle Font-Bold="true" ForeColor="#FFFFFF"
                                        BackColor="#444444" HorizontalAlign="Center"></FooterStyle>--%>
                                    <Columns>
                                        <asp:BoundField DataField="Cnt" HeaderText="Lang.Row" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="Code" HeaderText="Lang.SellerCode" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="VisitorName" HeaderText="Lang.SellerName" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="RawVolumetricSaleMonth" HeaderText="Lang.SalesNumber" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="VolumetricReturnMonth" HeaderText="Lang.ReturnedNumber" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="RealVolumetricSaleMonth" HeaderText="Lang.NetNumberSales" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="RawSaleMonth" HeaderText="Lang.SaleAmount1" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="ReturnMonth" HeaderText="Lang.ReturnPrice" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="RealSaleMonth" HeaderText="Lang.NetAmountSales" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="TotalSalePercent" HeaderText="درصد از کل فروش" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="TotalReturnPercent" HeaderText="درصد از کل برگشت" ItemStyle-CssClass="tl align-center" />
                                        <%--<asp:TemplateField HeaderText="Lang.SalesNumber">
                                            <ItemTemplate>
                                                <asp:Label ID="RawVolumetricSaleMonth" runat="server" Text='<%#Eval("RawVolumetricSaleMonth") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_ravs" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                        <%--<asp:BoundField DataField="RawVolumetricSaleMonth" HeaderText="تعداد فروش" ItemStyle-HorizontalAlign="Center" />--%>
                                   <%--     <asp:TemplateField HeaderText="Lang.ReturnedNumber">
                                            <ItemTemplate>
                                                <asp:Label ID="VolumetricReturnMonth" runat="server" Text='<%#Eval("VolumetricReturnMonth") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_vr" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                        <%--<asp:BoundField DataField="VolumetricReturnMonth" HeaderText="تعداد برگشتی" ItemStyle-HorizontalAlign="Center" />--%>
                           <%--             <asp:TemplateField HeaderText="Lang.NetNumberSales">
                                            <ItemTemplate>
                                                <asp:Label ID="RealVolumetricSaleMonth" runat="server" Text='<%#Eval("RealVolumetricSaleMonth") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_rlvs" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                        <%--<asp:BoundField DataField="RealVolumetricSaleMonth" HeaderText="تعداد خالص فروش" ItemStyle-HorizontalAlign="Center" />--%>
                                <%--        <asp:TemplateField HeaderText="Lang.SaleAmount1">
                                            <ItemTemplate>
                                                <asp:Label ID="RawSaleMonth" runat="server" Text='<%#Eval("RawSaleMonth") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_ras" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                        <%--<asp:BoundField DataField="RawSaleMonth" HeaderText="مبلغ فروش" ItemStyle-HorizontalAlign="Center" />--%>
                      <%--                  <asp:TemplateField HeaderText="Lang.ReturnPrice">
                                            <ItemTemplate>
                                                <asp:Label ID="ReturnMonth" runat="server" Text='<%#Eval("ReturnMonth") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_r" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                        <%--<asp:BoundField DataField="ReturnMonth" HeaderText="مبلغ برگشتی" ItemStyle-HorizontalAlign="Center" />--%>
                            <%--            <asp:TemplateField HeaderText="Lang.NetAmountSales">
                                            <ItemTemplate>
                                                <asp:Label ID="RealSaleMonth" runat="server" Text='<%#Eval("RealSaleMonth") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_rls" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                        <%--<asp:BoundField DataField="RealSaleMonth" HeaderText="مبلغ خالص فروش" ItemStyle-HorizontalAlign="Center" />--%>
                          <%--              <asp:TemplateField HeaderText="درصد از کل فروش">
                                            <ItemTemplate>
                                                <asp:Label ID="TotalSalePercent" runat="server" Text='<%#Eval("TotalSalePercent") %>' />
                                            </ItemTemplate>
                                            <FooterTemplate>
                                                <asp:Label ID="total_sp" runat="server" Text="" />
                                            </FooterTemplate>
                                        </asp:TemplateField>--%>
                                    </Columns>
                                    <HeaderStyle CssClass="gridViewFixHead" />
                                   
                                </asp:GridView>
                            </div>
                        </div>
                    </asp:Panel>
                </div>
                <div id="tab2" class="tab-pane fade">
                    <div class="visitor-div">
                        <div id="visitor" hidden></div>
                        <label class="SellerName"></label>
                        <div class="visitorname"></div>
                        <label class="SellerCode"></label>
                        <div class="visitorcode"></div>
                    </div>
                    <asp:Panel ID="gridPanel2" runat="server" Visible="true">
                        <div class="row">
                            <div class="col-xs-12" id="grid-view-container2">
                                <asp:GridView ID="GridView2" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None"  GridLines="Both" EmptyDataText=""
                                    AllowSorting="true" >
                                    <RowStyle HorizontalAlign="Center" />
                                    <Columns>
                                        <asp:BoundField DataField="" HeaderText="ردیف" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="CityName" HeaderText="شهر" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="RawVolumetricSaleMonth" HeaderText="تعداد فروش" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="VolumetricReturnMonth" HeaderText="تعداد برگشتی" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="RealVolumetricSaleMonth" HeaderText="تعداد خالص فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="RawSaleMonth" HeaderText="مبلغ فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="ReturnMonth" HeaderText="مبلغ برگشتی" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="RealSaleMonth" HeaderText="مبلغ خالص فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="TotalSalePercent" HeaderText="درصد از کل فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="TotalReturnPercent" HeaderText="درصد از کل برگشت" ItemStyle-HorizontalAlign="Center" />
                                    </Columns>
                                    <HeaderStyle CssClass="gridViewFixHead" />
                                </asp:GridView>
                            </div>
                        </div>
                    </asp:Panel>
                </div>
                <div id="tab3" class="tab-pane fade">
                    
                    <div class="visitor-div">
                        <div id="customer" hidden></div>
                        <label class="SellerName"></label>
                        <div class="visitorname"></div>
                        <label class="SellerCode"></label>
                        <div class="visitorcode"></div>
                        <label class="CityName"></label>
                        <div class="cityname"></div>
                    </div>
                     <asp:Panel ID="gridPanel3" runat="server" Visible="true">
                        <div class="row">
                            <div class="col-xs-12" id="grid-view-container3">
                                <asp:GridView ID="GridView3" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None"  GridLines="Both" EmptyDataText=""
                                    AllowSorting="true" >
                                    <RowStyle HorizontalAlign="Center" />
                                    <Columns>
                                        <asp:BoundField DataField="" HeaderText="ردیف" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="Code" HeaderText="کد مشتری" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="CustomerName" HeaderText="نام مشتری" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="RawVolumetricSaleMonth" HeaderText="تعداد فروش" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="VolumetricReturnMonth" HeaderText="تعداد برگشتی" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="RealVolumetricSaleMonth" HeaderText="تعداد خالص فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="RawSaleMonth" HeaderText="مبلغ فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="ReturnMonth" HeaderText="مبلغ برگشتی" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="RealSaleMonth" HeaderText="مبلغ خالص فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="TotalSalePercent" HeaderText="درصد از کل فروش" ItemStyle-HorizontalAlign="Center" />
                                        <asp:BoundField DataField="TotalReturnPercent" HeaderText="درصد از کل برگشت" ItemStyle-HorizontalAlign="Center" />
                                    </Columns>
                                    <HeaderStyle CssClass="gridViewFixHead" />
                                </asp:GridView>
                            </div>
                        </div>
                    </asp:Panel>
                </div>
                <div id="tab4" class="tab-pane fade">
                    <div class="visitor-div">
                        <div id="storedraft" hidden></div>
                        <label class="SellerName"></label>
                        <div class="visitorname"></div>
                        <label class="SellerCode"></label>
                        <div class="visitorcode"></div>
                        <label class="CityName"></label>
                        <div class="cityname"></div>
                        <label class="CustomerName"></label>
                        <div class="customername"></div>
                        <label class="CustomerCode"></label>
                        <div class="customercode"></div>
                    </div>
                    <asp:Panel ID="Panel1" runat="server" Visible="true">
                        <div class="row">
                            <div class="col-xs-12" id="grid-view-container4">
                                <asp:GridView ID="GridView4" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" GridLines="Both" EmptyDataText=""
                                    AllowSorting="true">
                                    <RowStyle HorizontalAlign="Center" />
                                    <Columns>
                                        <asp:BoundField DataField="" HeaderText="ردیف" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="NOSerial" HeaderText="شماره فاکتور" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="FactorDate" HeaderText="تاریخ فاکتور" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="TotalPrice" HeaderText="مبلغ" ItemStyle-CssClass="tl align-center" />
                                    </Columns>
                                    <HeaderStyle CssClass="gridViewFixHead" />
                                </asp:GridView>
                            </div>
                        </div>
                    </asp:Panel>
                </div>
                <div id="tab5" class="tab-pane fade">
                    <div class="visitor-div">
                        <div id="storedraftitem" hidden></div>
                        <label class="SellerName"></label>
                        <div class="visitorname"></div>
                        <label class="SellerCode"></label>
                        <div class="visitorcode"></div>
                        <label class="CityName"></label>
                        <div class="cityname"></div>
                        <label class="CustomerName"></label>
                        <div class="customername"></div>
                        <label class="CustomerCode"></label>
                        <div class="customercode"></div>
                        <label class="FactorNo"></label>
                        <div class="storedraftserial"></div>
                    </div>
                    <asp:Panel ID="Panel2" runat="server" Visible="true">
                        <div class="row">
                            <div class="col-xs-12" id="grid-view-container5">
                                <asp:GridView ID="GridView5" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" GridLines="Both" EmptyDataText=""
                                    AllowSorting="true">
                                    <RowStyle HorizontalAlign="Center" />
                                    <Columns>
                                        <asp:BoundField DataField="" HeaderText="ردیف" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="Title" HeaderText="نام کالا" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="DeliveredAmount" HeaderText="تعداد" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="Price" HeaderText="فی واحد" ItemStyle-CssClass="tl align-center" />
                                        <asp:BoundField DataField="TotalPrice" HeaderText="مبلغ کل" ItemStyle-CssClass="tl align-center" />
                                    </Columns>
                                    <HeaderStyle CssClass="gridViewFixHead" />
                                </asp:GridView>
                            </div>
                        </div>
                    </asp:Panel>
                </div>
            </div>
        </div>


    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>

    <script>
        $(function () {
            $('#print').attr('value', Lang.Print);
            $('#SaleOfSeller').text(Lang.SaleOfSeller);
            $('#SaleOfCity').text(Lang.SaleOfCity);
            $('#SaleOfCustomer').text(Lang.SaleOfCustomer);
            $('#StoreDrafts').text(Lang.StoreDrafts);
            $('#CommodityDetail').text(Lang.CommodityDetail);
            $('.SellerName').text(Lang.SellerName + ": ");
            $('.SellerCode').text(Lang.SellerCode + ": ");
            $('.CityName').text(Lang.CityName + ": ");
            $('.CustomerName').text(Lang.CustomerName + ": ");
            $('.CustomerCode').text(Lang.CustomerCode + ": ");
            $('.FactorNo').text(Lang.FactorNo + ": ");
            $('#print').click(function () {
                var head = Lang.SellerReviewReport;
                <%--if ($("#<%=ddlBy.ClientID %>").val() == <%= (int)AccController.PersonBookGroupBy.ByTotal %>) {
                    head = '<%=jpMiniHeaderTotalBills.Text %>';
            }--%>
                printTable('.ScrollPanelCartable', '../../', head);
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            });
            dateSelect('.dateselect');
            //$('.monetary').keyup(function () {
            //    $(this).val(numberWithCommas(stripCommas($(this).val())));
            //});
            $("#bar").prepend(breadcrumb({
                title: Lang.SellerReviewReport,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();

        });
    </script>

    <script>

        function SaleByCity(id, visitorname, visitorcode) {
            $('.loader-gif').show();
            $(".visitorname").text(visitorname);
            $(".visitorcode").text(visitorcode);
            $("#visitor").text(id);
            $.ajax({
                type: "POST",
                url: "VisitorsReport.aspx/GetData",
                data: "{query:'EXEC [dbo].[VisitorSaleSummaryByCity] " + id + "', hasTime:true}",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: OnSuccessSaleByCity,
                failure: function (r) {
                    alert(r.d);
                },
                error: function (r) {
                    alert(r.d);
                }
            });

        }

        function OnSuccessSaleByCity(r) {
            $("#t1").removeClass("active");
            $("#t2").addClass("active");
            $("#tab1").removeClass("active in");
            $("#tab2").addClass("active in");
            $("#t2").removeClass("disableclick");
            $('.loader-gif').hide();
            $("html, body").animate(
                {
                    scrollTop: 0
                },
                1000
            );
            var factors = $($.parseXML(r.d)).find("Table");
            var table = $("[id*=GridView2]");
           /* table.find("tr:last-child").remove();*/
            var row = table.find("tr:last-child").clone(true);
            row.css('text-align', 'center');
            row.show();
            $("tr", table).not($("tr:first-child", table)).remove();
            var cnt = 0;
            $.each(factors, function () {
                cnt++;
                if (factors.length == 1) {
                    $("td", row).eq(0).html("");
                    $("td", row).eq(1).html("");
                    $("td", row).eq(2).html("");
                    $("td", row).eq(3).html("");
                    $("td", row).eq(4).html("");
                    $("td", row).eq(5).html("");
                    $("td", row).eq(6).html("");
                    $("td", row).eq(7).html("");
                    $("td", row).eq(8).html("");
                    $("td", row).eq(9).html("");
                    row.hide();
                    table.append(row);
                    return;
                }
                if (cnt == factors.length && factors.length > 0) {
                    row.css('background-color', '#444444');
                    row.css('color', '#FFFFFF');
                    row.css('font-weight', 'bold');
                    $("td", row).eq(0).html(Lang.TotalS);
                    $("td", row).eq(0).attr("colspan", "2")
                    $("td", row).eq(1).html(numberWithCommas(toMonetary($(this).find("RawVolumetricSaleMonth").text())));
                    $("td", row).eq(2).html(numberWithCommas(toMonetary($(this).find("VolumetricReturnMonth").text())));
                    $("td", row).eq(3).html(numberWithCommas(toMonetary($(this).find("RealVolumetricSaleMonth").text())));
                    $("td", row).eq(4).html(numberWithCommas(toMonetary($(this).find("RawSaleMonth").text())));
                    $("td", row).eq(5).html(numberWithCommas(toMonetary($(this).find("ReturnMonth").text())));
                    $("td", row).eq(6).html(numberWithCommas(toMonetary($(this).find("RealSaleMonth").text())));
                    $("td", row).eq(7).html(toMonetary(factors.eq(factors.length - 1).find("RealSaleMonth").text()) > 0 ? "100%" : "0%");
                    $("td", row).eq(8).html(toMonetary(factors.eq(factors.length - 1).find("ReturnMonth").text()) > 0 ? "100% " : "0%");
                    $("td", row).eq(9).remove();
                    table.append(row);
                    row = table.find("tr").eq(factors.length - 1).clone(true);
                    $("td", row).eq(0).html("");
                    $("td", row).eq(1).html("");
                    $("td", row).eq(2).html("");
                    $("td", row).eq(3).html("");
                    $("td", row).eq(4).html("");
                    $("td", row).eq(5).html("");
                    $("td", row).eq(6).html("");
                    $("td", row).eq(7).html("");
                    $("td", row).eq(8).html("");
                    $("td", row).eq(9).html("");
                    row.hide();
                    table.append(row);
                    return;
                }
                $("td", row).eq(0).html("" + cnt);
                $("td", row).eq(1).html("<a href='javascript:SaleByCustomer(" + $(this).find("ID").text() + ", \"" + $(this).find("CityName").text() + "\")'>" + $(this).find("CityName").text() + "</a>");
                $("td", row).eq(2).html(numberWithCommas(toMonetary($(this).find("RawVolumetricSaleMonth").text())));
                $("td", row).eq(3).html(numberWithCommas(toMonetary($(this).find("VolumetricReturnMonth").text())));
                $("td", row).eq(4).html(numberWithCommas(toMonetary($(this).find("RealVolumetricSaleMonth").text())));
                $("td", row).eq(5).html(numberWithCommas(toMonetary($(this).find("RawSaleMonth").text())));
                $("td", row).eq(6).html(numberWithCommas(toMonetary($(this).find("ReturnMonth").text())));
                $("td", row).eq(7).html(numberWithCommas(toMonetary($(this).find("RealSaleMonth").text())));
                if (toMonetary(factors.eq(factors.length - 1).find("RealSaleMonth").text()) > 0)
                    $("td", row).eq(8).html((toMonetary($(this).find("RealSaleMonth").text()) / toMonetary(factors.eq(factors.length - 1).find("RealSaleMonth").text()) * 100).toFixed(2).toString() + "%");
                if (toMonetary(factors.eq(factors.length - 1).find("ReturnMonth").text()) > 0)
                    $("td", row).eq(9).html((toMonetary($(this).find("ReturnMonth").text()) / toMonetary(factors.eq(factors.length - 1).find("ReturnMonth").text()) * 100).toFixed(2).toString() + "%");
                table.append(row);
                row = table.find("tr:last-child").clone(true);
            });
          
        }

        function SaleByCustomer(id, cityname) {
            $('.loader-gif').show();
            $("#customer").text(id);
            $(".cityname").text(cityname);
            $.ajax({
                type: "POST",
                url: "VisitorsReport.aspx/GetData",
                data: "{query:'EXEC [dbo].[VisitorSaleSummaryByCustomer] " + $("#visitor").text() + ", " + id + "', hasTime:true}",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: OnSuccessSaleByCustomer,
                failure: function (r) {
                    alert(r.d);
                },
                error: function (r) {
                    alert(r.d);
                }
            });
        }

        function OnSuccessSaleByCustomer(r) {
            $("#t2").removeClass("active");
            $("#t3").addClass("active");
            $("#tab2").removeClass("active in");
            $("#tab3").addClass("active in");
            $("#t3").removeClass("disableclick");
            $('.loader-gif').hide();
            $("html, body").animate(
                {
                    scrollTop: 0
                },
                1000
            );
            var factors = $($.parseXML(r.d)).find("Table");
            var table = $("[id*=GridView3]");
            //table.find("tr:last-child").remove();
            var row = table.find("tr:last-child").clone(true);
            row.css('text-align', 'center');
            row.show();
            $("tr", table).not($("tr:first-child", table)).remove();
            var cnt = 0;

            $.each(factors, function () {
                cnt++;
                if (factors.length == 1) {
                    $("td", row).eq(0).html("");
                    $("td", row).eq(1).html("");
                    $("td", row).eq(2).html("");
                    $("td", row).eq(3).html("");
                    $("td", row).eq(4).html("");
                    $("td", row).eq(5).html("");
                    $("td", row).eq(6).html("");
                    $("td", row).eq(7).html("");
                    $("td", row).eq(8).html("");
                    $("td", row).eq(9).html("");
                    $("td", row).eq(10).html("");
                    row.hide();
                    table.append(row);
                    return;
                }
                if (cnt == factors.length && factors.length > 0) {
                    row.css('background-color', '#444444');
                    row.css('color', '#FFFFFF');
                    row.css('font-weight', 'bold');
                    $("td", row).eq(0).html(Lang.TotalS);
                    $("td", row).eq(0).attr("colspan", "3")
                    $("td", row).eq(1).html(numberWithCommas(toMonetary($(this).find("RawVolumetricSaleMonth").text())));
                    $("td", row).eq(2).html(numberWithCommas(toMonetary($(this).find("VolumetricReturnMonth").text())));
                    $("td", row).eq(3).html(numberWithCommas(toMonetary($(this).find("RealVolumetricSaleMonth").text())));
                    $("td", row).eq(4).html(numberWithCommas(toMonetary($(this).find("RawSaleMonth").text())));
                    $("td", row).eq(5).html(numberWithCommas(toMonetary($(this).find("ReturnMonth").text())));
                    $("td", row).eq(6).html(numberWithCommas(toMonetary($(this).find("RealSaleMonth").text())));
                    $("td", row).eq(7).html(toMonetary(factors.eq(factors.length - 1).find("RealSaleMonth").text()) > 0 ? "100%" : "0%");
                    $("td", row).eq(8).html(toMonetary(factors.eq(factors.length - 1).find("ReturnMonth").text()) > 0 ? "100% " : "0%");
                    $("td", row).eq(9).remove();
                    $("td", row).eq(9).remove();
                    table.append(row);
                    row = table.find("tr").eq(factors.length - 1).clone(true);
                    $("td", row).eq(0).html("");
                    $("td", row).eq(1).html("");
                    $("td", row).eq(2).html("");
                    $("td", row).eq(3).html("");
                    $("td", row).eq(4).html("");
                    $("td", row).eq(5).html("");
                    $("td", row).eq(6).html("");
                    $("td", row).eq(7).html("");
                    $("td", row).eq(8).html("");
                    $("td", row).eq(9).html("");
                    $("td", row).eq(10).html("");
                    row.hide();
                    table.append(row);
                    return;
                }
                $("td", row).eq(0).html("" + cnt);
                $("td", row).eq(1).html($(this).find("Code").text());
                $("td", row).eq(2).html("<a href='javascript:SaleByStoreDraft(" + $(this).find("ID").text() + ", \"" + $(this).find("CustomerName").text() + "\", \"" + $(this).find("Code").text() + "\")'>" + $(this).find("CustomerName").text() + "</a>");
                $("td", row).eq(3).html(numberWithCommas(toMonetary($(this).find("RawVolumetricSaleMonth").text())));
                $("td", row).eq(4).html(numberWithCommas(toMonetary($(this).find("VolumetricReturnMonth").text())));
                $("td", row).eq(5).html(numberWithCommas(toMonetary($(this).find("RealVolumetricSaleMonth").text())));
                $("td", row).eq(6).html(numberWithCommas(toMonetary($(this).find("RawSaleMonth").text())));
                $("td", row).eq(7).html(numberWithCommas(toMonetary($(this).find("ReturnMonth").text())));
                $("td", row).eq(8).html(numberWithCommas(toMonetary($(this).find("RealSaleMonth").text())));
                if (toMonetary(factors.eq(factors.length - 1).find("RealSaleMonth").text()) > 0)
                    $("td", row).eq(9).html((toMonetary($(this).find("RealSaleMonth").text()) / toMonetary(factors.eq(factors.length - 1).find("RealSaleMonth").text()) * 100).toFixed(2).toString() + "%");
                if (toMonetary(factors.eq(factors.length - 1).find("ReturnMonth").text()) > 0)
                    $("td", row).eq(10).html((toMonetary($(this).find("ReturnMonth").text()) / toMonetary(factors.eq(factors.length - 1).find("ReturnMonth").text()) * 100).toFixed(2).toString() + "%");
                table.append(row);
                row = table.find("tr:last-child").clone(true);
            });
        }

        function SaleByStoreDraft(id, customername, customercode) {
            $('.loader-gif').show();
            $("#storedraft").text(id);
            $(".customername").text(customername);
            $(".customercode").text(customercode);
            $.ajax({
                type: "POST",
                url: "VisitorsReport.aspx/GetData",
                data: "{query:'EXEC [dbo].[VisitorSaleSummaryByStoreDraft] " + $("#visitor").text() + ", " + $("#customer").text() + ", " + id + "', hasTime:true}",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: OnSuccessSaleByStoreDraft,
                failure: function (r) {
                    alert(r.d);
                },
                error: function (r) {
                    alert(r.d);
                }
            });
        }

        function OnSuccessSaleByStoreDraft(r) {
            $("#t3").removeClass("active");
            $("#t4").addClass("active");
            $("#tab3").removeClass("active in");
            $("#tab4").addClass("active in");
            $("#t4").removeClass("disableclick");
            $('.loader-gif').hide();
            $("html, body").animate(
                {
                    scrollTop: 0
                },
                1000
            );
            var factors = $($.parseXML(r.d)).find("Table");
            var table = $("[id*=GridView4]");
            table.find("tr:last-child").remove();
            var row = table.find("tr:last-child").clone(true);
            $("tr", table).not($("tr:first-child", table)).remove();
            var cnt = 0, sum = 0;
            $.each(factors, function () {
                cnt++;
                $("td", row).eq(0).html("" + cnt);
                $("td", row).eq(1).html("<a href='javascript:SaleByStoreDraftItems(" + $(this).find("ID").text() + ", \"" + $(this).find("NOSerial").text() + "\")'>" + $(this).find("NOSerial").text() + "</a>");
                $("td", row).eq(2).html($(this).find("FactorDate").text().substr(0, 10));
                $("td", row).eq(3).html(numberWithCommas(toMonetary($(this).find("TotalPrice").text())));
                sum += toFloat(toMonetary($(this).find("TotalPrice").text()), 0);
                table.append(row);
                row = table.find("tr:last-child").clone(true);
            });
            if (cnt == 0) {
                $("td", row).eq(0).html("");
                $("td", row).eq(1).html("");
                $("td", row).eq(2).html("");
                $("td", row).eq(3).html("");
                table.append(row);
                row = table.find("tr:last-child").clone(true);
            }
            row.css('background-color', '#444444');
            row.css('color', '#FFFFFF');
            row.css('font-weight', 'bold');
            $("td", row).eq(0).html(Lang.TotalS);
            $("td", row).eq(0).attr("colspan", "3")
            $("td", row).eq(1).html(numberWithCommas(sum));
            $("td", row).eq(2).remove();
            $("td", row).eq(2).remove();
            table.append(row);
            row = table.find("tr:last-child").clone(true);
        }

        function SaleByStoreDraftItems(id, storedraftserial) {
            $('.loader-gif').show();
            $("#storedraftitem").text(id);
            $(".storedraftserial").text(storedraftserial);
            $.ajax({
                type: "POST",
                url: "VisitorsReport.aspx/GetData",
                data: "{query:'EXEC [dbo].[VisitorSaleSummaryByStoreDraftItems] " + id + "', hasTime:false}",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: OnSuccessSaleByStoreDraftItems,
                failure: function (r) {
                    alert(r.d);
                },
                error: function (r) {
                    alert(r.d);
                }
            });
        }

        function OnSuccessSaleByStoreDraftItems(r) {
            $("#t4").removeClass("active");
            $("#t5").addClass("active");
            $("#tab4").removeClass("active in");
            $("#tab5").addClass("active in");
            $("#t5").removeClass("disableclick");
            $('.loader-gif').hide();
            $("html, body").animate(
                {
                    scrollTop: 0
                },
                1000
            );
            var factors = $($.parseXML(r.d)).find("Table");
            var table = $("[id*=GridView5]");
            table.find("tr:last-child").remove();
            var row = table.find("tr:last-child").clone(true);
            $("tr", table).not($("tr:first-child", table)).remove();
            var cnt = 0, sd_count = 0, sd_sum = 0, sd_total = 0;
            $.each(factors, function () {
                cnt++;
                $("td", row).eq(0).html("" + cnt);
                $("td", row).eq(1).html($(this).find("Title").text());
                $("td", row).eq(2).html(numberWithCommas(toMonetary($(this).find("DeliveredAmount").text())));
                sd_count += toFloat(toMonetary($(this).find("DeliveredAmount").text()), 0);
                $("td", row).eq(3).html(numberWithCommas(toMonetary($(this).find("Price").text())));
                sd_sum += toFloat(toMonetary($(this).find("Price").text()), 0);
                $("td", row).eq(4).html(numberWithCommas(toMonetary($(this).find("TotalPrice").text())));
                sd_total += toFloat(toMonetary($(this).find("TotalPrice").text()), 0);
                table.append(row);
                row = table.find("tr:last-child").clone(true);
            });
            if (cnt == 0) {
                $("td", row).eq(0).html("");
                $("td", row).eq(1).html("");
                $("td", row).eq(2).html("");
                $("td", row).eq(3).html("");
                $("td", row).eq(4).html("");
                table.append(row);
                row = table.find("tr:last-child").clone(true);
            }
            row.css('background-color', '#444444');
            row.css('color', '#FFFFFF');
            row.css('font-weight', 'bold');
            $("td", row).eq(0).html(Lang.TotalS);
            $("td", row).eq(0).attr("colspan", "2")
            $("td", row).eq(1).html(numberWithCommas(sd_count));
            $("td", row).eq(2).html(numberWithCommas(sd_sum));
            $("td", row).eq(3).html(numberWithCommas(sd_total));
            $("td", row).eq(4).remove();
            table.append(row);
            row = table.find("tr:last-child").clone(true);

        }


        $("#t1").on("click", function () {
            $("#t2").addClass("disableclick");
            $("#t3").addClass("disableclick");
            $("#t4").addClass("disableclick");
            $("#t5").addClass("disableclick");
        });

        $("#t2").on("click", function () {
            $("#t3").addClass("disableclick");
            $("#t4").addClass("disableclick");
            $("#t5").addClass("disableclick");
        });

        $("#t3").on("click", function () {
            $("#t4").addClass("disableclick");
            $("#t5").addClass("disableclick");
        });

        $("#t4").on("click", function () {
            $("#t5").addClass("disableclick");
        });

    </script>

</asp:content>

