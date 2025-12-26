<%@ page uiculture="fa" title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_commodityinventorymanagement, accounting" %>

<%@ Register Assembly="DevExpress.Web.v24.1, Version=24.1.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Data.Linq" TagPrefix="dx" %>
<%@ Register Assembly="DevExpress.Web.v24.1, Version=24.1.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Web" TagPrefix="dx" %>
<%@ Register Src="../../controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <div class="branchname">
        <input type="hidden" id="BranchID" name="BranchID" value="@BranchID"/>
        <label id="BranchError" class="error-title" runat="server"></label>
        <span class="choosBranchLabel"></span>
        <asp:HiddenField ID="BID" runat="server" />
        <asp:HiddenField ID="HasBranch" runat="server" />
        <asp:HiddenField ID="GeneralTableName" runat="server" Value="Z_CommodityInventoryManagementModel"/>
    </div>
    <asp:Panel ID="panelDBs" runat="server" CssClass="well callout padding-5 hidden">
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.DataBase</asp:Label>
                </h5>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <asp:CheckBoxList runat="Server" ID="mDBList" Visible="false" RepeatLayout="Flow" RepeatDirection="Horizontal" />
            </div>
        </div>
    </asp:Panel>
    <div class="well callout padding-5">
        <asp:Label ID="Label4" runat="server" >Lang.FirstPeriod</asp:Label>
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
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
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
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
            <asp:CheckBox runat="server" ID="CalcOnFirstPeriod" Text="Lang.BasedOnFirstPeriod" Checked="False" />
        </div>
        <asp:Label ID="Label1" runat="server" >Lang.SecondPeriod</asp:Label>
        <div class="row">
                
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label11" runat="server" AssociatedControlID="mFromExpireDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromExpireDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="MaskedEditExtender1" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label12" runat="server" AssociatedControlID="mToExpireDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToExpireDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="MaskedEditExtender2" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>

            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <asp:CheckBox runat="server" ID="OnlyAvailable" Text="Lang.AvailableService" Checked="true" />
            </div>
        </div>

    <div class="row margin-5-top">
        <div class="col-md-4 col-lg-4 visible-md visible-lg">&nbsp;</div>
        <div class="col-xs-12 col-sm-12 col-md-8 col-lg-8 form-group-container form-col-without-padding">
            <div class="col-xs-12 col-sm-3">
                <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" OnClientClick="setBranchID()"/>
            </div>
        </div>
    </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>

