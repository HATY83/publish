<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_ExpBalance, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="form-control input-sm dateselect"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="form-control input-sm dateselect"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label ID="Label6" runat="server">Lang.From</asp:Label>
                        <asp:Label ID="Label7" runat="server">Lang.DocumentNumber</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromVoucherNo" runat="server" CssClass="T2 form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label ID="Label8" runat="server">Lang.To</asp:Label>
                        <asp:Label ID="Label9" runat="server">Lang.DocumentNumber</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToVoucherNo" runat="server" CssClass="T2 form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label4" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Project</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mWards" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.TopicName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mTotals" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label11" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Type</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mExpBalanceType" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Value="4" Text="Lang.Four Lang.Column"></asp:ListItem>
                            <asp:ListItem Value="2" Text="Lang.Two Lang.Column"></asp:ListItem>
                            <asp:ListItem Value="6" Text="Lang.Six Lang.Column"></asp:ListItem>
                            <asp:ListItem Value="8" Text="Lang.Eight Lang.Column"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.TopicLevel</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mLevel" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Value="0" Text="Lang.AllLevels"></asp:ListItem>
                            <asp:ListItem Value="1" Text="Lang.Level1"></asp:ListItem>
                            <asp:ListItem Value="2" Text="Lang.Level2"></asp:ListItem>
                            <asp:ListItem Value="3" Text="Lang.Level3"></asp:ListItem>
                            <asp:ListItem Value="4" Text="Lang.Level1 / Lang.Level2"></asp:ListItem>
                            <asp:ListItem Value="5" Text="Lang.Level2 / Lang.Level3"></asp:ListItem>
                            <asp:ListItem Value="6" Text="Lang.Level1 / Lang.Level2 / Lang.Level3"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label10" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Remained</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mRemaineType" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Value="0" Text="Lang.Owe / Lang.Due"></asp:ListItem>
                            <asp:ListItem Value="1" Text="Lang.Owe"></asp:ListItem>
                            <asp:ListItem Value="2" Text="Lang.Due"></asp:ListItem>
                            <asp:ListItem Value="3" Text="Lang.Zero"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label12" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.CostCenter</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mCostCenters" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 col-lg-offset-1 form-group-container display-none">
                <div class="form-group">
                    <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.AllLevels</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:CheckBox runat="server" ID="mAllLevels" Checked="false" />
                    </div>
                </div>
            </div>
        </div>
        <br />
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-12 col-lg-12 col-lg-offset-1 form-group-container">
                <div class="form-group">
                    <asp:Label runat="server" CssClass="left-aligned-label control-label">Lang.FilterZeroTurnover</asp:Label>
                    <asp:CheckBox runat="server" ID="mFilterZeroRemained" Checked="false" />
                    <asp:Label runat="server" CssClass="left-aligned-label control-label">Lang.OpeningVoucher</asp:Label>
                    <asp:CheckBox runat="server" ID="mOpeningVoucher" Checked="true" />
                    <asp:Label runat="server" CssClass="left-aligned-label control-label">Lang.DAModeClosing</asp:Label>
                    <asp:CheckBox runat="server" ID="mTempTopicClosing" Checked="true" />
                    <asp:Label runat="server" CssClass="left-aligned-label control-label">Lang.ClosingVoucher</asp:Label>
                    <asp:CheckBox runat="server" ID="mClosingVoucher" Checked="true" />
                    <%--<div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:CheckBox runat="server" ID="mFilterZeroRemained" Checked="false" />
                    </div>--%>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-8 col-lg-6 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block height-30" value="" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <div class="row">
        <div class="col-xs-12">
            <asp:Panel ID="voucherDetailPanel" runat="server" Width="100%">
                <JP:MiniHeader ID="mTitle" runat="server" />
                <asp:PlaceHolder runat="server" ID="mPC"></asp:PlaceHolder>
            </asp:Panel>
        </div>
    </div>
    <script>
        $(function () {
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {

                var title = Lang.ExpBalance;
<%--                if ($('#<%=mTotals.ClientID %>').val() != '') {
                    title += ' - ' + Lang.Topic + ': ' + $('#<%=mTotals.ClientID %> option:selected').text();
                }--%>
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    title += ' - ' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    title += ' ' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
<%--                if ($('#<%=mWards.ClientID %>').val() != -1) {
                    title += ' - ' + Lang.Project + ': ' + $('#<%=mWards.ClientID %> option:selected').text();
                }--%>
                printTable('.ScrollPanelCartable', '../../', title, null, null, "GridHeader", true);
            });

            var level = toInt($('#<%=mLevel.ClientID %>').val(), 0);

            $('.GridRow,.GridAltRow').click(function (e) {
                if ($(e.target).is('span'))
                    return;
                var depth = toInt($(this).attr('depth'), 0);
                if (level == 5) { //معین / تفضیلی 
                    $(this).find('span')[depth - 1].click();
                } else {

                    $(this).find('span')[depth].click();
                }
            });
            dateSelect('.dateselect');
            if (level == 0) {
                $jQuery1_8('.ScrollPanelCartable').treegrid({ initialState: 'collapsed' });
            }
            else {
                $jQuery1_8('.ScrollPanelCartable').treegrid();
            }
            $("#bar").prepend(breadcrumb({
                title: Lang.ExpBalance,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/Reports.aspx'
                }
            }));
            setClassReports();
        });
    </script>
</asp:Content>
