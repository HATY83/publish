<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_goldstorestore, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.Store" />
    </div>

    <div id="pillsContainer" runat="server" class="row sub-system system-store">
        <JP:Pill ID="pillCloseStore" runat="server" Access="stores,storehandling" IconClass="sprites-getprice-32" Text="Lang.CloseStore" Href="list.aspx?table=StoreHandling" />
        <JP:Pill ID="pillMeasurementUnits" runat="server" Access="stores,units" IconClass="sprites-units-32" Text="Lang.MeasurementUnits" Href="list.aspx?table=Units&menu=storea" />
        <JP:Pill ID="pillServiceType" runat="server" Access="stores,servicetype" IconClass="sprites-producttype-32" Text="Lang.ServiceType" Href="list.aspx?table=ServiceType&menu=storea" />
        <JP:Pill ID="pillCommodity" runat="server" Access="stores,service" IconClass="sprites-product-32" Text="Lang.Service" Href="list.aspx?table=Service&menu=storea" />
        <JP:Pill ID="pillStore" runat="server" Access="stores,store" IconClass="sprites-store-32" Text="Lang.Store" Href="list.aspx?table=Stores&menu=storea" />
        <JP:Pill ID="pillWFTTransfer" runat="server"  Access="stores,transfer" IconClass="sprites-transfer-32" Text="Lang.WFTTransfer" Href="list.aspx?table=Transfer&menu=storea" />
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>

    <script type="text/javascript">

        //var showMenu = 4; //toInt(getSettings('ShowDropDownMenu'), 0);
        $(function () {
            checkAccess(['mainmenu,stores'], '../');
            var isadmin = $('.isadmin').val();
            $(".system-store").each(enableMenu);
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'storea', 1);
            setClassStore();
        });
    </script>
</asp:Content>
