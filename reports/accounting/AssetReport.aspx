<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_AssetReport, accounting" %>

<%@ Register Src="../../controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-2 form-group-container">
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
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-2 form-group-container">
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
            <asp:Panel ID="panelPersons" CssClass="col-xs-12 col-sm-3  col-md-6 form-group-container" runat="server">
                <div class="form-group">
                    <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.AssetLevel</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mAssetLevels" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </asp:Panel>
            <asp:Panel ID="panel1" CssClass="col-xs-12 col-sm-5 col-md-6 form-group-container" runat="server">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-3">Lang.Seating</asp:Label>
                    <div class="col-xs-6 form-col-without-padding">
                        <asp:DropDownList ID="mOrgunits" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                    <div class="col-xs-3 form-col-without-padding">
                        <label></label>
                        <asp:CheckBox runat="server" ID="ShowDetail" Text="Lang.ShowDetail" />
                    </div>
                </div>
            </asp:Panel>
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
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="True" />
    </div>
    <div class="row hidden">
        <div class="col-xs-12">
            <asp:CheckBoxList runat="Server" ID="mDBList" RepeatLayout="Flow" RepeatDirection="Horizontal" />
        </div>
    </div>
    <asp:Panel ID="AssetReportPanel" runat="server">
        <JP:MiniHeader runat="server" Text="Lang.AssetReport" ID="AssetReportGridTitle" />
        <div class="row">
            <div class="col-xs-12">
                <asp:GridView ID="AssetReportGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="AssetReportGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="AssetName" HeaderText="" ItemStyle-HorizontalAlign="Center">
                            <ItemStyle Wrap="True" HorizontalAlign="Center" />
                        </asp:BoundField>
                        <asp:TemplateField HeaderText="Lang.InitRemained" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="InitRemained" runat="server" Text='<%#Eval("InitRemained") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalInitRemained" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.IncreaseOverPeriod" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="IncreaseOverPeriod" runat="server" Text='<%#Eval("IncreaseOverPeriod") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalIncreaseOverPeriod" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.DecreaseOverPeriod" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="DecreaseOverPeriod" runat="server" Text='<%#Eval("DecreaseOverPeriod") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalDecreaseOverPeriod" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Reforms" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="Reforms" runat="server" Text='<%#Eval("Reforms") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalReforms" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.FinalRemain" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="FinalRemain" runat="server" Text='<%#Eval("FinalRemain") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalFinalRemain" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.InitRemained" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="DepreciationInitRemained" runat="server" Text='<%#Eval("DepreciationInitRemained") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalDepreciationInitRemained" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.PeriodDepreciation" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="PeriodDepreciation" runat="server" Text='<%#Eval("PeriodDepreciation") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalPeriodDepreciation" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Reforms" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="DepreciationReforms" runat="server" Text='<%#Eval("DepreciationReforms") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalDepreciationReforms" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.FinalRemain" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="DepreciationFinalRemain" runat="server" Text='<%#Eval("DepreciationFinalRemain") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalDepreciationFinalRemain" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="BookValue" runat="server" Text="" />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalBookValue" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="BigGridHeader" />
                    <RowStyle CssClass="BigGridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>

    <script>
        $(function () {
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {

                var title = Lang.AssetReport;
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    title += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    title += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                printTable('.ScrollPanelCartable', '../../', title);
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            })
            dateSelect('.dateselect');
            $("#bar").prepend(breadcrumb({
                title: Lang.AssetReport,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();
        });
    </script>
</asp:Content>


