<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_drugstorereports, accounting" %>
<%@ Reference Control="~/controls/pill.ascx" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.Reports" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-report smallpill ">
        <div class="panel-group" id="accordion">
        <div class="panel panel-info">
            <div class="panel-heading">
            <h5 class="panel-title">
                <a data-toggle="collapse" data-parent="#accordion" href="#BaseReports"><span id="BaseReportsSpan"></span></a>
            </h5>
            </div>
            <div id="BaseReports" class="panel-collapse collapse in">
            <div class="panel-body">
                <JP:Pill ID="pillPersonBook" runat="server" Access="reports,personbook" IconClass="sprites-bill-32" Text="Lang.PersonBook" Href="reports/accounting/PersonBook.aspx" />
                <JP:Pill ID="pillPersonBook2" runat="server" Access="reports,personbook2" IconClass="sprites-bill-32" Text="Lang.PersonBook2" Href="reports/accounting/PersonBook2.aspx" />
                <JP:Pill ID="pillReport1" runat="server" Access="reports,report1" IconClass="sprites-custom-report-32" Text="Lang.Report1" Href="reports/accounting/Report1.aspx" />
                <JP:Pill ID="pillExpBalance" runat="server" Access="reports,expbalance" IconClass="sprites-functionalbalance-32" Text="Lang.ExpBalance" Href="reports/accounting/ExpBalance.aspx" />
                <JP:Pill ID="pillPaperBook" runat="server" Access="reports,paperbook" IconClass="sprites-paperbook-32" Text="Lang.PaperBook" Href="reports/accounting/PaperBook.aspx" />
                <JP:Pill ID="pillTotalBook" runat="server" Access="reports,totalbook" IconClass="sprites-totalbook-32" Text="Lang.TotalBook" Href="reports/accounting/TotalBook.aspx" />
                <%--<JP:Pill ID="pillExpBalanceBaseOn" runat="server"  Access="reports,expbalancebaseon" IconClass="sprites-functionalbalance-32" Text="Lang.ExpBalanceBaseOn" Href="reports/accounting/ExpbalanceBaseOn.aspx" />--%>
                <%--<JP:Pill ID="pillTopicBalance" runat="server"  Access="reports,topicbalance" IconClass="sprites-bill-32" Text="Lang.TopicBalance" Href="reports/accounting/TopicBalance.aspx" />--%>
                <JP:Pill ID="pillTopicReview" runat="server" Access="reports,topicreview" IconClass="sprites-topics-32" Text="Lang.TopicReview" Href="reports/accounting/treeremain.aspx" />
                <JP:Pill ID="pillFundReport" runat="server" Access="reports,fundreport" IconClass="sprites-topics-32" Text="Lang.FundReport" Href="reports/accounting/FundReport.aspx" />
                <JP:Pill ID="pillInsuranceReport" runat="server" Access="reports,insurancereport" ViewControllerClass="not_ku_drugstore" IconClass="sprites-topics-32" Text="Lang.InsuranceReport" Href="reports/accounting/InsuranceReport.aspx" />
                <JP:Pill ID="pillFinanceSheet" runat="server" Access="reports,financesheet" IconClass="sprites-topics-32" Text="Lang.FinanceSheet" Href="reports/accounting/FinanceSheet.aspx" />
                <JP:Pill ID="pillDashboard" Visible="false" runat="server" Access="reports,dashboardreport" IconClass="sprites-custom-report-32" Text="Lang.Dashboard" Href="reports/accounting/Dashboard.aspx" />
                <JP:Pill ID="pillMissedVouchers" runat="server" Access="reports,missedvoucher" IconClass="sprites-bill-32" Text="Lang.MissedVouchers" Href="reports/accounting/vouchersmissed.aspx" />
                <JP:Pill ID="pillECommerceOffice" runat="server" Access="reports,financesheet" IconClass="sprites-topics-32" Text="Lang.ECommerceOfficeReport" Href="reports/accounting/ECommerceOffice.aspx" />
                <JP:Pill ID="pillForecastProfit" runat="server" Access="reports,financesheet" IconClass="sprites-topics-32" Text="Lang.ForecastProfitByAI" Href="list.aspx?table=Storedraft&view=forecastprofit" />
            </div>
            </div>
        </div>
        <div class="panel panel-info">
            <div class="panel-heading">
            <h5 class="panel-title">
                <a data-toggle="collapse" data-parent="#accordion" href="#SaleAndDistributeReports"><span id="SaleAndDistributeReportsSpan"></span></a>
            </h5>
            </div>
            <div id="SaleAndDistributeReports" class="panel-collapse collapse">
            <div class="panel-body">
               <JP:Pill ID="pillShopProfit" runat="server" Access="reports,shopprofit" IconClass="sprites-bill-32" Text="Lang.ShopProfit" Href="reports/accounting/ShopProfit.aspx" />
               <JP:Pill ID="pillCommoditySaleReport" runat="server" Access="reports,commoditysalereport" IconClass="sprites-bill-32" Text="Lang.CommoditySaleReport" Href="reports/accounting/CommoditySaleReport.aspx" />
               <JP:Pill ID="pillDrugStoreSaleReport" runat="server" Access="reports,drugstoresalereport" ViewControllerClass="not_ku_drugstore" IconClass="sprites-bill-32" Text="Lang.CommoditySaleReport Lang.DrugStore" Href="list.aspx?table=StoreDraft&view=drugstoresalereport" />
               <JP:Pill ID="pillCommodityReturnReport" runat="server" Access="reports,commodityreturnreport" IconClass="sprites-bill-32" Text="Lang.CommodityReturnReport" Href="reports/accounting/CommodityReturnReport.aspx" />
               <JP:Pill ID="pillCommodityBuyReport" runat="server" Access="reports,commoditybuyreport" IconClass="sprites-bill-32" Text="Lang.CommodityBuyReport" Href="reports/accounting/CommoditybuyReport.aspx" />
               <JP:Pill ID="pillCommodityRefuseReport" runat="server" Access="reports,commodityrefusereport" IconClass="sprites-bill-32" Text="Lang.PurchaseReturnReport" Href="reports/accounting/CommodityPurchaseReturnReport.aspx" />
               <JP:Pill ID="pillTrustAndInternalReport" runat="server" ViewControllerClass="not_ku_drugstore" Access="reports,trustandinternalreport" IconClass="sprites-bill-32" Text="Lang.TrustAndInternalReport" Href="reports/accounting/TrustAndInternalReport.aspx" />
               <%--<JP:Pill ID="pill2" runat="server" Access="reports,storeactivity" IconClass="sprites-bill-32" Text="مرور2" Href="list.aspx?table=StoreDraft&view=visitorsreviewreport" />--%>
            </div>
            </div>
        </div>
        <div class="panel panel-info">
            <div class="panel-heading">
            <h5 class="panel-title">
                <a data-toggle="collapse" data-parent="#accordion" href="#StoreReports"><span id="StoreReportsSpan"></span></a>
            </h5>
            </div>
            <div id="StoreReports" class="panel-collapse collapse">
            <div class="panel-body">                
               <JP:Pill ID="pillServiceReport" runat="server" Access="reports,servicereport" IconClass="sprites-bill-32" Text="Lang.ServiceReportNewFormat" Href="reports/accounting/services.aspx" />
               <JP:Pill ID="pillServiceOldReport" runat="server" Access="reports,servicereport" IconClass="sprites-bill-32" Text="Lang.ServiceReport" Href="reports/accounting/services_old.aspx" />
               <JP:Pill ID="pillCommodityInventoryManagement" runat="server" Access="reports,commodityinventorymanagement" IconClass="sprites-bill-32" Text="Lang.CommodityInventoryManagement" Href="reports/accounting/CommodityInventoryManagement.aspx" />
               <JP:Pill ID="pillStoreEntryExitDocuments" runat="server" Access="reports,storeentryexitdocuments" IconClass="sprites-bill-32" Text="Lang.StoreEntryExitDocuments" Href="list.aspx?table=Purchase&view=storeentryexitdocuments" />
                <JP:Pill ID="pillSupply" runat="server" Access="reports,supply" IconClass="sprites-bill-32" Text="Lang.RialSupply" Href="reports/accounting/Supply.aspx" />
                <JP:Pill ID="pillCommodityInventoryManagementSummary" Visible="false" runat="server" Access="reports,commodityinventorymanagement" IconClass="sprites-bill-32" Text="Lang.CommodityInventoryManagementSummary" Href="reports/accounting/CommodityInventoryManagementSummary.aspx" />
                <JP:Pill ID="pillStoreEntryExitDocumentAggregate" runat="server" Access="reports,storeentryexitdocuments" IconClass="sprites-bill-32" Text="Lang.AggregateDocumentReport" Href="reports/accounting/StoreEntryExitDocumentAggregate.aspx" />
                <JP:Pill ID="pillCardexReport" runat="server" Access="reports" IconClass="sprites-bill-32" Text="Lang.CardexReport" Href="reports/accounting/CardexReport.aspx" />
                <asp:PlaceHolder runat="server" ID="mReportHolder" Visible="False">
                    <JP:PageHeader ID="customPageHeader" runat="server" Text="Lang.CustomReports" />
                </asp:PlaceHolder>
            </div>
            </div>
        </div>
       </div>
    </div>
    <script type="text/javascript">
        $(function () {
            $('#BaseReportsSpan').text(Lang.Reports + ' ' + Lang.Accounting);
            $('#SaleAndDistributeReportsSpan').text(Lang.Reports + ' ' + Lang.SellAndBuy);
            $('#StoreReportsSpan').text(Lang.Reports + ' ' + Lang.Store);
            checkAccess(['mainmenu,reports'], '../');
            $(".system-report a").each(enableMenu);
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'reportsa', 1)            
            setClassReports();
        });
    </script>
</asp:Content>

