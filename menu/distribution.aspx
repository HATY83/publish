<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_distribution, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.MDistribution" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-distribution">
        <JP:Pill ID="pillVisitorFixedRoutes" runat="server" Access="distribution,visitorfixedroutes" IconClass="sprites-visitorfixedroutes-32" Text="Lang.VisitorFixedRoutes" Href="list.aspx?table=VisitorFixedRoutes" />
        <JP:Pill ID="pillVisitorPlan" runat="server" Access="distribution,visitorplan" IconClass="sprites-visitorplan-32" Text="Lang.VisitorPlan" Href="list.aspx?table=VisitorPlan" />
        <JP:Pill ID="pillVisitorsPerformanceReport" runat="server" Access="distribution,visitorsperformancereport" IconClass="sprites-visitorsperformancereport-32" Text="Lang.VisitorsPerformanceReport" Href="reports/accounting/VisitorsPerformanceReport.aspx" />
        <JP:Pill ID="pillCooperationType" Visible="False" runat="server" Level="2" Access="distribution,cooperationtype" IconClass="sprites-cooperationtypenew-32" Text="Lang.CooperationType" Href="list.aspx?table=CooperationType" />
        <JP:Pill ID="pillOffers" runat="server" Access="distribution,offers" IconClass="sprites-offers-32" Text="Lang.Offers" Href="list.aspx?table=Offers&menu=basicsa" />
        <JP:Pill ID="pillRootStoreDraft" runat="server" Access="distribution,rootstoredraft" IconClass="sprites-rootstoredraft-32" Text="Lang.RootStoreDraftTitle" Href="list.aspx?table=RootStoreDraft&view=rootstoredrafts" />
        <JP:Pill ID="pillServicePricingCityBase" runat="server" Access="distribution,servicepricingcitybase" IconClass="sprites-servicepricingcitybase-32" Text="Lang.ServicePricingCityBase" Href="servicepricingcitybase.aspx" />
         <JP:Pill ID="pillCalculatePursant" runat="server" Access="distribution,calculatepursant" IconClass="sprites-calculatepursant-32" Text="Lang.CalculatePursant" Href="CalculatePursant.aspx" />
        <JP:Pill ID="pillMap" runat="server" Access="distribution,map" IconClass="sprites-mapnew-32" Text="Lang.OnlineMap" Href="map.aspx" />
        <JP:Pill ID="pillVMap" runat="server" Access="distribution,map" IconClass="sprites-vmap-32" Text="Lang.ShowActualPath" Href="vmap.aspx" />
        <JP:Pill ID="pillGroupSearch" Visible="False" runat="server" Access="distribution,groupsearch" IconClass="sprites-invoice-32" Text="Lang.GroupSearch" Href="list.aspx?table=Grouping&view=groupsearch&menu=basicsa" />
        <JP:Pill ID="pillAwards" runat="server" Access="distribution,awards" IconClass="sprites-awardsnew-32" Text="Lang.Awards" Href="list.aspx?table=Awards&view=awards&menu=basicsa" />
        <JP:Pill ID="pillDailyPlan" Visible="False" runat="server" Access="distribution,dailyplan" IconClass="sprites-visitor-32" Text="Lang.DailyPlan" Href="list.aspx?table=VisitorCustomersStatus&view=visitorcustomersstatuss" />
        <JP:Pill ID="pillTabletWorkFlow" Visible="False" runat="server" Access="distribution,tabletworkflow" IconClass="sprites-workflow-32" Text="Lang.TabletWorkFlow" Href="list.aspx?table=TabletWorkFlow" />
        <JP:Pill ID="pillLoadDistributeCheckOut" Visible="False" runat="server" Access="distribution,loaddistributecheckout" IconClass="sprites-accountcheckout-32" Text="Lang.LoadDistributeCheckOut" Href="list.aspx?table=StoreDraft&view=loaddistributecheckout" />
        <JP:Pill ID="pillHotSaleCheckout" Visible="False" runat="server" Access="distribution,hotsalecheckout" IconClass="sprites-accountcheckout-32" Text="Lang.HotSaleCheckout" Href="list.aspx?table=VisitorPlanDayService&view=hotsalecheckout" />
        <JP:Pill ID="pillAssessment" Visible="False" runat="server" Access="distribution,assessment" IconClass="sprites-accountcheckout-32" Text="Lang.Assessment" Href="list.aspx?table=AssessmentField" />
        <JP:Pill ID="pillDoAssessment" Visible="False" runat="server" Access="distribution,doassessment" IconClass="sprites-accountcheckout-32" Text="Lang.DoAssessment" Href="DoAssessment.aspx" />
        <JP:Pill ID="pillVisitorOffers" Visible="False" runat="server" Access="distribution,visitoroffers" IconClass="sprites-visitor-32" Text="Lang.VisitorOffers" Href="help/notfound.htm" />
        <JP:Pill ID="pillPerformanceReport" Visible="False" runat="server" Access="distribution,performancereport" IconClass="sprites-performancereport-32" Text="Lang.PerformanceReport" Href="help/notfound.htm" />
        <JP:Pill ID="pillContactCenter" Visible="False" runat="server" Access="distribution,contactcenter" IconClass="sprites-contactcenter-32" Text="Lang.ContactCenter" Href="help/notfound.htm" />
        <JP:Pill ID="pillMsg" runat="server" Access="distribution,tabletmsg" IconClass="sprites-tabletmsg-32" Text="Lang.TabletMsg" Href="list.aspx?table=TabletMsg" />
        <JP:Pill ID="pillNoVisitReason" runat="server"  Access="distribution,novisitreason" IconClass="sprites-novisitreason-32" Text="Lang.NoVisitReason" Href="list.aspx?table=NoVisitReason" />
        <JP:Pill ID="pillClaim" runat="server"  Access="distribution,claim" IconClass="sprites-claim-32" Text="Lang.Claim" Href="list.aspx?table=claim" />
        <JP:Pill ID="pillDistributeCheckout" runat="server" Access="distribution,distributecheckout" IconClass="sprites-distributecheckout-32" Text="Lang.DistributeCheckout" Href="DistributeCheckout.aspx" />
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>

    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,distribution'], '../');
            $(".system-distribution a").each(enableMenu);
            createCookie('activeMenu', 'dista', 1)
            setClassDistribution('../');
            if (_Context.isAccountingVer)
                $('.noacc').hide();
        });
    </script>
</asp:Content>

