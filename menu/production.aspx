<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_production, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.MProduction" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-production">
        <JP:Pill ID="pillProductionLine" runat="server"  Access="production,productionline" IconClass="sprites-supplier-32" Text="Lang.ProductionLine" Href="list.aspx?table=ProductionLine&menu=productiona" />
        <JP:Pill ID="pillSalaryAndOverhead" runat="server"  Access="production,salaryandoverhead" IconClass="sprites-supplier-32" Text="Lang.SalaryAndOverhead" Href="list.aspx?table=SalaryAndOverhead&menu=productiona" />
        <JP:Pill ID="pillBOM" runat="server"  Access="production,bom" IconClass="sprites-supplier-32" Text="Lang.BOM" Href="list.aspx?table=BOM&menu=productiona" />
        <JP:Pill ID="pillToSplitBOM" runat="server"  Access="production,tosplitbom" IconClass="sprites-supplier-32" Text="Lang.ToSplitBOM" Href="list.aspx?table=BOM&view=tosplitboms&menu=productiona" />        
        <JP:Pill ID="pillCombinedBOM" runat="server"  Access="production,combinedbom" IconClass="sprites-supplier-32" Text="Lang.CombinedBOM" Href="list.aspx?table=BOM&view=combinedboms&menu=productiona" />        
        <JP:Pill ID="pillBuildOrder" runat="server"  Access="production,buildorder" IconClass="sprites-request-32" Text="Lang.BuildOrder" Href="list.aspx?table=BuildOrder&menu=productiona" />
        <JP:Pill ID="pillFixedPriceCorrection" runat="server" Access="production,fixedpricecorrection" IconClass="sprites-getprice-32" Text="Lang.FixedPriceCorrection" Href="list.aspx?table=StoreDraft&view=fixedpricecorrection" />
  </div>

    <input type="hidden" runat="server" id="isadmin" class="isadmin" />
    <script type="text/javascript">
        $(function () {            
            checkAccess(['mainmenu,production'], '../');
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-production a").each(enableMenu);
            }
            createCookie('activeMenu', 'productiona', 1) 
            setClassProduction('../');
            if (_Context.isAccountingVer)
                $('.noacc').hide();
        });
    </script>
</asp:Content>
