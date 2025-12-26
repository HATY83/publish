<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_accounting, accounting" %>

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
        <JP:Pill ID="pillWard" runat="server" ViewControllerClass="nodrugstore" Level="2" Access="accounting,project" IconClass="sprites-ward-32" Text="Lang.Project" Href="list.aspx?table=Ward&view=projects&menu=accountinga" />
        <JP:Pill ID="pillCostCenter" runat="server" ViewControllerClass="nodrugstore" Level="2" Access="accounting,costcenter" IconClass="sprites-ward-32" Text="Lang.CostCenter" Href="list.aspx?table=CostCenter" />
        <!--<JP:Pill ID="pillEquipment" runat="server" Level="2" Access="accounting,equipment" IconClass="sprites-producttype-32" Text="Lang.Equipment" Href="list.aspx?table=Equipment&menu=accountinga" />-->
        <JP:Pill ID="pillImport" runat="server" Level="2" Access="accounting,importvoucher" IconClass="sprites-getprice-32" Text="Lang.ImportVoucher" Href="VoucherImport.aspx" />
        <JP:Pill ID="pillTopicRemain" runat="server" ViewControllerClass="nodrugstore" Access="accounting,topic" IconClass="sprites-topics-32" Text="Lang.TopicAccountReport" Href="list.aspx?table=Trees&view=treeremain" />
        <JP:Pill ID="pillReceiveFromCustomer" runat="server" Access="accounting,receivefromcustomer" IconClass="sprites-topics-32" Text="Lang.ReceiveFromCustomer" Href="ReceiveFromCustomer.aspx" />
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>

    <input type="hidden" runat="server" id="isadmin" class="isadmin" />
    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,accounting'], '../');
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-accounting a").each(enableMenu);
                $(".pill-container").each(enableMenuInternal);
            }
            createCookie('activeMenu', 'accountinga', 1)
            setClassAccounting();
            if (_Context.isAccountingVer)
                $('.noacc').hide();
        });
    </script>
</asp:Content>