<dx:ASPxGridView ID="ASPxGridView1" runat="server" Theme="MaterialCompact" KeyFieldName="ID"  
        Width="100%" RightToLeft="true"
        OnCustomColumnDisplayText ="ASPxGridView1_CustomColumnDisplayText"
        OnCustomUnboundColumnData="ASPxGridView1_CustomUnboundColumnData"
        
        OnFilterControlColumnsCreated="grid_FilterControlColumnsCreated"

        DataSourceID="EntityServerModeDataSource1"

        AutoGenerateColumns="False" Visible="false" CssClass="ASPxGridView-margin-bottom">

        <SettingsExport EnableClientSideExportAPI="true"/>
        <Toolbars>
            <dx:GridViewToolbar>
                <Items>
                    <dx:GridViewToolbarItem Command="ShowCustomizationWindow" />
                    <dx:GridViewToolbarItem Command="ExportToPdf" />
                    <dx:GridViewToolbarItem Command="ExportToDocx" />
                    <dx:GridViewToolbarItem Command="ExportToXlsx" />
                </Items>
            </dx:GridViewToolbar>
        </Toolbars>
        <Columns>
            <dx:GridViewDataTextColumn FieldName="Number" VisibleIndex="0" UnboundType="String" Caption="Lang.Row" Width="80" FixedStyle="Left"/>  
            <dx:GridViewDataTextColumn FieldName="Title" Caption="Lang.Title" Width="350" FixedStyle="Left"/>
            <dx:GridViewDataTextColumn FieldName="Type" Caption="Lang.Type" Width="100"/>
            <dx:GridViewDataTextColumn FieldName="Code" Caption="Lang.Code"  Width="100" />
            <dx:GridViewDataTextColumn FieldName="GenericCode" Caption="Lang.GenericCode" Visible="true" Width="100"/>
            <dx:GridViewDataCheckColumn FieldName="CoverPrice" Caption="Lang.CoverPrice" Visible="true" Width="90"/>
            <dx:GridViewDataTextColumn FieldName="FirstPeriod" Caption="Lang.Sale Lang.FirstPeriod" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="SecondPeriod" Caption="Lang.Sale Lang.SecondPeriod" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="RemainAmount" Caption="Lang.TotalInventory" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="RequiredAmount" Caption="Lang.ExcessOrDeficit Lang.Ratio Lang.To2 Lang.SecondPeriod" Visible="true" Width="180"/>
            <dx:GridViewDataTextColumn FieldName="Deterioration" Caption="Lang.Deterioration Lang.Ratio Lang.To2 Lang.SecondPeriod" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="BarCode" Caption="Lang.Barcode" Visible="false" Width="200"/>
            <dx:GridViewDataTextColumn FieldName="IrcCode" Caption="Lang.IrcCode" Visible="false" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="Leaf" Caption="Lang.MainGroup" Visible="false" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="Parent" Caption="Lang.MiddleGroup" Visible="false" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="Root" Caption="Lang.RootGroup" Visible="false" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="BranchName" Caption="Lang.Branch" Visible="true" Width="200"/>
        </Columns>

        <TotalSummary>
            <dx:ASPxSummaryItem FieldName="FirstPeriod" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="SecondPeriod" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="RemainAmount" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="RequiredAmount" SummaryType="Sum" DisplayFormat="{0:n0}"/>
        </TotalSummary>

        <GroupSummary>
            <dx:ASPxSummaryItem FieldName="FirstPeriod" SummaryType="Sum" ShowInGroupFooterColumn="FirstPeriod" DisplayFormat="<b>{0:n0}</b>"/>
            <dx:ASPxSummaryItem FieldName="SecondPeriod" SummaryType="Sum" ShowInGroupFooterColumn="SecondPeriod" DisplayFormat="<b>{0:n0}</b>"/>

            <dx:ASPxSummaryItem FieldName="RemainAmount" SummaryType="Sum" ShowInGroupFooterColumn="RemainAmount" DisplayFormat="<b>{0:n0}</b>"/>
<%--            <dx:ASPxSummaryItem FieldName="RemainAmount" SummaryType="Average" DisplayFormat="میانگین موجودی کل = {0}"/>
            <dx:ASPxSummaryItem FieldName="RemainAmount" SummaryType="Min" DisplayFormat="کمترین موجودی کل = {0}"/>--%>
            <dx:ASPxSummaryItem FieldName="RequiredAmount" ShowInGroupFooterColumn="RequiredAmount" SummaryType="Sum" DisplayFormat="<b>{0:n0}</b>"/>
            <%--<dx:ASPxSummaryItem FieldName="RequiredAmount" SummaryType="Max" DisplayFormat="بیشترین مازاد یا کسری = {0}"/>--%>
        </GroupSummary>

        <Settings ShowFooter="true" ShowFilterRow="true" ShowFilterRowMenu="true" AutoFilterCondition="Contains"
            ShowFilterBar="Visible" ShowGroupPanel="true"
            HorizontalScrollBarMode="Auto" ShowGroupFooter="VisibleAlways"
            VerticalScrollBarMode="Auto" VerticalScrollableHeight="400" />

        <SettingsPopup>
            <FilterControl AutoUpdatePosition="False"></FilterControl>
        </SettingsPopup>

        <SettingsResizing ColumnResizeMode="Control" Visualization="Postponed" />

        <SettingsSearchPanel Visible="true" />
        <SettingsFilterControl ViewMode="VisualAndText" AllowHierarchicalColumns="true" ShowAllDataSourceColumns="false" MaxHierarchyDepth="1" />
        <SettingsBehavior FilterRowMode="OnClick" AllowEllipsisInText="true" AllowGroup="true" EnableCustomizationWindow="true" />
        <Styles>
            <AlternatingRow Enabled="true" />
            <Footer BackColor="Green" ForeColor="White" Font-Bold="true"/>
            <GroupFooter ForeColor="Blue" />
        </Styles>

