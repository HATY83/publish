<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_StoreActivity, accounting" validaterequest="false" enableeventvalidation="false" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <asp:Panel ID="panelDBs" runat="server" CssClass="well callout padding-5">
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.DataBase</asp:Label>
                </h5>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <asp:CheckBoxList runat="Server" ID="mDBList" RepeatLayout="Flow" RepeatDirection="Horizontal" />
            </div>
        </div>
    </asp:Panel>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label7" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Based</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:RadioButton runat="server" ID="mShowFactor" Text="Lang.Factors" Checked="true" GroupName="Mode" />
                        <asp:RadioButton runat="server" ID="mShowSum" Text="Lang.ShowServicesTotal" GroupName="Mode" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Store</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mStores" runat="server" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.DestinationStore</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mDestStore" runat="server" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
        </div>
        <div class="row" runat="server" id="columnCheckBox">
            <div class="col-md-8 col-lg-5 col-lg-offset-1 visible-md visible-lg">
                <asp:CheckBox runat="server" ID="mStoreDraft" Text="Lang.StoreDraft" Checked="true" />
                <asp:CheckBox runat="server" ID="mPurchase" Text="Lang.Purchase" Checked="true" />
                <asp:CheckBox runat="server" ID="mRefuse" Text="Lang.Refuse" Checked="true" />
                <asp:CheckBox runat="server" ID="mReturn" Text="Lang.Return" Checked="true" />
                <asp:CheckBox runat="server" ID="mTransfer" Text="Lang.Transition" Checked="true" />
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-8 col-lg-6 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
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
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <asp:Panel ID="mFactorPanel" runat="server" Visible="False">
        <asp:UpdateProgress ID="updateProgress" runat="server">
            <ProgressTemplate>
                <div style="position: fixed; text-align: center; height: 100%; width: 100%; top: 0; right: 0; left: 0; z-index: 9999999; background-color: #000000; opacity: 0.7;">
                    <asp:Image ID="imgUpdateProgress" runat="server" ImageUrl="~/img/flexi/load.gif" AlternateText="Loading ..." ToolTip="Loading ..." Style="padding: 10px; position: fixed; top: 45%; left: 50%;" />
                    Loading ....
                </div>
            </ProgressTemplate>
        </asp:UpdateProgress>
        <asp:UpdatePanel runat="server">
            <ContentTemplate>
                <JP:MiniHeader runat="server" Text="Lang.StoreActivity" ID="mGridTitle" />
                <div style="overflow-y: scroll; overflow-x: visible; max-height: 450px" id="mainDiv">
                    <div class="row padding-15-right">
                        <div class="col-xs-12">
                            <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                                Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                                AllowSorting="true" OnSorting="mGrid_Sorting" OnSelectedIndexChanged="mGrid_SelectedIndexChanged">
                                <Columns>
                                    <asp:TemplateField HeaderText="Lang.Row">
                                        <ItemTemplate>
                                            <%# Container.DataItemIndex + 1 %>
                                        </ItemTemplate>
                                    </asp:TemplateField>
                                    <asp:BoundField DataField="ID" Visible="false" />
                                    <asp:BoundField DataField="TypeName" HeaderText="Lang.Type" ItemStyle-HorizontalAlign="Center" SortExpression="TypeName" />
                                    <asp:BoundField DataField="NOSerial" HeaderText="Lang.No" ItemStyle-HorizontalAlign="Center" SortExpression="NOSerial" />
                                     <asp:BoundField DataField="TotalAmount" HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center" SortExpression="TotalAmount" />
                                    <asp:BoundField DataField="TotalPrice" HeaderText="Lang.Num * Lang.Price" ItemStyle-HorizontalAlign="Center" SortExpression="TotalPrice" />


