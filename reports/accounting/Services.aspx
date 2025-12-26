<%@ page uiculture="fa" title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_Services, accounting" %>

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
        <asp:HiddenField ID="GeneralTableName" runat="server" Value="Z_ServicesModel"/>
    </div>
<%--    <div class="sname">
        <input type="hidden" id="ServiceID" name="SID" value="@SID"/>
        <asp:HiddenField ID="SID" runat="server" />
    </div>--%>
    <div>
        <select id="multiSelect" multiple="multiple"></select>
        <asp:HiddenField ID="SID" runat="server" />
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
                    <asp:Label ID="Label7" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Based</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList runat="server" ID="ddlBy" CssClass="chosen-select chosen-rtl" AutoPostBack="True">
                            <asp:ListItem Text="Lang.WTNormal" Value="0"></asp:ListItem>
                            <asp:ListItem Text="Lang.IncomeOutcomeDetail" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.PurchaseRequest" Value="2"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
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

<%--            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.CommodityName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <input type="text" runat="server" id="mServiceName" class="mservicename form-control input-sm" />
                        <input type="hidden" runat="server" id="mServiceCode" class="mservicecode" />
                        <asp:DropDownList ID="mServiceName" runat="server" CssClass=" mServiceName chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>--%>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Store</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mStores" runat="server" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>


            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" id="FromExpireDate" runat="server">
                <div class="form-group">
                    <asp:Label ID="Label11" runat="server" AssociatedControlID="mFromExpireDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ExpireDateFrom</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromExpireDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="MaskedEditExtender1" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" id="ToExpireDate" runat="server">
                <div class="form-group">
                    <asp:Label ID="Label12" runat="server" AssociatedControlID="mToExpireDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ExpireDateTo</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToExpireDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="MaskedEditExtender2" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <asp:Label ID="TotalValueBaseOn" runat="server">Lang.TotalValueBaseOn :</asp:Label>
                <%--                <asp:RadioButton ID="TotalValueBaseOnBuyPrice" runat="server" GroupName="toalValue" Text="Lang.BuyPrice" Checked="true"/>
                <asp:RadioButton ID="TotalValueBaseOnSalePrice" runat="server" GroupName="toalValue" Text="Lang.SalePrice" />
                <asp:RadioButton ID="TotalValueBaseOnConsumerPrice" runat="server" GroupName="toalValue" Text="Lang.ConsumerPrice" />--%>
                <%--<asp:CheckBox runat="server" ID="TotalValueBaseOnSalePrice" Text="Lang.TotalValueBaseOnSalePrice" />--%>
                <asp:CheckBox runat="server" ID="TotalValueBaseOnConsumerPrice" Text="Lang.ConsumerPrice" />
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container">
                <asp:CheckBox runat="server" ID="ShowWithoutOutcome" Text="Lang.ShowWithoutOutcome" />
                <asp:CheckBox runat="server" ID="OnlyAvailable" Text="Lang.AvailableService" Checked="true" />
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12 col-sm-12 col-md-12 col-md-6 col-lg-3 form-group-container" id="AmountWhere" runat="server">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label ID="Label6" runat="server">Lang.Supply</asp:Label>
                        <asp:Label ID="Label4" runat="server">Lang.From</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-3 form-col-without-padding">
                        <asp:TextBox ID="mFromRemain" runat="server" CssClass="T2 form-control input-sm"></asp:TextBox>
                    </div>
                    <div class="left-aligned-label control-label col-xs-12 col-sm-2">
                        <asp:Label ID="Label9" runat="server">Lang.To</asp:Label>
                    </div>
                    <div class="col-xs-12 col-sm-3 form-col-without-padding">
                        <asp:TextBox ID="mToRemain" runat="server" CssClass="T2 form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <asp:CheckBox runat="server" ID="mShowServiceOnTheOrderPoint" Text="Lang.ShowServiceOnTheOrderPoint" />
            </div>
            <div hidden class="col-xs-12 col-sm-12 col-md-12 col-lg-9" runat="server" id="columnCheckBox">
                <asp:CheckBox runat="server" ID="mShowBuyPrice" Text="Lang.BuyPrice" Checked="true" CssClass="buyprice" />
                <asp:CheckBox runat="server" ID="mShowSalePric" Text="Lang.SalePrice" Checked="true" />
                <asp:CheckBox runat="server" ID="mShowAvailable" Text="Lang.StoreStock" Checked="true" />
                <asp:CheckBox runat="server" ID="mShowTotalValue" Text="Lang.TotalValueBaseOnBuyPrice" Checked="true" CssClass="buyprice" />
                <asp:CheckBox runat="server" ID="mShowTotalValueBaseOnSalePrice" Text="Lang.TotalValueBaseOnSalePrice" Checked="true" />
                <asp:CheckBox runat="server" ID="mShowConsumerPrice" Text="Lang.ConsumerPrice" Checked="false" />
                <asp:CheckBox runat="server" ID="mShowProfitPercent" Text="Lang.ProfitPercent" Checked="false" CssClass="buyprice" />
                <asp:CheckBox runat="server" ID="mShowExpireDate" Text="Lang.ExpirationDate" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowInitialAmount" Text="Lang.IsStartingAmount" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowIncome" Text="Lang.NumberOfInputs" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowOutcome" Text="Lang.NumberOfOutputs" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowBarcode" Text="Lang.Barcode" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowGenericCode" Text="Lang.GenericCode" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowStoreLayoutTitle" Text="Lang.Order" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowLeaf" Text="Lang.MainGroup" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowParent" Text="Lang.MiddleGroup" Checked="False" />
                <asp:CheckBox runat="server" ID="mShowRoot" Text="Lang.RootGroup" Checked="False" />
            </div>
        </div>
    <div class=" padding-5" id="GroupingPanle" runat="server">
        <input type="hidden" runat="server" id="mQueryBuilder" class="mQueryBuilder" />
        <input type="hidden" runat="server" id="mQueryBuilderSql" class="mQueryBuilderSql" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mServiceGroupings" CssClass="mServiceGroupings"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mServiceGroup" CssClass="mServiceGroup"></asp:DropDownList>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.Groups</asp:Label>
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
    <div class="row margin-5-top">
        <div class="col-md-4 col-lg-4 visible-md visible-lg">&nbsp;</div>
        <div class="col-xs-12 col-sm-12 col-md-8 col-lg-8 form-group-container form-col-without-padding">
            <div class="col-xs-12 col-sm-3">
                <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" OnClientClick="setBranchID()"/>
            </div>
            <div runat="server" class="col-xs-12 col-sm-6" id="CraetePurchaseRequestDiv" visible="False">
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="CraetePurchaseRequest" runat="server" Text="Lang.CreatePurchaseRequest" CssClass="btn btn-xs btn-primary btn-block craetepurchaserequest" OnClick="CreatePurchaseRequest_Click" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <input type="Button" id="PurchaseRequestPrint" class="btn btn-primary btn-block purchaserequestprint" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <input type="Button" id="PurchaseRequestXls" class="btn btn-primary btn-block purchaserequestxls" value="XLS" />
                </div>
                <input type="hidden" runat="server" id="PurchaseRequestId" class="purchaserequestid" />
            </div>
            <div class="col-xs-12 col-sm-3">
                <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" OnClientClick="excelClicked()" Enabled="false" />
            </div>
            <div class="col-xs-12 col-sm-3">
                <input type="button" id="Print" style="height: 30px" class="btn btn-primary print" runat="server" value="" />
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
            <dx:GridViewDataTextColumn FieldName="Code" Caption="Lang.Code" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="ServiceName" Caption="Lang.Service"  Width="350" FixedStyle="Left"/>
            <dx:GridViewDataTextColumn FieldName="ExpireDate" Caption="Lang.ExpirationDate" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="BuyPrice" Caption="Lang.BuyPrice" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="ProfitPercent" Caption="Lang.ProfitPercent" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="SalePrice" Caption="Lang.SalePrice" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="ConsumerPrice" Caption="Lang.ConsumerPrice" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="ProfitMargin" Caption="Lang.ProfitMargin" Width="80"/>
            <dx:GridViewDataTextColumn FieldName="InitialAmount" Caption="Lang.IsStartingAmount" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="Income" Caption="Lang.NumberOfInputs" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="Outcome" Caption="Lang.NumberOfOutputs" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="Available" Caption="Lang.StoreStock" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="TotalValue" Caption="Lang.TotalValueBaseOnBuyPrice" Width="180"/>
            <dx:GridViewDataTextColumn FieldName="TotalValueBasedOnSalePrice" Caption="Lang.TotalValueBaseOnSalePrice" Width="180"/>
            <dx:GridViewDataTextColumn FieldName="GenericCode" Caption="Lang.GenericCode" Visible="true" Width="150"/>
            <dx:GridViewDataTextColumn FieldName="StoreLayoutTitle" Caption="Lang.Order" Visible="true" Width="100"/>
            <dx:GridViewDataTextColumn FieldName="Leaf" Caption="Lang.MainGroup" Visible="true" Width="100"/>
            <dx:GridViewDataTextColumn FieldName="Parent" Caption="Lang.MiddleGroup" Visible="true" Width="100"/>
            <dx:GridViewDataTextColumn FieldName="Root" Caption="Lang.RootGroup" Visible="true" Width="100"/>
            <dx:GridViewDataTextColumn FieldName="Barcode" Caption="Lang.Barcode" Visible="true" Width="200"/>
            <dx:GridViewDataTextColumn FieldName="BranchName" Caption="Lang.Branch" Visible="true" Width="200"/>
        </Columns>

        <TotalSummary>
            <dx:ASPxSummaryItem FieldName="TotalValue" SummaryType="Sum" DisplayFormat="{0:n0}"/>
            <dx:ASPxSummaryItem FieldName="TotalValueBasedOnSalePrice" SummaryType="Sum" DisplayFormat="{0:n0}"/>
        </TotalSummary>

        <Settings ShowFooter="true" ShowFilterRow="true" ShowFilterRowMenu="true" 
            ShowFilterBar="Visible" ShowGroupPanel="true"
            HorizontalScrollBarMode="Auto"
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
        ContextTypeName="ReportsContext" TableName="ServicesModel" OnSelecting="EntityServerModeDataSource1_Selecting"/>

    <asp:Panel ID="voucherDetailPanel" runat="server" Visible="False">
        <JP:MiniHeader runat="server" Text="Lang.ServiceReport" ID="mGridTitle" />
        <div class="row">
            <div class="col-xs-3">
                <div class="d-flex flex-row align-items-center justify-content-start mb-3 paginationSelect">
                    <asp:Label runat="server" AssociatedControlID="PageSizeList">Lang.RowCountShownInPage</asp:Label>
                    <asp:DropDownList id="PageSizeList"
                        AutoPostBack="True"
                        OnSelectedIndexChanged="Selection_Page_Change"
                        runat="server" >
                        <asp:ListItem Selected="True">25</asp:ListItem>
                        <asp:ListItem>50</asp:ListItem>
                        <asp:ListItem>100</asp:ListItem>
                        <asp:ListItem>500</asp:ListItem>
                        <asp:ListItem>1000</asp:ListItem>
                        <asp:ListItem>5000</asp:ListItem>
                        <asp:ListItem>10000</asp:ListItem>
                    </asp:DropDownList>
                </div>
            </div>
            <div class="col-xs-12" id="grid-view-container">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="mGrid_Sorting" AllowCustomPaging="true" AllowPaging="true" PageSize="25"  ShowFooter="false" 
                    OnPageIndexChanging="mGrid_PageIndexChanging" PagerSettings-Mode="NumericFirstLast" PagerSettings-Position ="TopAndBottom">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
