<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="CalculatePursant, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<%@ Register Src="~/controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
   <%-- <uc1:ReportSetting ID="mReportSetting" runat="server" />--%>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="visitorLable" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Visitor</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mVisitors" runat="server" CssClass="chosen-select chosen-rtl form-control input-sm" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                   <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
<%--                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />--%>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
<%--                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"--%>
<%--                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"--%>
<%--                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />--%>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label4" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.TargetingTitle</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mTargeting" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label7" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.TargetType2</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList runat="server" ID="mTargetType" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.VolumetricTarget" Value="0"></asp:ListItem>
                            <asp:ListItem Text="Lang.CurrencyTarget" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Both" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.VolumetricTarget_Service" Value="3"></asp:ListItem>
                            <asp:ListItem Text="Lang.CurrencyTarget_Service" Value="4"></asp:ListItem>
                            <asp:ListItem Text="Lang.Both_Service" Value="5"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-6 col-lg-6 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-dark-blue btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-dark-blue btn-block" OnClick="doExcel_Click"/>
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block" style="min-height: 30px" value="" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="doTargeting" value="" class="btn btn-xs btn-primary btn-block dotargeting"  style="min-height: 30px"/>
                </div>
            </div>
        </div>
    </div>
<%--        <div class="well callout padding-5">
        <input type="hidden" runat="server" id="mQueryBuilder" class="mQueryBuilder" />
        <input type="hidden" runat="server" id="mQueryBuilderSql" class="mQueryBuilderSql" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mCommodityGroupings" CssClass="mCommodityGroupings"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mPersonGroupings" CssClass="mPersonGroupings"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mCommodityGroup" CssClass="mCommodityGroup"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mPersonGroup" CssClass="mPersonGroup"></asp:DropDownList>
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
    </div>--%>
        <asp:Panel ID="CalculatePursantGridPanel" runat="server" Visible="True">
        <JP:MiniHeader runat="server" Text="Lang.CalculatePursant" ID="CalculatePursantTitle" />
        <div class="row">
            <div class="col-xs-12" id="grid-view-container">
                <asp:GridView ID="CalculatePursantGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="CalculatePursantGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="calculatePursantGrid_Sorting" Font-Size="11px">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="MainGroupName" HeaderText="Lang.MainGroupName" ItemStyle-CssClass="tl align-center with-50" SortExpression="MainGroupName" >
                        <ItemStyle Width="80px"></ItemStyle>     
                        </asp:BoundField >
                        <asp:BoundField DataField="MainGroupTarget" HeaderText="Lang.MainGroupTarget" ItemStyle-CssClass="tl align-center" SortExpression="MainGroupTarget">
                        <ItemStyle Width="150px"></ItemStyle>     
                        </asp:BoundField >
                        <asp:BoundField DataField="SubGroupName" HeaderText="Lang.SubGroupName" ItemStyle-CssClass="tl align-center with-50" SortExpression="SubGroupName" >
                            <ItemStyle Width="200px"></ItemStyle>
                            </asp:BoundField >
                        <asp:TemplateField HeaderText="Lang.SubGroupTarget" ItemStyle-CssClass="tl align-center" SortExpression="SubGroupTarget">
                            <ItemTemplate>
                                <asp:Label ID="Label1" runat="server" Text='<%#Eval("SubGroupTarget") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalSubGroupTarget" runat="server" Text="0" />
                            </FooterTemplate>
                            <ItemStyle Width="120px"></ItemStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="DailyTarget" HeaderText="Lang.DailyTarget" ItemStyle-CssClass="tl align-center" SortExpression="DailyTarget" />
                        <asp:TemplateField HeaderText="Lang.SaleAmount1" ItemStyle-CssClass="tl align-center" SortExpression="SaleAmount">
                            <ItemTemplate>
                                <asp:Label ID="Label1" runat="server" Text='<%#Eval("SaleAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalSaleAmount" runat="server" Text="0" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="TargetPercent" HeaderText="Lang.TargetPercent" ItemStyle-CssClass="tl align-center" SortExpression="TargetPercent" />
                        <asp:BoundField DataField="CommissionPercent" HeaderText="Lang.CommissionPercent" ItemStyle-CssClass="tl align-center" SortExpression="CommissionPercent" />
                         <asp:TemplateField HeaderText="Lang.CommissionAmount" ItemStyle-CssClass="tl align-center" SortExpression="CommissionAmount">
                            <ItemTemplate>
                                <asp:Label ID="Label1" runat="server" Text='<%#Eval("CommissionAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalCommissionAmount" runat="server" Text="0" />
                            </FooterTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>