<%--                                   <asp:TemplateField HeaderText="Lang.Num" SortExpression="TotalAmount">
                                        <ItemTemplate>
                                            <asp:Label ID="TotalAmount" runat="server" Text='<%#Eval("TotalAmount") %>' />
                                        </ItemTemplate>
                                        <FooterTemplate>
                                            <asp:Label ID="TotalTotalAmount" runat="server" Text="Lang.Sum" />
                                        </FooterTemplate>
                                    </asp:TemplateField>

                                    <asp:TemplateField HeaderText="Lang.Num * Lang.Worth Lang.Buy" SortExpression="TotalPrice">
                                        <ItemTemplate>
                                            <asp:Label ID="TotalPrice" runat="server" Text='<%#Eval("TotalPrice") %>' />
                                        </ItemTemplate>
                                        <FooterTemplate>
                                            <asp:Label ID="TotalTotalPrice" runat="server" Text="Lang.Sum" />
                                        </FooterTemplate>
                                    </asp:TemplateField>--%>

                                    <asp:BoundField DataField="BuyerName" HeaderText="Lang.BuyerSeller" ItemStyle-HorizontalAlign="Center" SortExpression="BuyerName" />
                                    <asp:BoundField DataField="StoreName" HeaderText="Lang.Store" ItemStyle-HorizontalAlign="Center" SortExpression="StoreName" />
                                    <asp:BoundField DataField="FactorDate" HeaderText="Lang.Date" ItemStyle-HorizontalAlign="Center" SortExpression="FactorDate" />
                                    <asp:BoundField DataField="FactorDate" HeaderText="Lang.Time" ItemStyle-HorizontalAlign="Center" SortExpression="FactorDate" />
                                </Columns>
                                <HeaderStyle CssClass="gridViewFixHead" />
                                <RowStyle CssClass="GridRow" />
                                <SelectedRowStyle CssClass="GridRowSelected" />
                            </asp:GridView>
                        </div>
                    </div>
                </div>
                <asp:GridView ID="mSubGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    OnRowDataBound="mSubGrid_RowDataBound"
                    Scrolling="Vertical" runat="server" ShowFooter="false" BorderStyle="None" GridLines="Both" EmptyDataText="">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="ID" Visible="false" />
                        <asp:BoundField DataField="Code" HeaderText="Lang.Code" ItemStyle-HorizontalAlign="Center" />
                        <asp:BoundField DataField="StoreServiceName" HeaderText="Lang.Service" ItemStyle-HorizontalAlign="Center" />
                        <asp:BoundField DataField="UnitName" HeaderText="Lang.Units" ItemStyle-HorizontalAlign="Center" />
                        <asp:TemplateField HeaderText="Lang.Num" SortExpression="Amount">
                            <ItemTemplate>
                                <asp:Label ID="Amount" runat="server" Text='<%#Eval("Amount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalAmount" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>

                       <asp:BoundField DataField="Price" HeaderText="Lang.Worth Lang.Buy" ItemStyle-HorizontalAlign="Center" />

                        <asp:TemplateField HeaderText="Lang.Num * Lang.Worth Lang.Buy" >
                            <ItemTemplate>
                                <asp:Label ID="TotalPrice" runat="server" Text='<%#Eval("Price") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalTotalPrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>

                        <asp:BoundField DataField="Amount" HeaderText="Lang.Cardex" ItemStyle-HorizontalAlign="Center" />
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </ContentTemplate>
        </asp:UpdatePanel>
    </asp:Panel>
    <asp:Panel ID="mSumPanel" runat="server" Visible="false">
        <asp:GridView ID="mSumGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
            OnRowDataBound="mSumGrid_RowDataBound"
            Scrolling="Vertical" runat="server" ShowFooter="false" BorderStyle="None" GridLines="Both" EmptyDataText="">
            <Columns>
                <asp:TemplateField HeaderText="Lang.Row">
                    <ItemTemplate>
                        <%# Container.DataItemIndex + 1 %>
                    </ItemTemplate>
                </asp:TemplateField>
                <asp:BoundField DataField="TypeName" HeaderText="Lang.Type" ItemStyle-HorizontalAlign="Center" />
                <asp:BoundField DataField="Code" HeaderText="Lang.Code" ItemStyle-HorizontalAlign="Center" />
                <asp:BoundField DataField="StoreServiceName" HeaderText="Lang.Service" ItemStyle-HorizontalAlign="Center" />
                <asp:BoundField DataField="Amount1" HeaderText="Lang.NumOrValue" ItemStyle-HorizontalAlign="Center" />
                <asp:BoundField DataField="Amount2" HeaderText="Lang.NumUnit2" Visible="false" ItemStyle-HorizontalAlign="Center" />
                <asp:BoundField DataField="Amount3" HeaderText="Lang.NumUnit3" Visible="false" ItemStyle-HorizontalAlign="Center" />
                <asp:BoundField DataField="Amount1" HeaderText="Lang.Cardex" ItemStyle-HorizontalAlign="Center" />
            </Columns>
            <HeaderStyle CssClass="gridViewFixHead" />
            <RowStyle CssClass="GridRow" />
            <SelectedRowStyle CssClass="GridRowSelected" />
        </asp:GridView>
    </asp:Panel>
    <script>
        $(function () {
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                printTable('.ScrollPanelCartable', '../../', Lang.Cardex);
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            })
            dateSelect('.dateselect');
            $('.monetary').keyup(function () {
                $(this).val(numberWithCommas(stripCommas($(this).val())));
            });
            //postback, formatItem, formatResult, more, _autourl, _width, moreQS
            // var _autourl = '../../get.aspx?op=Auto&table=Service&qd=serviceauto' + appendTime();
            //  autoCompleteFree('Service', 'serviceauto', ".mServiceName", "#justfurfun", null, null, null, null, _autourl);
            $("#bar").prepend(breadcrumb({
                title: Lang.StoreActivity,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();

            var sX = 0, sY = 0;
            Sys.WebForms.PageRequestManager.getInstance().add_pageLoaded(function () {
                $('#mainDiv').scroll(function () {
                    sX = $('#mainDiv').scrollLeft();
                    sY = $('#mainDiv').scrollTop();
                });
                $('#mainDiv').scrollLeft(sX);
                $('#mainDiv').scrollTop(sY);
                $('.cardex').click(function () {
                    var td = $(this).parent();
                    var ssn = td.attr('ssn');
                    var sn = td.attr('sn');
                    var ssid = td.attr('ssid');
                    var _url = '../../get.aspx?op=GetHtml&table=Cardex&view=cardex&path=' + encodeURIComponent('../../') + '&StoreServiceDefID=' + ssid + '&StoreTitle=' + sn + '&StoreServiceName=' + ssn + appendTime();
                    showPopup(_url, function (v, m, f) {
                        if (v == "Print")
                            return generalPrint(v, m, f, '#detailForm');
                        return true;
                    }, getCloseAndPrintButtons());
                });
            });
            setTimeout(function () {
                if ($('tr', '.Grid').length > 0)
                    if (!$('.sidebar').hasClass('collapsed'))
                        $('.sidebar-toggle').click();
            }, 500);


            $('.servicecardex').click(function () {
                var td = $(this).parent();
                var sid = td.attr('sid');
                _Context.id = sid;
                var _url = '../../get.aspx?op=GetHtml&table=service&view=cardexservice&path=' + encodeURIComponent('../../') + '&id=' + sid + appendTime();
                showPopup(_url, function (v, m, f) {
                    if (v == "Print")
                        return generalPrint(v, m, f, '#detailForm');
                    return true;
                }, getCloseAndPrintButtons());
            });
        });
    </script>
</asp:Content>