<%--                                <%# Container.DataItemIndex + 1 %>--%>
                                <asp:Label ID="lblRowNumber" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="Code" HeaderText="Lang.Code" ItemStyle-HorizontalAlign="Center" SortExpression="Code" />
                        <asp:BoundField DataField="ServiceName" HeaderText="Lang.Service" ItemStyle-HorizontalAlign="Center" SortExpression="ServiceName" />
                        <asp:BoundField HeaderText="Lang.ExpirationDate" ItemStyle-HorizontalAlign="Center" SortExpression="ExpireDate" />
                        <asp:BoundField DataField="BuyPrice" HeaderText="Lang.BuyPrice" ItemStyle-HorizontalAlign="Center" SortExpression="BuyPrice" />
                        <asp:BoundField DataField="ProfitPercent" HeaderText="Lang.ProfitPercent" ItemStyle-HorizontalAlign="Center" SortExpression="ProfitPercent" />
                        <asp:BoundField DataField="SalePrice" HeaderText="Lang.SalePrice" ItemStyle-HorizontalAlign="Center" SortExpression="SalePrice" />
                        <asp:BoundField DataField="ConsumerPrice" HeaderText="Lang.ConsumerPrice" ItemStyle-HorizontalAlign="Center" SortExpression="ConsumerPrice" />
                        <asp:BoundField DataField="InitialAmount" HeaderText="Lang.IsStartingAmount" ItemStyle-HorizontalAlign="Center" SortExpression="InitialAmount" />
                        <asp:BoundField DataField="Income" HeaderText="Lang.NumberOfInputs" ItemStyle-HorizontalAlign="Center" SortExpression="Income" />
                        <asp:BoundField DataField="Outcome" HeaderText="Lang.NumberOfOutputs" ItemStyle-HorizontalAlign="Center" SortExpression="Outcome" />
                        <asp:BoundField DataField="Available" HeaderText="Lang.StoreStock" ItemStyle-HorizontalAlign="Center" SortExpression="Available" />
                        <asp:TemplateField HeaderText="Lang.TotalValueBaseOnBuyPrice" SortExpression="TotalValue">
                            <ItemTemplate>
                                <asp:Label ID="Label8" runat="server" Text="" />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalTotalValue" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.TotalValueBaseOnSalePrice" SortExpression="TotalValueBaseOnSalePrice">
                            <ItemTemplate>
                                <asp:Label ID="Label10" runat="server" Text="" />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalTotalValueBaseOnSalePrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="GenericCode" HeaderText="Lang.GenericCode" ItemStyle-HorizontalAlign="Center" SortExpression="GenericCode" />
                        <asp:BoundField DataField="StoreLayoutTitle" HeaderText="Lang.Order" ItemStyle-HorizontalAlign="Center" SortExpression="StoreLayoutTitle" />
                        <asp:BoundField DataField="Leaf" HeaderText="Lang.MainGroup" ItemStyle-HorizontalAlign="Center" SortExpression="Leaf" />
                        <asp:BoundField DataField="Parent" HeaderText="Lang.MiddleGroup" ItemStyle-HorizontalAlign="Center" SortExpression="Parent" />
                        <asp:BoundField DataField="Root" HeaderText="Lang.RootGroup" ItemStyle-HorizontalAlign="Center" SortExpression="Root" />
                        <asp:BoundField DataField="Barcode" HeaderText="Lang.Barcode" ItemStyle-HorizontalAlign="Center" SortExpression="Barcode" />
                        <asp:TemplateField HeaderText="Lang.Branch">
                            <ItemTemplate>
                                <asp:Label ID="lblBranch" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                    <PagerStyle CssClass="pagerrow" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <asp:Panel ID="IncomeOutcomePanel" runat="server">
        <JP:MiniHeader runat="server" Text="Lang.IncomeOutcomeReport" ID="IncomeOutcomeGridTitle" />
        <div class="row">
            <div class="col-xs-12" id="grid-view-container2">
                <asp:GridView ID="IncomeOutcomeGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="IncomeOutcomeGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="ServiceName" HeaderText="Lang.Service" ItemStyle-HorizontalAlign="Center">
                            <ItemStyle Wrap="True" HorizontalAlign="Center" />
                        </asp:BoundField>
                        <asp:BoundField DataField="ServiceCode" HeaderText="Lang.Code" ItemStyle-HorizontalAlign="Center">
                            <ItemStyle Wrap="True" HorizontalAlign="Center" />
                        </asp:BoundField>
                        <asp:BoundField DataField="UnitName" HeaderText="Lang.Units" ItemStyle-HorizontalAlign="Center">
                            <ItemStyle Wrap="True" HorizontalAlign="Center" />
                        </asp:BoundField>
                        <asp:TemplateField HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="InitRemainedNum" runat="server" Text='<%#Eval("InitRemainedNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalInitRemainedNum" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Worth" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="InitRemainedWorth" runat="server" Text='<%#Eval("InitRemainedWorth") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalInitRemainedWorth" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AmountPrice" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="InitRemainedPrice" runat="server" Text='<%#Eval("InitRemainedPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalInitRemainedPrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="BuyNum" runat="server" Text='<%#Eval("BuyNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalBuyNum" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Worth" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="BuyWorth" runat="server" Text='<%#Eval("BuyWorth") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalBuyWorth" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AmountPrice" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="BuyPrice" runat="server" Text='<%#Eval("BuyPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalBuyPrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="RefuseNum" runat="server" Text='<%#Eval("RefuseNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalRefuseNum" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Worth" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="RefuseWorth" runat="server" Text='<%#Eval("RefuseWorth") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalRefuseWorth" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AmountPrice" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="RefusePrice" runat="server" Text='<%#Eval("RefusePrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalRefusePrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="SaleNum" runat="server" Text='<%#Eval("SaleNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalSaleNum" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Worth" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="SaleWorth" runat="server" Text='<%#Eval("SaleWorth") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalSaleWorth" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AmountPrice" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="SalePrice" runat="server" Text='<%#Eval("SalePrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalSalePrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="ReturnNum" runat="server" Text='<%#Eval("ReturnNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalReturnNum" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Worth" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="ReturnWorth" runat="server" Text='<%#Eval("ReturnWorth") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalReturnWorth" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AmountPrice" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="ReturnPrice" runat="server" Text='<%#Eval("ReturnPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalReturnPrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Num" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="RemainNum" runat="server" Text='<%#Eval("RemainNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalRemainNum" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Worth" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="RemainWorth" runat="server" Text='<%#Eval("RemainWorth") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalRemainWorth" runat="server" Text="" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AmountPrice" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="RemainPrice" runat="server" Text='<%#Eval("RemainPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label CssClass="BigGridFooterLabel" ID="TotalRemainPrice" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                            <ItemStyle HorizontalAlign="Center" Wrap="True" />
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Branch">
                            <ItemTemplate>
                                <asp:Label ID="lblBranch2" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="BigGridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>

    <asp:PlaceHolder runat="server" ID="mH"></asp:PlaceHolder>
    <script type="text/javascript" src="../../js/jsexport/tableExport.js"></script>
      <script type="text/javascript" src="../../js/jsexport/jquery.base64.js"></script>
      <script type="text/javascript" src="../../js/jsexport/html2canvas.js"></script>
      <script type="text/javascript" src="../../js/jsexport/sprintf.js"></script>
      <script type="text/javascript" src="../../js/jsexport/jspdf.js"></script>
      <script type="text/javascript" src="../../js/jsexport/base64.js"></script>
    <script>

