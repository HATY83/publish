<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_goldsales, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.SellAndBuy" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-sales">
        <%--<JP:Pill ID="pillShopSalesPurchase" runat="server" Access="sales,shoppurchaseinvoice" IconClass="sprites-purchase-32" Text="Lang.ShopPurchaseInvoice" Href="list.aspx?table=Purchase&menu=accountinga&view=shoppurchases" />--%>
        <%--<JP:Pill ID="pillShopSalesInvoice" runat="server" Access="sales,shopsalesinvoice" IconClass="sprites-storedraft-32" Text="Lang.ShopSalesInvoice" Href="list.aspx?table=StoreDraft&menu=accountinga&view=shopstoredrafts" />--%>
        <%--<JP:Pill ID="pillShopReturnInvoice" runat="server" Access="sales,shopreturninvoice" IconClass="sprites-return-32" Text="Lang.ShopReturnInvoice" Href="list.aspx?table=Returns&menu=accountinga&view=shopreturns" />--%>
        <%--<JP:Pill ID="pillShopRefuseInvoice" runat="server" Access="sales,shoprefuseinvoice" IconClass="sprites-refuse-32" Text="Lang.ShopRefuseInvoice" Href="list.aspx?table=Refuse&menu=accountinga&view=shoprefuses" />--%>
        <JP:Pill ID="pillSalesPurchase" runat="server" Level="2" Access="sales,purchaseinvoice" IconClass="sprites-purchase-32" Text="Lang.PurchaseInvoice" Href="list.aspx?table=Purchase&menu=accountinga" />
        <%--<JP:Pill ID="pillSalesInvoice" runat="server" Level="2" Access="sales,salesinvoice" IconClass="sprites-storedraft-32" Text="Lang.SalesInvoice" Href="list.aspx?table=StoreDraft&menu=accountinga" />--%>
        <%--<JP:Pill ID="pillBrowse" runat="server" Level="2" Access="sales,browse" IconClass="sprites-invoice-32" Text="Lang.Browse" Href="list.aspx?table=Grouping&view=browse&menu=accountinga " />--%>
        <%--<JP:Pill ID="pillDrugStoreStoreDraft" runat="server" Access="sales,drugstorestoredraft" IconClass="sprites-storedraft-32" Text="Lang.DrugStoreStoreDraft" Href="list.aspx?table=StoreDraft&menu=accountinga&view=drugstorestoredrafts" />--%>
        <JP:Pill ID="pillGoldStoreDraft" runat="server" Access="sales,goldstoredraft" IconClass="sprites-storedraft-32" Text="Lang.GoldStoreDraft" Href="list.aspx?table=StoreDraft&menu=accountinga&view=goldstoredrafts" />
        <JP:Pill ID="pillRefuseInvoice" runat="server" Level="2" Access="sales,refuseinvoice" IconClass="sprites-refuse-32" Text="Lang.RefuseInvoice" Href="list.aspx?table=Refuse&menu=accountinga" />
        <JP:Pill ID="pillReturnInvoice" runat="server" Level="2" Access="sales,returninvoice" IconClass="sprites-return-32" Text="Lang.ReturnInvoice" Href="list.aspx?table=Returns&menu=accountinga" />
        <%--<JP:Pill ID="pillGrouping" runat="server" Level="2" Access="sales,grouping" IconClass="sprites-invoice-32" Text="Lang.Grouping" Href="list.aspx?table=Grouping&menu=salesa" />--%>
        <%--<JP:Pill ID="pillCoding" runat="server" Level="2" Access="sales,coding" IconClass="sprites-invoice-32" Text="Lang.Coding" Href="list.aspx?table=coding" />--%>
        <%--<JP:Pill ID="pillAccountcheckout" runat="server" Level="2" Access="sales,accountcheckout" IconClass="sprites-accountcheckout-32" Text="Lang.AccountCheckout" Href="list.aspx?table=StoreDraft&view=accountcheckout&menu=accountinga" />--%>
        <%--<JP:Pill ID="pillSaleType" runat="server" Level="2" Access="sales,saletype" IconClass="sprites-storedraft-32" Text="Lang.SaleType" Href="list.aspx?table=saletype" />--%>
        <%--<JP:Pill ID="pillServicePricing" runat="server" Access="sales,servicepricing" IconClass="sprites-getprice-32" Text="Lang.ServicePricing" Href="servicepricing.aspx" />--%>
        <%--<JP:Pill ID="pillBasket" runat="server" Access="sales,basket" IconClass="sprites-storedraft-32" Text="Lang.Basket" Href="list.aspx?table=Basket" />--%>
        <JP:Pill ID="pillTaxInvoice" runat="server" Access="sales,taxinvoice" IconClass="sprites-storedraft-32" Text="Lang.TaxInvoice" Href="taxinvoice.aspx" />
        <%--<JP:Pill ID="pillCustoms" runat="server" Access="sales,customs" IconClass="sprites-getprice-32" Text="Lang.Customs" Href="list.aspx?table=Customs" />--%>
        
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>
    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,sales'], '../');
            $(".system-sales a").each(enableMenu);
            createCookie('activeMenu', 'salesa', 1)              
            setClassSales();
        });
    </script>
</asp:Content>

