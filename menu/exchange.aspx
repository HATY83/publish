<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_exchange, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div id="pillsContainer" runat="server" class="row sub-system system-salary">
        
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.CurrencyExchange" />
        <JP:Pill ID="pillReceiveMoney" runat="server" Href="list.aspx?table=Exchange&view=receivemoneys&menu=salesa" Access="sale,receivemoney" IconClass="sprites-monetaryunit-32" Text="Lang.ReceiveMoney" />
        <JP:Pill ID="pillPayMoney" runat="server" Href="list.aspx?table=Exchange&view=paymoneys&menu=salesa" Access="sale,paymoney" IconClass="sprites-monetaryunit-32" Text="Lang.PayMoney" />
        <JP:Pill ID="pillExchangeBetweenCustomer" runat="server" Href="list.aspx?table=Exchange&view=exchangebetweencustomers&menu=salesa" Access="sale,exchangebetweencustomer" IconClass="sprites-monetaryunit-32" Text="Lang.ExchangeBetweenCustomerAccounts" />
        <JP:Pill ID="pillExchangeBetweenTopic" runat="server" Href="list.aspx?table=Exchange&view=exchangebetweentopics&menu=salesa" Access="sale,exchangebetweentopic" IconClass="sprites-monetaryunit-32" Text="Lang.ExchangeBetweenTopics" />
        <JP:Pill ID="pillForeignExchange" runat="server" Href="list.aspx?table=Exchange&view=foreignexchanges&menu=salesa" Access="sale,foreignexchange" IconClass="sprites-monetaryunit-32" Text="Lang.ForeignExchange" />
        <JP:Pill ID="pillExchangePersonReport" runat="server" Href="reports/accounting/exchangepersonreport.aspx" IconClass="sprites-report-32" Access="sale,exchangepersonreport" Text="Lang.ExchangePersonReport" />
        <JP:Pill ID="pillExchangeTopicReport" runat="server" Href="reports/accounting/exchangetopicreport.aspx" IconClass="sprites-report-32" Access="sale,exchangetopicreport" Text="Lang.ExchangeTopicReport" />
        <JP:Pill ID="pillExchangeProfitOrLossReport" runat="server" Href="reports/accounting/exchangeprofitorlossreport.aspx" IconClass="sprites-report-32" Access="sale,exchangetopicreport" Text="Lang.ExchangeProfitOrLossReport" />
    </div>
</asp:Content>

