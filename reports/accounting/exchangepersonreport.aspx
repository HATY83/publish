<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_exchangepersonreport, accounting" %>

<%@ Register Src="../../controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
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
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            <div class="form-group">
                <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                    <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                    <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                        MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                        MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    <asp:HiddenField runat="server" ID="mStartDate"/>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            <div class="form-group">
                <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                    <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                    <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                        MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                        MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    <asp:HiddenField runat="server" ID="mEndDate"/>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            <div class="form-group">
                <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Person</asp:Label>
                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                    <asp:DropDownList ID="mPersons" runat="server" CssClass="chosen-select chosen-rtl" />
                    <asp:HiddenField runat="server" ID="mPersonName"/>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            <div class="form-group">
                <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.MonetaryUnit</asp:Label>
                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                    <asp:DropDownList ID="mMonetarys" runat="server" CssClass="chosen-select chosen-rtl" />
                    <asp:HiddenField runat="server" ID="mMonetaryName"/>
                </div>
            </div>
        </div>
        <div class="row margin-50-top">
            <div class="col-md-8 col-lg-6 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doShow" runat="server" Style="height: 25px" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doExcel" runat="server" Style="height: 25px" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print" style="height: 25px" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <asp:Panel runat="server" ID="mPersonMonetaryGrid" Visible="false">
        <div class="col-xs-12 col-md-6">
            <asp:GridView ID="mDueGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra exchangepersongrid grid-due"
                Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mDueGrid_RowDataBound" GridLines="Both" EmptyDataText="">
                <Columns>
                    <asp:TemplateField HeaderText="Lang.Row">
                        <ItemTemplate>
                            <%# Container.DataItemIndex + 1 %>
                        </ItemTemplate>
                        <ItemStyle CssClass="row-cell"></ItemStyle>
                        <HeaderStyle CssClass="row-cell"></HeaderStyle>
                    </asp:TemplateField>
                    <asp:TemplateField HeaderText="Lang.Date">
                        <ItemTemplate>
                            <asp:Label ID="lblVouchersDate" runat="server"></asp:Label>
                        </ItemTemplate>
                    </asp:TemplateField>
                    <asp:BoundField DataField="No" HeaderText="Lang.DocumentNumber" ItemStyle-HorizontalAlign="Center" />
                    <asp:BoundField DataField="Comments" HeaderText="Lang.Comments" ItemStyle-HorizontalAlign="Center" />
                    <asp:TemplateField HeaderText="Lang.PayMethodDue">
                        <ItemTemplate>
                            <asp:Label ID="due" runat="server" Text='<%#Eval("Due") %>' />
                        </ItemTemplate>
                        <FooterTemplate>
                            <asp:Label ID="dueTotal" runat="server" Text="Lang.Sum" />
                        </FooterTemplate>
                    </asp:TemplateField>
                </Columns>
                <HeaderStyle CssClass="gridViewFixHead" />
                <RowStyle CssClass="GridRow" />
                <SelectedRowStyle CssClass="GridRowSelected" />
            </asp:GridView>
        </div>
        <div class="col-xs-12 col-md-6">
            <asp:GridView ID="mOweGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra exchangepersongrid grid-owe"
                Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mOweGrid_RowDataBound" GridLines="Both" EmptyDataText="">
                <Columns>
                    <asp:TemplateField HeaderText="Lang.Row">
                        <ItemTemplate>
                            <%# Container.DataItemIndex + 1 %>
                        </ItemTemplate>
                        <ItemStyle CssClass="row-cell"></ItemStyle>
                        <HeaderStyle CssClass="row-cell"></HeaderStyle>
                    </asp:TemplateField>
                    <asp:TemplateField HeaderText="Lang.Date">
                        <ItemTemplate>
                            <asp:Label ID="lblVouchersDate" runat="server"></asp:Label>
                        </ItemTemplate>
                    </asp:TemplateField>
                    <asp:BoundField DataField="No" HeaderText="Lang.DocumentNumber" ItemStyle-HorizontalAlign="Center" />
                    <asp:BoundField DataField="Comments" HeaderText="Lang.Comments" ItemStyle-HorizontalAlign="Center" />
                    <asp:TemplateField HeaderText="Lang.PayMethodOwe">
                        <ItemTemplate>
                            <asp:Label ID="owe" runat="server" Text='<%#Eval("Owe") %>' />
                        </ItemTemplate>
                        <FooterTemplate>
                            <asp:Label ID="oweTotal" runat="server" Text="Lang.Sum" />
                        </FooterTemplate>
                    </asp:TemplateField>
                </Columns>
                <HeaderStyle CssClass="gridViewFixHead" />
                <RowStyle CssClass="GridRow" />
                <SelectedRowStyle CssClass="GridRowSelected" />
            </asp:GridView>
        </div>
        <div class="row clear text-center margin-50-top">
            <asp:Label runat="server" ID="mTotalRemain" CssClass="bold"></asp:Label>
        </div>
    </asp:Panel>
    <asp:Panel runat="server" ID="mPersonGrid" Visible="false">
        <div class="col-xs-12">
            <asp:GridView ID="mPersonsGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra exchangepersongrid"
                Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mPersonsGrid_RowDataBound" GridLines="Both" EmptyDataText="">
                <Columns>
                    <asp:TemplateField HeaderText="Lang.Row">
                        <ItemTemplate>
                            <%# Container.DataItemIndex + 1 %>
                        </ItemTemplate>
                        <ItemStyle CssClass="row-cell"></ItemStyle>
                        <HeaderStyle CssClass="row-cell"></HeaderStyle>
                    </asp:TemplateField>
                    <asp:BoundField DataField="PersonnelName" HeaderText="Lang.Person" ItemStyle-HorizontalAlign="Center" SortExpression="PersonnelName" />
                </Columns>
                <HeaderStyle CssClass="gridViewFixHead" />
                <RowStyle CssClass="GridRow" />
                <SelectedRowStyle CssClass="GridRowSelected" />
            </asp:GridView>
        </div>
    </asp:Panel>
    <script type="text/javascript">
        $(function () {
            $("#bar").prepend(breadcrumb({
                title: Lang.ExchangePersonReport,
                parent: {
                    title: Lang.CurrencyExchange,
                    url: 'menu/Exchange.aspx'
                }
            }));
            dateSelect('.dateselect');
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                var head = Lang.ExchangePersonReport;
                if ($('#<%=mPersonName.ClientID %>').val() != '') {
                    head += '/' + Lang.Person + ': ' + $('#<%=mPersonName.ClientID %>').val();
                }
                if ($('#<%=mMonetaryName.ClientID %>').val() != '') {
                    head += '/' + Lang.MonetaryUnit + ': ' + $('#<%=mMonetaryName.ClientID %>').val();
                }
                if ($("#<%=mStartDate.ClientID %>").val() != '') {
                    head += '/' + Lang.FromDate + ': ' + $("#<%=mStartDate.ClientID %>").val();
                }
                if ($("#<%=mEndDate.ClientID %>").val() != '') {
                    head += '/' + Lang.ToDate + ': ' + $("#<%=mEndDate.ClientID %>").val();
                }
                if ($("#<%=mTotalRemain.ClientID %>").html() != '') {
                    head += '<br />' + $("#<%=mTotalRemain.ClientID %>").html();
                }
                printTable('.exchangepersongrid', '../../', head);
            });
        });
    </script>
</asp:Content>

