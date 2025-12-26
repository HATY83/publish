<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="DistributeCheckout, accounting" %>

<%@ Register Src="~/controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div id="bar">
    </div>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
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
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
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
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Visitor</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mVisitors" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label10" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromFactorNo</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromFactorNo" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                        <cc1:FilteredTextBoxExtender ID="fte1" runat="server" TargetControlID="mFromFactorNo"
                            FilterType="Numbers" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label11" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToFactorNo</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToFactorNo" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                        <cc1:FilteredTextBoxExtender ID="fte2" runat="server" TargetControlID="mToFactorNo"
                            FilterType="Numbers" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-8 col-lg-9 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container padding-0-left">
                <div class="col-xs-12 col-sm-6">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-6">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" Enabled="false" OnClick="doExcel_Click" />
                </div>
                <%--<div class="col-xs-12 col-sm-4">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>--%>
            </div>
        </div>
    </div>

    <div class="well callout padding-5">
        <input type="hidden" runat="server" id="mQueryBuilder" class="mQueryBuilder" />
        <input type="hidden" runat="server" id="mQueryBuilderSql" class="mQueryBuilderSql" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mPersonsDummy" CssClass="mPersonsDummy"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mCatsDummy" CssClass="mCatsDummy"></asp:DropDownList>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.PersonsGroupLable</asp:Label>
                </h5>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <div class="ltr builder">
                    <div id="builder"></div>
                </div>
            </div>
        </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <asp:Panel ID="gridPanel" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.DistributeCheckout" ID="mGridTitle" />
        <div class="row">
            <div class="col-xs-12" id="grid-view-container">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable MainGrid Grid table table-bordered table-condensed"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="mGrid_Sorting">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Print" Visible="False">
                            <ItemTemplate>
                                <asp:CheckBox ID="chkPrintID" runat="server" />
                            </ItemTemplate>
                            <ItemStyle CssClass="align-center"></ItemStyle>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:HyperLinkField DataNavigateUrlFields="ID" DataNavigateUrlFormatString="../../list.aspx?table=StoreDraft&id={0}&menu=accountinga" DataTextField="NOSerial" HeaderText="Lang.No" ItemStyle-HorizontalAlign="Center" SortExpression="NOSerial" />
                        <asp:BoundField DataField="BuyerName" HeaderText="Lang.Buyer" ItemStyle-CssClass="tl align-center" SortExpression="BuyerName" />
                        <asp:BoundField DataField="VisitorName" HeaderText="Lang.Visitor" SortExpression="VisitorName" />
                        <asp:TemplateField HeaderText="Lang.FactorDate" SortExpression="FactorDate">
                            <ItemTemplate>
                                <asp:Label ID="lblGridDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Remained" SortExpression="OwedPrice">
                            <ItemTemplate>
                                <asp:Label ID="owedPrice" runat="server" Text='<%#Eval("OwedPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="owedPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.FactorOwedPrice" SortExpression="FinalPrice">
                            <ItemTemplate>
                                <asp:Label ID="factorPrice" runat="server" Text='<%#Eval("FinalPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="factorPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.ReturnPrice" SortExpression="ReturnPrice">
                            <ItemTemplate>
                                <asp:Label ID="returnPrice" runat="server" Text='<%#Eval("ReturnFactorPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="returnPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <%--<asp:TemplateField HeaderText="Lang.TotalPrice" SortExpression="TotalPrice">
                            <ItemTemplate>
                                <asp:Label ID="totalPrice" runat="server"/>
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalPriceTotal" runat="server" Text="Lang.Sum"/>
                            </FooterTemplate>
                        </asp:TemplateField>--%>
                        <asp:TemplateField HeaderText="Lang.ReturnInvoice">
                            <ItemTemplate>
                                <asp:HyperLink runat="server" ID="lnkReturn" CssClass="btn btn-danger"></asp:HyperLink>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Settlement">
                            <ItemTemplate>
                                <asp:HyperLink runat="server" ID="lnkSettlement" CssClass="btn btn-success"></asp:HyperLink>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="Paid" HeaderText="Lang.Status" ItemStyle-HorizontalAlign="Center" SortExpression="Paid" />
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <input type="hidden" runat="server" id="removeIDs" class="removeIDs" />
    <script>
        $(function () {
            $('#print').attr('value', Lang.Print);
            dateSelect('.dateselect');
            $('.monetary')
                .keyup(function() {
                    $(this).val(numberWithCommas(stripCommas($(this).val())));
                });
            $("#bar")
                .prepend(breadcrumb({
                    title: Lang.DistributeCheckout,
                    parent: {
                        title: Lang.MDistribution,
                        url: 'menu/distribution.aspx'
                    }
                }));
            setClassDistribution();
            var cats = {};
            $('.mPersonsDummy option').each(function () {
                cats[$(this).attr('value')] = $(this).text();
            });
            var pcats = {};
            $('.mCatsDummy option').each(function () {
                pcats[$(this).attr('value')] = $(this).text();
            });
            $jQuery1_8('#builder').queryBuilder({
                filters: [
                    {
                        id: 'category',
                        label: Lang.PersonsGroupLable,
                        type: 'integer',
                        input: 'select',
                        values: cats,
                        operators: ['equal', 'not_equal']
                    },
                    {
                        id: 'pcat',
                        label: Lang.PersonnelGroup,
                        type: 'integer',
                        input: 'select',
                        values: pcats,
                        operators: ['equal', 'not_equal']
                    }
                ]
            });

            // save rules before post back
            $('.doShow').click(function () {
                var rules = $jQuery1_8('#builder').queryBuilder('getRules');
                var rulesStr = JSON.stringify(rules);
                // alert(rulesStr);
                $('.mQueryBuilder').val(rulesStr);
                $('.mQueryBuilderSql').val($jQuery1_8('#builder').queryBuilder('getSQL', false, false).sql);
            });
            //reload saved rules
            $jQuery1_8('#builder').queryBuilder('reset');
            var ruleStr = $('.mQueryBuilder').val();
            if (ruleStr !== '{}' && ruleStr != '') {
                var rule = eval("(" + ruleStr + ")");
                try {
                    $jQuery1_8('#builder').queryBuilder('setRules', rule);
                } catch (e) {
                }
            }
            $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
                makeChosen();
            });
        });
    </script>
</asp:Content>