<%--        <FormatConditions>
            <dx:GridViewFormatConditionTopBottom FieldName="SalePrice" Rule="TopPercent" Threshold="20" Format="RedText" />
            <dx:GridViewFormatConditionTopBottom FieldName="SalePrice" Rule="TopPercent" Threshold="20" Format="BoldText" />
            <dx:GridViewFormatConditionTopBottom FieldName="SalePrice" Rule="BottomPercent" Threshold="20" Format="GreenText" />
            <dx:GridViewFormatConditionTopBottom FieldName="SalePrice" Rule="BottomPercent" Threshold="20" Format="BoldText" />

            <dx:GridViewFormatConditionHighlight FieldName="BuyPrice" Expression="[BuyPrice] > 0" Format="GreenFillWithDarkGreenText" />
            <dx:GridViewFormatConditionTopBottom FieldName="BuyPrice" Rule="TopItems" Threshold="15" Format="BoldText" />

            <dx:GridViewFormatConditionTopBottom FieldName="Available" Rule="AboveAverage" Format="ItalicText" />
            <dx:GridViewFormatConditionTopBottom FieldName="Available" Rule="AboveAverage" Format="RedText" />

            <dx:GridViewFormatConditionIconSet FieldName="TotalValue" Format="Arrows5Colored" />
        </FormatConditions>--%>

        <SettingsContextMenu Enabled="true" />
        <SettingsPager Position="TopAndBottom">
            <PageSizeItemSettings Items="25, 50, 100" Visible="true" />
        </SettingsPager>
    </dx:ASPxGridView>
    <dx:ASPxGridViewExporter ID="ASPxGridViewExporter1" runat="server" GridViewID="ASPxGridView1" />
    <dx:EntityServerModeDataSource ID="EntityServerModeDataSource1" runat="server" 
        ContextTypeName="ReportsContext" TableName="CommodityInventoryManagementModel" OnSelecting="EntityServerModeDataSource1_Selecting"/>

   

    <asp:PlaceHolder runat="server" ID="mH"></asp:PlaceHolder>
    <script type="text/javascript" src="../../js/jsexport/tableExport.js"></script>
      <script type="text/javascript" src="../../js/jsexport/jquery.base64.js"></script>
      <script type="text/javascript" src="../../js/jsexport/html2canvas.js"></script>
      <script type="text/javascript" src="../../js/jsexport/sprintf.js"></script>
      <script type="text/javascript" src="../../js/jsexport/jspdf.js"></script>
      <script type="text/javascript" src="../../js/jsexport/base64.js"></script>
    <script>

        var hasBranch;
        $(function () {

            dateSelect('.dateselect');

            $('.monetary').keyup(function () {
                $(this).val(numberWithCommas(stripCommas($(this).val())));
            });

            $("#bar").prepend(breadcrumb({
                title: Lang.ServiceReport,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();

            $('.doShow').click(function () {
                var rules = $jQuery1_8('#builder').queryBuilder('getRules');
                var rulesStr = JSON.stringify(rules);
                // alert(rulesStr);
                $('.mQueryBuilder').val(rulesStr);
                $('.mQueryBuilderSql').val($jQuery1_8('#builder').queryBuilder('getSQL', false, false).sql);
            });

            $(".choosBranchLabel").text(Lang.SelectBranch);
            hasBranch = getAllBranch("<%= ResolveClientUrl("~/") %>");
            var selectedBranches;
            if ($("#<%=BID.ClientID%>").val())
                selectedBranches = $("#<%=BID.ClientID%>").val().split(',').map(Number);
            else
                selectedBranches = new Array();
            $('#branches').val(selectedBranches).trigger('change');

        });

        function setBranchID() {
            $("#<%=BID.ClientID%>").val($("#BranchID").val());
            $("#<%=HasBranch.ClientID%>").val(hasBranch);
        }

    </script>
</asp:Content>


