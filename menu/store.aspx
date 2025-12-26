<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_store, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.Store" />
    </div>

    <div id="pillsContainer" runat="server" class="row sub-system system-store">
        <JP:Pill ID="pillMeasurementUnits" runat="server" Access="stores,units" IconClass="sprites-units-32" Text="Lang.MeasurementUnits" Href="list.aspx?table=Units&menu=storea" />
        <JP:Pill ID="pillMetaSpecification" runat="server" Level="2" Access="stores,metaspecification" IconClass="sprites-invoice-32" Text="Lang.MetaSpecification" Href="list.aspx?table=MetaSpecification&menu=storea" />
        <JP:Pill ID="pillServiceType" runat="server" Access="stores,servicetype" IconClass="sprites-producttype-32" Text="Lang.ServiceType" Href="list.aspx?table=ServiceType&menu=storea" />
        <JP:Pill ID="pillCommodity" runat="server" Access="stores,service" IconClass="sprites-product-32" Text="Lang.Service" Href="list.aspx?table=Service&menu=storea" />
        <!--<JP:Pill ID="pillStoreNature" runat="server" Access="stores,storecategory" IconClass="sprites-storecategory-32" Text="Lang.StoreNature" Href="list.aspx?table=StoreCategory&menu=storea" />-->
        <JP:Pill ID="pillStore" runat="server" Access="stores,store" IconClass="sprites-store-32" Text="Lang.Store" Href="list.aspx?table=Stores&menu=storea" />
        <JP:Pill ID="pillFixedPriceCorrection" runat="server" Access="stores,fixedpricecorrection" IconClass="sprites-getprice-32" Text="Lang.FixedPriceCorrection" Href="list.aspx?table=StoreDraft&view=fixedpricecorrection" />
        <JP:Pill ID="pillWFTTransfer" runat="server" Level="2" Access="stores,transfer" IconClass="sprites-transfer-32" Text="Lang.WFTTransfer" Href="list.aspx?table=Transfer&menu=storea" />
        <JP:Pill ID="pillWFTPurchase" runat="server" Access="stores,purchase"  IconClass="sprites-purchase-32" Text="Lang.Purchase" Href="list.aspx?table=Purchase&menu=storea" />
        <JP:Pill ID="pillWFTStoreDraft" runat="server" Access="stores,storedraft"  IconClass="sprites-storedraft-32" Text="Lang.StoreDraft" Href="list.aspx?table=StoreDraft&menu=storea" />
        <JP:Pill ID="pillWFTRefuse" runat="server" Access="stores,refuse"  IconClass="sprites-refuse-32" Text="Lang.WFTRefuse" Href="list.aspx?table=Refuse&menu=storea" />
        <JP:Pill ID="pillWFTReturn" runat="server" Access="stores,returns" IconClass="sprites-return-32" Text="Lang.WFTReturn" Href="list.aspx?table=Returns&menu=storea" />
        <JP:Pill ID="pillWFTPurchaseRequest" runat="server" Level="2" Access="stores,purchaserequest" IconClass="sprites-purchaserequest-32" Text="Lang.PurchaseRequest" Href="list.aspx?table=PurchaseRequest&menu=storea" />
        <JP:Pill ID="pillWFTRequest" runat="server" Level="2" Access="stores,request" IconClass="sprites-request-32" Text="Lang.WFTRequest" Href="list.aspx?table=Request&menu=storea" />
        <JP:Pill ID="pillSuppliers" runat="server"  Access="stores,supplier" IconClass="sprites-supplier-32" Text="Lang.Suppliers" Href="list.aspx?table=Supplier&menu=storea" />
        <JP:Pill ID="pillLawashak" runat="server" Visible="false"  Access="stores,lawashak" IconClass="sprites-supplier-32" Text="Lang.Lawashak" Href="list.aspx?table=Lawashak&menu=storea" />
        <JP:Pill ID="pillChewingGum" runat="server" Visible="false"  Access="stores,chewinggum" IconClass="sprites-supplier-32" Text="Lang.ChewingGum" Href="list.aspx?table=ChewingGum&menu=storea" />
        <JP:Pill ID="pillProductionLine3" runat="server" Visible="false"  Access="stores,productionline3" IconClass="sprites-supplier-32" Text="Lang.ProductionLine3" Href="list.aspx?table=ProductionLine3&menu=storea" />
        <JP:Pill ID="pillChangedServicePriceLog" runat="server" Access="sales" IconClass="sprites-bill-32" Text="Lang.ServicePricesChanges" Href="list.aspx?table=Service&view=changedserviceprice" />
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>

    <script type="text/javascript">

        //var showMenu = 4; //toInt(getSettings('ShowDropDownMenu'), 0);
        $(function () {
            checkAccess(['mainmenu,stores'], '../');
            var isadmin = $('.isadmin').val();
            $(".system-store a").each(enableMenu);
            // $(".system-store a").each(enableMenu);
            createCookie('activeMenu', 'storea', 1) 
            setClassStore();
        });
    </script>
</asp:Content>
