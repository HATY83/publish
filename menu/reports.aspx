<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_reports, accounting" %>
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
                <%--<JP:Pill ID="pillExpBalance8" runat="server" Access="reports,expbalance8" IconClass="sprites-functionalbalance-32" Text="Lang.ExpBalance8" Href="reports/accounting/ExpBalance8.aspx" />--%>
                <%--<JP:Pill ID="pillExpBalanceSimple" runat="server" Access="reports,expbalancesimple" IconClass="sprites-functionalbalance-32" Text="Lang.ExpBalanceSimple" Href="reports/accounting/ExpBalanceSimple.aspx" />--%>
                <JP:Pill ID="pillExpBalanceBaseOn" runat="server" ViewControllerClass="nodrugstore" Access="reports,expbalancebaseon" IconClass="sprites-functionalbalance-32" Text="Lang.ExpBalanceBaseOn" Href="reports/accounting/ExpbalanceBaseOn.aspx" />
                <JP:Pill ID="pillFinanceSheet" runat="server" Access="reports,financesheet" IconClass="sprites-topics-32" Text="Lang.FinanceSheet" Href="reports/accounting/FinanceSheet.aspx" />
                <%--<JP:Pill ID="pillTopicBalance" runat="server" ViewControllerClass="nodrugstore" Access="reports,topicbalance" IconClass="sprites-bill-32" Text="Lang.TopicBalance" Href="reports/accounting/TopicBalance.aspx" />--%>
                <JP:Pill ID="pillTopicReview" runat="server" Access="reports,topicreview" IconClass="sprites-topics-32" Text="Lang.TopicReview" Href="reports/accounting/treeremain.aspx" />
                <JP:Pill ID="pillFundReport" runat="server" Access="reports,fundreport" IconClass="sprites-topics-32" Text="Lang.FundReport" Href="reports/accounting/FundReport.aspx" />   
                <JP:Pill ID="pillECommerceOffice" runat="server" Access="reports,financesheet" IconClass="sprites-topics-32" Text="Lang.ECommerceOfficeReport" Href="reports/accounting/ECommerceOffice.aspx" />
                <JP:Pill ID="pillForecastProfit" runat="server" Access="reports,financesheet" IconClass="sprites-topics-32" Text="Lang.ForecastProfitByAI" Href="list.aspx?table=Storedraft&view=forecastprofit" />
                <JP:Pill ID="pillDashboard" Visible="false" runat="server" Access="reports,dashboard" IconClass="sprites-custom-report-32" Text="Lang.Dashboard" Href="reports/accounting/Dashboard.aspx" />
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
               <JP:Pill ID="pillDistReport" runat="server" ViewControllerClass="nodrugstore" Access="reports,distreport" IconClass="sprites-bill-32" Text="Lang.DistReport" Href="reports/accounting/DistReport.aspx" />
               <JP:Pill ID="pillServiceOldReport" runat="server" Access="reports,servicereport" IconClass="sprites-bill-32" Text="Lang.ServiceReport" Href="reports/accounting/services_old.aspx" />
               <JP:Pill ID="pillShopProfit" runat="server" Access="reports,shopprofit" IconClass="sprites-bill-32" Text="Lang.ShopProfit" Href="reports/accounting/ShopProfit.aspx" />
               <JP:Pill ID="pillSaleReports" runat="server" ViewControllerClass="nodrugstore" Access="reports,salereports" IconClass="sprites-custom-report-32" Text="Lang.SaleReports" Href="reports/accounting/SaleReports.aspx" />
               <JP:Pill ID="pillSaleAdminReport" runat="server" ViewControllerClass="nodrugstore" Access="reports,saleadminreport" IconClass="sprites-bill-32" Text="Lang.SaleAdminReport" Href="reports/accounting/SaleAdminReport.aspx" />
               <JP:Pill ID="pillTrustAndInternalReport" runat="server" Access="reports,trustandinternalreport" IconClass="sprites-bill-32" Text="Lang.TrustAndInternalReport" Href="reports/accounting/TrustAndInternalReport.aspx" />
               <JP:Pill ID="pillCommoditySaleReport" runat="server" Access="reports,commoditysalereport" IconClass="sprites-bill-32" Text="Lang.CommoditySaleReport" Href="reports/accounting/CommoditySaleReport.aspx" />
               <JP:Pill ID="pillCommoditySaleReport2" runat="server" ViewControllerClass="nodrugstore" Access="reports,commoditysalereport2" IconClass="sprites-bill-32" Text="Lang.CommoditySaleReport2" Href="reports/accounting/CommoditySaleReport2.aspx" />
               <JP:Pill ID="pillCommodityReturnReport" runat="server" Access="reports,commodityreturnreport" IconClass="sprites-bill-32" Text="Lang.CommodityReturnReport" Href="reports/accounting/CommodityReturnReport.aspx" />
               <JP:Pill ID="pillCommodityBuyReport" runat="server" Access="reports,commoditybuyreport" IconClass="sprites-bill-32" Text="Lang.CommodityBuyReport" Href="reports/accounting/CommoditybuyReport.aspx" />
               <JP:Pill ID="pill1" runat="server" Access="reports,commoditybuyreport" IconClass="sprites-bill-32" Text="Lang.PurchaseReturnReport" Href="reports/accounting/CommodityPurchaseReturnReport.aspx" />
               <JP:Pill ID="pillReportPersons" runat="server" ViewControllerClass="nodrugstore" Access="reports,reportpersons" IconClass="sprites-person-32" Text="Lang.PersonsGroupLable" Href="reports/accounting/persons.aspx" />
               <JP:Pill ID="pillPriceDiff" runat="server" ViewControllerClass="nodrugstore" Access="reports,pricediff" IconClass="sprites-bill-32" Text="Lang.SalePriceDiff" Href="reports/accounting/PriceDiff.aspx" />
               <JP:Pill ID="pillStoreActivity" runat="server" ViewControllerClass="nodrugstore" Access="reports,storeactivity" IconClass="sprites-bill-32" Text="Lang.StoreActivity" Href="reports/accounting/StoreActivity.aspx" />
               <JP:Pill ID="pillVisitorsReviewReport" runat="server" ViewControllerClass="nodrugstore" Access="reports,visitorsreviewreport" IconClass="sprites-bill-32" Text="Lang.SellerReviewReport" Href="list.aspx?table=StoreDraft&view=visitorsreviewreport" />
               <JP:Pill ID="pillCommodityInventoryManagement" runat="server" Access="reports,commodityinventorymanagement" IconClass="sprites-bill-32" Text="Lang.CommodityInventoryManagement" Href="reports/accounting/CommodityInventoryManagement.aspx" />
               <JP:Pill ID="pillStoreEntryExitDocuments" runat="server" Access="reports,storeentryexitdocuments" IconClass="sprites-bill-32" Text="Lang.StoreEntryExitDocuments" Href="list.aspx?table=Purchase&view=storeentryexitdocuments" />
               <JP:Pill ID="pillCardexReport" runat="server" Access="reports" IconClass="sprites-bill-32" Text="Lang.CardexReport" Href="reports/accounting/CardexReport.aspx" />
               <JP:Pill ID="pillPersonVisitor" runat="server" Access="reports" IconClass="sprites-bill-32" Text="Lang.PersonVisitor" Href="reports/accounting/PersonVisitorReport.aspx" />
               <JP:Pill ID="pillServiceReport" runat="server" Access="reports,servicereport" IconClass="sprites-bill-32" Text="Lang.ServiceReportNewFormat" Href="reports/accounting/services.aspx" />
               <%--<JP:Pill ID="pillDrugStoreSaleReport" runat="server" Access="reports,drugstoresalereport" IconClass="sprites-bill-32" Text="Lang.CommoditySaleReport Lang.DrugStore" Href="list.aspx?table=StoreDraft&view=drugstoresalereport" />--%>
               <%--<JP:Pill ID="pill2" runat="server" Access="reports,storeactivity" IconClass="sprites-bill-32" Text="مرور2" Href="list.aspx?table=StoreDraft&view=visitorsreviewreport" />--%>
            </div>
            </div>
        </div>
        <div class="panel panel-info">
            <div class="panel-heading">
            <h5 class="panel-title">
                <a data-toggle="collapse" data-parent="#accordion" href="#OtherReports"><span id="OtherReportsSpan"></span></a>
            </h5>
            </div>
            <div id="OtherReports" class="panel-collapse collapse">
            <div class="panel-body">
                <JP:Pill ID="pillCreatAccountingReport" runat="server" ViewControllerClass="nodrugstore" Access="reports,report" IconClass="sprites-accreport-32" Text="Lang.CreateAccountingReport" Href="list.aspx?table=accreport" />
                <JP:Pill ID="pillMyBook" runat="server" Access="reports,mybook" IconClass="sprites-invoice-32" Text="Lang.MyBook" Href="reports/accounting/MyBook.aspx" />
                <JP:Pill ID="pillMonthlyOperationsBalance" runat="server" ViewControllerClass="nodrugstore" Access="reports,functionalbalance" IconClass="sprites-functionalbalance-32" Text="Lang.MonthlyOperationsBalance" Href="reports/accounting/FunctionalBalance.aspx?level=0" />
                <!--<JP:Pill ID="pillCardex" runat="server" Access="reports,cardex" IconClass="sprites-cardex-32" Text="Lang.Cardex" Href="reports/accounting/Cardex.aspx" />-->
                <JP:Pill ID="pillMissedVouchers" runat="server" Access="reports,missedvoucher" IconClass="sprites-bill-32" Text="Lang.MissedVouchers" Href="reports/accounting/vouchersmissed.aspx" />
                <JP:Pill ID="pillSupportReport" runat="server" Access="reports,supportreport" IconClass="sprites-bill-32" Text="Lang.SupportReport" Href="reports/accounting/SupportReport.aspx" />
                <JP:Pill ID="pillIsoSequence" runat="server" Access="reports,isosequence" IconClass="sprites-bill-32" Text="Lang.IsoSequence" Href="reports/accounting/isosequence.aspx" />
                <JP:Pill ID="pillLawashak" runat="server" Visible="false" Access="reports,lawashakreport" IconClass="sprites-bill-32" Text="Lang.Lawashak" Href="reports/accounting/Lawashak.aspx" />
                <JP:Pill ID="pillChewingGum" runat="server" Visible="false" Access="reports,chewinggumreport" IconClass="sprites-bill-32" Text="Lang.ChewingGum" Href="reports/accounting/ChewingGum.aspx" />
                <JP:Pill ID="pillProductionLine3" runat="server" Visible="false" Access="reports,productionline3report" IconClass="sprites-bill-32" Text="Lang.ProductionLine3" Href="reports/accounting/ProductionLine3.aspx" />
                <JP:Pill ID="pillWorkflowRepors" runat="server" Access="reports,workflowrepors" IconClass="sprites-bill-32" Text="Lang.WorkflowRepors" Href="reports/accounting/WorkflowReport.aspx" />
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
            $('#BaseReportsSpan').text(Lang.BaseReports);
            $('#SaleAndDistributeReportsSpan').text(Lang.SaleAndDistributeReports);
            $('#OtherReportsSpan').text(Lang.OtherReports);
            checkAccess(['mainmenu,reports'], '../');
            $(".system-report a").each(enableMenu);
            createCookie('activeMenu', 'reportsa', 1)
            setClassReports();
        });
    </script>
</asp:Content>