<%--        var pageNumberClicked = false;
        $(".pagerrow").on("click", function (event) {
            pageNumberClicked = true;
        });

        $(".gridViewFixHead").on("click", function (event) {
            pageNumberClicked = true;
        });
        function excelClicked() {
            pageNumberClicked = true;
            Growl.Warn(Lang.CreatingExcel + '</br>' + Lang.PleaseWait, 10000);
        }
        window.addEventListener("beforeunload", (event) => {
            if (!pageNumberClicked && hasBranch) {
                $.ajax({
                    url: "<%= ResolveClientUrl("~/")%>service.asmx/GetReport?table=" + $("#<%=GeneralTableName.ClientID%>").val() + "&qd=deletereportdataofuser2&UserID=" + _Context.userID,
                    type: 'GET',
                    async: true,
                });
            }
        });--%>

        var hasBranch;
        $(function () {
            if (!hasGeneralAccess("seebuyprice", generalSettings)) {
                $('#<%=mShowBuyPrice.ClientID %>').attr('checked', false);
                $('#<%=mShowProfitPercent.ClientID %>').attr('checked', false);
                $('#<%=mShowTotalValue.ClientID %>').attr('checked', false);
                $('.buyprice').hide();
            }
            var purchaseRequestId = toInt($('.purchaserequestid').val(), -1);
            if (purchaseRequestId > 0) {
                window.open('../../list.aspx?table=PurchaseRequest&id=' + purchaseRequestId);
            }
            $('.amount').each(function () {
                var val = $(this).val();
                if (toInt(val, 0) > 0) {
                    $(this).parent().parent().addClass('reqi');
                }
            });
            $('.amount').blur(function () {
                var val = $(this).val();
                if (toInt(val, 0) > 0) {
                    $(this).parent().parent().addClass('reqi');
                }
            });
            $('.print').attr('value', Lang.Print);
            $('.purchaserequestprint').attr('value', Lang.Print);

            $('.print').click(function () {
                var head = Lang.ServiceReport;
                if ($('#<%=ddlBy.ClientID %> option:selected').text() != '') {
                    head += '/' + Lang.Based + ': ' + $('#<%=ddlBy.ClientID %> option:selected').text();
                }
                if ($('#<%=mStores.ClientID %> option:selected').text() != '') {
                    head += '/' + Lang.Store + ': ' + $('#<%=mStores.ClientID %> option:selected').text();
                }
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    head += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    head += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                printTable('.ScrollPanelCartable', '../../', head);
            });
            $('.purchaserequestprint').click(function () {
                printTable('#PurchaseRequestTable', '../../', Lang.TheOrder);
            });
            $('.purchaserequestxls').click(function () {
                $('#PurchaseRequestTable').tableExport({ type: 'excel', escape: 'false', htmlContent: 'true' });
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            })
            dateSelect('.dateselect');

            //var _autourl = '../../get.aspx?op=Auto&table=Service&qd=servicecodeauto' + appendTime();
            //autoCompleteFree('Service', 'servicecodeauto', ".mservicename", ".mservicecode", null, null, null, null, _autourl)

            $('.monetary').keyup(function () {
                $(this).val(numberWithCommas(stripCommas($(this).val())));
            });
            //postback, formatItem, formatResult, more, _autourl, _width, moreQS
            // var _autourl = '../../get.aspx?op=Auto&table=Service&qd=serviceauto' + appendTime();
            //  autoCompleteFree('Service', 'serviceauto', ".mServiceName", "#justfurfun", null, null, null, null, _autourl);
            $("#bar").prepend(breadcrumb({
                title: Lang.ServiceReportNewFormat,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();

            var pgg = {};
            $('.mServiceGroupings option').each(function () {
                pgg[$(this).attr('value')] = $(this).text();
            });
            var peg = {};
            $('.mServiceGroup option').each(function () {
                peg[$(this).attr('value')] = $(this).text();
            });
            //if ($jQuery1_8('#builder').length > 0)
            $jQuery1_8('#builder').queryBuilder({
                filters: [
                    {
                        id: 'PGCategory',
                        label: Lang.CommoditisGroupLable,
                        input: 'select',
                        values: pgg,
                        operators: ['equal', 'not_equal']
                    },
                    {
                        id: 'PCategory',
                        label: Lang.ServiceType,
                        input: 'select',
                        values: peg,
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

            $(".choosBranchLabel").text(Lang.SelectBranch);
            hasBranch = getAllBranch("<%= ResolveClientUrl("~/") %>");
            var selectedBranches;
            if ($("#<%=BID.ClientID%>").val())
                selectedBranches = $("#<%=BID.ClientID%>").val().split(',').map(Number);
            else
                selectedBranches = new Array();
            $('#branches').val(selectedBranches).trigger('change');

            let url = '<%= ResolveClientUrl("~/") %>' + 'service.asmx/GetReport?table=Service&qd=getallservicetitlewithcode';
            setMultiSelect($('#multiSelect'), url, Lang.AllServices);
            let serviceCodes = $("#<%=SID.ClientID%>").val();
            if (serviceCodes) {
                serviceCodes = serviceCodes.split(',').map(item => `'${item}'`).join(',');
                url = '<%= ResolveClientUrl("~/") %>' + 'service.asmx/GetReport?table=Service&qd=getallselectedservicetitlebycode&ServiceCodes=' + serviceCodes;
                retrieveSelectedItemsFromMultiSelect($('#multiSelect'), url);
            }
        });

        function setBranchID() {
            $("#<%=BID.ClientID%>").val($("#BranchID").val());
            $("#<%=HasBranch.ClientID%>").val(hasBranch);
            $("#<%=SID.ClientID%>").val($("#multiSelect").val());
        }

    </script>
</asp:Content>


