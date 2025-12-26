<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_drugstoreaccounting, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.Accounting" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-accounting">
        <JP:Pill ID="pillTopicGroup" runat="server" Access="accounting,topicgroup" IconClass="sprites-topicgroup-32" Text="Lang.TopicGroup" Href="list.aspx?table=TopicGroup&menu=accountinga" />
        <JP:Pill ID="pillTopicAccount" runat="server" Access="accounting,topic" IconClass="sprites-topics-32" Text="Lang.TopicAccount" Href="topics.aspx" />
        <JP:Pill ID="pillDocumentAccounting" runat="server" Access="accounting,voucher" IconClass="sprites-voucher-32" Text="Lang.DocumentAccounting" Href="list.aspx?table=DocumentAccounting" />
        <JP:Pill ID="pillReceiptHistory" runat="server" Access="accounting,receipthistory" IconClass="sprites-voucher-32" Text="Lang.ReceiptHistory" Href="list.aspx?table=DocumentAccounting&View=receipthistories" />
        <JP:Pill ID="pillPersonnelGroup" runat="server" Access="accounting,chart" IconClass="sprites-personnelgroup-32" Text="Lang.PersonnelGroup" Href="list.aspx?table=PersonnelGroup&menu=accountinga" />
        <JP:Pill ID="pillPersons" runat="server" Access="accounting,person" IconClass="sprites-person-32" Text="Lang.Persons" Href="list.aspx?table=Personnel&view=persons" />
        <JP:Pill ID="pillTaxInvoice" runat="server" Access="accounting,taxinvoice" ViewControllerClass="not_ku_drugstore" IconClass="sprites-storedraft-32" Text="Lang.TaxInvoice" Href="taxinvoice.aspx" />
        <JP:Pill ID="pillFinanceYear" runat="server" Access="accounting,financeyear" IconClass="sprites-financeyear-32" Text="Lang.FinanceYear" Href="list.aspx?table=FinanceYear" />
        <JP:Pill ID="pillCloseTopics" runat="server" Access="accounting,close" IconClass="sprites-closetopic-32" Text="Lang.CloseTopics" Href="CloseTopics.aspx" />
        <JP:Pill ID="pillOpenTopics" runat="server" Access="accounting,open" IconClass="sprites-opentopic-32" Text="Lang.ActivateYear" Href="OpenTopics.aspx" /> 
        <JP:Pill ID="pillMonetaryunit" runat="server" Access="accounting,monetaryunit" IconClass="sprites-monetaryunit-32" Text="Lang.MonetaryUnit" Href="list.aspx?table=MonetaryUnit" />
        <JP:Pill ID="pillConversion" runat="server" Access="accounting,conversion" IconClass="sprites-conversion-32" Text="Lang.Conversion" Href="list.aspx?table=Conversion" />
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>

    <input type="hidden" runat="server" id="isadmin" class="isadmin" />
    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,accounting'], '../');
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-accounting a").each(enableMenu);
            }
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'accountinga', 1)
            setClassAccounting();
        });
    </script>
</asp:Content>