<asp:Panel ID="CalculateServicePursantGridPanel" runat="server" Visible="False">
        <JP:MiniHeader runat="server" Text="Lang.CalculateServicePursant" ID="CalculateServicePursantTitle" />
        <div class="row">
            <div class="col-xs-12" id="grid-view-container2">
                <asp:GridView ID="CalculateServicePursantGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="CalculateServicePursantGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="CalculateServicePursantGrid_Sorting" Font-Size="11px">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="ServiceCode" HeaderText="Lang.Code" ItemStyle-CssClass="tl align-center with-50" SortExpression="ServiceCode" ></asp:BoundField >
                        <asp:BoundField DataField="ServiceName" HeaderText="Lang.Title" ItemStyle-CssClass="tl align-center with-50" SortExpression="ServiceName" >
                           
                        </asp:BoundField >
                        <asp:TemplateField HeaderText="Lang.TargetingTitle" ItemStyle-CssClass="tl align-center" SortExpression="MainServiceTarget">
                            <ItemTemplate>
                                <asp:Label ID="Label1" runat="server" Text='<%#Eval("MainServiceTarget") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalServiceTarget" runat="server" Text="0" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="DailyTarget" HeaderText="Lang.DailyTarget" ItemStyle-CssClass="tl align-center" SortExpression="DailyTarget" />
                        <asp:TemplateField HeaderText="Lang.SaleAmount" ItemStyle-CssClass="tl align-center" SortExpression="SaleAmount">
                            <ItemTemplate>
                                <asp:Label ID="Label1" runat="server" Text='<%#Eval("SaleAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalSaleAmount" runat="server" Text="0" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="TargetPercent" HeaderText="Lang.TargetPercent" ItemStyle-CssClass="tl align-center" SortExpression="TargetPercent" />
                        <asp:BoundField DataField="CommissionPercent" HeaderText="Lang.CommissionPercent" ItemStyle-CssClass="tl align-center" SortExpression="CommissionPercent" />
                         <asp:TemplateField HeaderText="Lang.CommissionAmount" ItemStyle-CssClass="tl align-center" SortExpression="CommissionAmount">
                            <ItemTemplate>
                                <asp:Label ID="Label1" runat="server" Text='<%#Eval("CommissionAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalCommissionAmount" runat="server" Text="0" />
                            </FooterTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    
            <div class="row margin-5-top">
            <div class="col-md-9 visible-md visible-lg">
                <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
                <asp:Label runat="server" ID="msgSuccess" CssClass="label-30 alert alert-success block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 form-group-container form-col-without-padding">
                <div class="col-xs-4">
                    <asp:CheckBox runat="server" ID="VolumetricTarget"/>
                    <asp:Label ID="Label5" runat="server" CssClass="control-label col-one-sixth-aligned">Lang.VolumetricTarget</asp:Label>
                </div>
                 <div class="col-xs-8">
                    <asp:Button ID="doSave" runat="server" Text="Lang.InsertPursantInFish" CssClass="btn btn-xs btn-info btn-block" OnClick="doSave_OnClick"/>
                </div>
            </div>
        </div>
    <script>
        $(function () {

            $('#print').attr('value', Lang.Print);
            $('#doTargeting').attr('value', Lang.Targeting);
            $('#print').click(function () {
                var title = Lang.CalculatePursant;
                if ($('#<%=mVisitors.ClientID %>').val() != '') {
                    title += ' - ' + Lang.Visitor + ': ' + $('#<%=mVisitors.ClientID %> option:selected').text();
                }
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    title += ' - ' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    title += ' - ' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                printTable('.ScrollPanelCartable', '', title);
            });
            $('#doTargeting').click(function() {
                window.open('list.aspx?table=targeting&view=targetings');
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            });
            dateSelect('.dateselect');
            $('.monetary').keyup(function () {
                $(this).val(numberWithCommas(stripCommas($(this).val())));
            });
            $("#bar").prepend(breadcrumb({
                title: Lang.CalculatePursant,
                parent: {
                    title: Lang.MDistribution,
                    url: 'menu/distribution.aspx'
                }
            }));
            setClassDistribution();
            //var sgg = {};
            //$('.mCommodityGroupings option').each(function () {
            //    sgg[$(this).attr('value')] = $(this).text();
            //});
            //var pgg = {};
            //$('.mPersonGroupings option').each(function () {
            //    pgg[$(this).attr('value')] = $(this).text();
            //});
            //var cog = {};
            //$('.mCommodityGroup option').each(function () {
            //    cog[$(this).attr('value')] = $(this).text();
            //});
            //var peg = {};
            //$('.mPersonGroup option').each(function () {
            //    peg[$(this).attr('value')] = $(this).text();
            //});
            ////if ($jQuery1_8('#builder').length > 0)
            //$jQuery1_8('#builder').queryBuilder({
            //    filters: [
            //        {
            //            id: 'SGCategory',
            //            label: Lang.ServiceGroupLable,
            //            type: 'integer',
            //            input: 'select',
            //            values: sgg,
            //            operators: ['equal', 'not_equal']
            //        },
            //        {
            //            id: 'PGCategory',
            //            label: Lang.PersonsGroupLable,
            //            type: 'integer',
            //            input: 'select',
            //            values: pgg,
            //            operators: ['equal', 'not_equal']
            //        },
            //        {
            //            id: 'SCategory',
            //            label: Lang.ServiceType,
            //            type: 'integer',
            //            input: 'select',
            //            values: cog,
            //            operators: ['equal', 'not_equal']
            //        },
            //        {
            //            id: 'PCategory',
            //            label: Lang.PersonnelGroup,
            //            type: 'integer',
            //            input: 'select',
            //            values: peg,
            //            operators: ['equal', 'not_equal']
            //        }
            //    ]
            //});
            // save rules before post back
            //$('.doShow').click(function () {
            //    var rules = $jQuery1_8('#builder').queryBuilder('getRules');
            //    var rulesStr = JSON.stringify(rules);
            //    // alert(rulesStr);
            //    $('.mQueryBuilder').val(rulesStr);
            //    $('.mQueryBuilderSql').val($jQuery1_8('#builder').queryBuilder('getSQL', false, false).sql);
            //});
            ////reload saved rules
            //$jQuery1_8('#builder').queryBuilder('reset');
            //var ruleStr = $('.mQueryBuilder').val();
            //if (ruleStr !== '{}' && ruleStr != '') {
            //    var rule = eval("(" + ruleStr + ")");
            //    try {
            //        $jQuery1_8('#builder').queryBuilder('setRules', rule);
            //    } catch (e) {
            //    }
            //}
            $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
                makeChosen();
            });

        });
    </script>
</asp:Content>

