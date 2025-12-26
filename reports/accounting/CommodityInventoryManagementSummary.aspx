<%@ page uiculture="fa" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_CommodityInventoryManagementSummary, accounting" %>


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




    <dx:ASPxGridView ID="ASPxGridView1" runat="server" Theme="MaterialCompact" DataSourceID="SqlDataSource1" KeyFieldName="ID"
        Width="100%" RightToLeft="true" CssClass="ASPxGridView-margin-bottom"
        OnCustomUnboundColumnData ="ASPxGridView1_CustomUnboundColumnData"
        OnDataBound="ASPxGridView1_DataBound"
        OnCustomColumnDisplayText ="ASPxGridView1_CustomColumnDisplayText" Visible="false">

<%--        <Columns>
            <dx:GridViewDataTextColumn FieldName="Total" UnboundType="Decimal" />
        </Columns>--%>

        <TotalSummary>
            <dx:ASPxSummaryItem FieldName="TotalMM" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="TotalKK" SummaryType="Sum" DisplayFormat="{0:n0}"/>
        </TotalSummary>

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

        <Settings ShowFooter="true" ShowFilterRow="true" ShowFilterRowMenu="true" AutoFilterCondition="Contains"
            ShowFilterBar="Visible" ColumnMinWidth="130"
            HorizontalScrollBarMode="Auto" ShowGroupFooter="VisibleAlways"
            VerticalScrollBarMode="Auto" VerticalScrollableHeight="400" />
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
    <asp:SqlDataSource ID="SqlDataSource1" runat="server" >
    </asp:SqlDataSource>















   <%-- <dx:ASPxButton ID="DataAwareExportButton" runat="server" 
        Text="Lang.GBExcel" onclick="DataAwareExportButton_Click"/>

    <dx:ASPxPivotGrid ID="ASPxPivotGrid1" runat="server" OptionsData-DataProcessingEngine="Optimized" OptionsFilter-FilterPanelMode="Prefilter"
        DataSourceID="EntityServerModeDataSource1" 
        OnCustomUnboundFieldData="ASPxPivotGrid1_CustomUnboundFieldData"
        OnCustomCellDisplayText="ASPxPivotGrid1_CustomCellDisplayText"
        Width="100%" Theme="MaterialCompact" KeyFieldName="ID">
        <Fields>
            <dx:PivotGridField Area="RowArea" AreaIndex="0" UnboundType="String"
                      FieldName="Row" Caption="Lang.Row" ID="fieldRow" Width="80">

            </dx:PivotGridField>

            <dx:PivotGridField Area="RowArea" AreaIndex="1" Caption="Lang.Title" ID="fieldDrugName" Width="80">
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="Title"/>
                </DataBindingSerializable>
            </dx:PivotGridField>

            <dx:PivotGridField Area="RowArea" AreaIndex="2" Caption="Lang.Code" ID="fieldCode">
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="Code" />
                </DataBindingSerializable>
            </dx:PivotGridField>

            <dx:PivotGridField Area="RowArea" AreaIndex="3" Caption="Lang.RootGroup" ID="fieldRoot">
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="Root" />
                </DataBindingSerializable>
            </dx:PivotGridField>

            <dx:PivotGridField Area="RowArea" AreaIndex="4" Caption="Lang.CoverPrice" ID="fieldCoverPrice">
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="CoverPrice" />
                </DataBindingSerializable>
            </dx:PivotGridField>
            
            <dx:PivotGridField Area="ColumnArea" AreaIndex="0" Caption="Lang.Branch" ID="fieldBranchName" >
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="BranchName" />
                </DataBindingSerializable>
            </dx:PivotGridField>
            <dx:PivotGridField Area="DataArea" AreaIndex="0" Caption="Lang.Supply" ID="fieldTotal"  >
                <HeaderStyle ForeColor="Blue" />
               <Options AllowSort="False" AllowFilter="True" AllowSortBySummary="True" />
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="RemainAmount" />
                </DataBindingSerializable>
            </dx:PivotGridField>
            <dx:PivotGridField Area="DataArea" AreaIndex="1" Caption="Lang.Sale Lang.FirstPeriod" ID="fieldSale"  >
                <HeaderStyle ForeColor="Blue" />
                <DataBindingSerializable>
                    <dx:DataSourceColumnBinding ColumnName="FirstPeriod" />
                </DataBindingSerializable>
            </dx:PivotGridField>
        </Fields>
        <OptionsPager RowsPerPage="10" />
        <OptionsView ShowFilterHeaders="True" ShowFilterSeparatorBar="True" EnableFilterControlPopupMenuScrolling="true" HorizontalScrollBarMode="Auto" />
    </dx:ASPxPivotGrid>
    <dx:ASPxPivotGridExporter ID="ASPxPivotGridExporter1" runat="server" ASPxPivotGridID="ASPxPivotGrid1">
    </dx:ASPxPivotGridExporter>

    <dx:EntityServerModeDataSource ID="EntityServerModeDataSource1" runat="server" 
        ContextTypeName="ReportsContext" TableName="CommodityInventoryManagementModel" OnSelecting="EntityServerModeDataSource1_Selecting"/>

   --%>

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