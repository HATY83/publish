<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_drug, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.DrugStore" />
    </div>
    <div id="pillsContainer" runat="server" class="row sub-system system-drugstore">
        <JP:Pill ID="pillDrugStoreStoreDraft" runat="server" Access="drugstore,drugstorestoredraft" IconClass="sprites-storedraft-32" Text="Lang.DrugStoreStoreDraft" Href="list.aspx?table=StoreDraft&menu=accountinga&view=drugstorestoredrafts" />
        <JP:Pill ID="pillFund" runat="server" Access="drugstore,fund" IconClass="sprites-storedraft-32" Text="Lang.Cash" Href="list.aspx?table=StoreDraft&menu=accountinga&view=drugstorecashs" />
        <JP:Pill ID="pillDrugStoreReturn" runat="server" Access="drugstore,shopreturninvoice" IconClass="sprites-storedraft-32" Text="Lang.ReturnInvoice" Href="list.aspx?table=Returns&menu=accountinga&view=drugstorereturns" />
        <JP:Pill ID="pillPatient" runat="server" Access="drugstore,patient" IconClass="sprites-voucher-32"  Text="Lang.PatientDB" Href="list.aspx?table=Patient&menu=accountinga" />
     </div>
    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,drugstore'], '../');
            $(".system-drugstore a").each(enableMenu);
            createCookie('activeMenu', 'drugstorea', 1)
            setClassDrugStore();
            //$("#bar").prepend(breadcrumb({ title: Lang.DrugStore }));
        });
    </script>
</asp:Content>

