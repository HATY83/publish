<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_taxpayersales, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.StoreDraftTaxInvoice" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-taxinvoice">
        <%--<JP:Pill ID="pillSalesInvoice" runat="server" Level="2" Access="sales,salesinvoice" IconClass="sprites-storedraft-32" Text="Lang.SalesInvoice" Href="list.aspx?table=StoreDraft&menu=accountinga" />--%>
        <%--<JP:Pill ID="pillDrugStoreStoreDraft" runat="server" Access="sales,drugstorestoredraft" IconClass="sprites-storedraft-32" Text="Lang.DrugStoreStoreDraft" Href="list.aspx?table=StoreDraft&menu=accountinga&view=drugstorestoredrafts" />--%>
        <JP:Pill ID="pillGoldStoreDraft" runat="server" Access="taxinvoice,storedraft" IconClass="sprites-storedraft-32" Text="Lang.GoldStoreDraft" Href="list.aspx?table=StoreDraft&menu=taxinvoicea&view=goldstoredrafts" />
        <JP:Pill ID="pillTaxInvoiceFromExcel" runat="server" Access="taxinvoice,storedraft" IconClass="sprites-storedraft-32" Text="Lang.StoredraftFromExcel" Href="InsertTaxInvoiceFromExcle.aspx" />
        <JP:Pill ID="pillTaxInvoice" runat="server" Access="taxinvoice,taxinvoice" IconClass="sprites-storedraft-32" Text="Lang.StoreDraftTaxInvoice" Href="taxinvoice.aspx" />
        
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>
    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,taxinvoice'], '../');
            $(".system-taxinvoice a").each(enableMenu);
            createCookie('activeMenu', 'taxinvoicea', 1)              
            setClassSales();
        });
    </script>
</asp:Content>

