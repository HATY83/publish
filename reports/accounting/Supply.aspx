<%@ page uiculture="fa" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_Supply, accounting" %>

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
        <asp:HiddenField ID="GeneralTableName" runat="server" Value="Z_SupplyModel"/>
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
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" OnClientClick="setBranchID()"/>
                </div>
            </div>
        </div>

<%--    <div class="row margin-5-top">
        <div class="col-md-4 col-lg-4 visible-md visible-lg">&nbsp;</div>
        <div class="col-xs-12 col-sm-12 col-md-8 col-lg-8 form-group-container form-col-without-padding">
            <div class="col-xs-12 col-sm-3">
                <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" OnClientClick="setBranchID()"/>
            </div>
        </div>
    </div>--%>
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
            <dx:GridViewDataTextColumn FieldName="SupplyBasedOnFinishedPrice" Caption="Lang.SupplyBasedOnFinishedPrice" Width="200"/>
            <dx:GridViewDataTextColumn FieldName="SupplyBasedOnBuyPrice" Caption="Lang.SupplyBasedOnBuyPrice" Width="200"/>
            <dx:GridViewDataTextColumn FieldName="SupplyBasedOnSalePrice" Caption="Lang.SupplyBasedOnSalePrice"  Width="200" />
            <dx:GridViewDataTextColumn FieldName="BranchName" Caption="Lang.Branch" Visible="true" Width="200"/>
        </Columns>

        <TotalSummary>
            <dx:ASPxSummaryItem FieldName="SupplyBasedOnFinishedPrice" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="SupplyBasedOnBuyPrice" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="SupplyBasedOnSalePrice" SummaryType="Sum" DisplayFormat="{0:n0}"/>
        </TotalSummary>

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

        <SettingsContextMenu Enabled="true" />
        <SettingsPager Position="TopAndBottom">
            <PageSizeItemSettings Items="25, 50, 100" Visible="true" />
        </SettingsPager>
    </dx:ASPxGridView>
    <dx:ASPxGridViewExporter ID="ASPxGridViewExporter1" runat="server" GridViewID="ASPxGridView1" />
    <dx:EntityServerModeDataSource ID="EntityServerModeDataSource1" runat="server" 
        ContextTypeName="ReportsContext" TableName="SupplyModel" OnSelecting="EntityServerModeDataSource1_Selecting"/>

   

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