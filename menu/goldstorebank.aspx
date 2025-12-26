<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="controls_goldstorebank, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.BankAndCheck" />
    </div>
    
    <div id="pillsContainer" runat="server" class="row sub-system system-bank">
        <JP:Pill ID="pillBankAccount" runat="server" Access="bank,bankaccount" IconClass="sprites-bankaccount-32" Text="Lang.BankAccount" Href="list.aspx?table=BankAccount" />
        <JP:Pill ID="pillBankAccountCheck" runat="server" Access="bank,bankaccountcheck" ViewControllerClass="not_ku_drugstore" IconClass="sprites-bankaccountcheck-32" Text="Lang.BankAccountCheck" Href="list.aspx?table=BankAccountCheck" />
        <%--<JP:Pill ID="pillAutPayChecksRegister" runat="server" Access="bank,paychecksshops" IconClass="sprites-paycheck-32" Text="Lang.AutoPayChecksRegister" Href="list.aspx?table=PayCheck&view=paycheckshops&qd=checksshop" />--%>
        <JP:Pill ID="pillAutoChecksRegister" runat="server" Access="bank,checksshops" ViewControllerClass="not_ku_drugstore" IconClass="sprites-check-32" Text="Lang.AutoChecksRegister" Href="list.aspx?table=Checks&view=checksshops&qd=checksshop" />
        <JP:Pill ID="pillPayCheck" runat="server" Access="bank,paycheck" ViewControllerClass="not_ku_drugstore" IconClass="sprites-paycheck-32" Text="Lang.PayCheck" Href="list.aspx?table=PayCheck" />
        <JP:Pill ID="pillReceivedChecks" runat="server" Access="bank,checks" ViewControllerClass="not_ku_drugstore" IconClass="sprites-check-32" Text="Lang.ReceivedChecks" Href="list.aspx?table=Checks" />
        <JP:Pill ID="pillGuaranteeChecks" runat="server" Access="bank,guaranteechecks" ViewControllerClass="not_ku_drugstore" IconClass="sprites-check-32" Text="Lang.GuaranteeChecks" Href="list.aspx?table=Checks&view=guaranteecheckss&qd=checksshop" />
        <JP:Pill ID="pillPrintTemplate" runat="server"  Access="bank,bankprint" ViewControllerClass="not_ku_drugstore" IconClass="sprites-bankprint-32" Text="Lang.PrintTemplate" Href="list.aspx?table=BankPrint" />
        <JP:Pill ID="pillBankDifference" runat="server"  Access="bank,bankdifference" ViewControllerClass="not_ku_drugstore" IconClass="sprites-bankprint-32" Text="Lang.BankDifference" Href="BankDifference.aspx" />
        <JP:Pill ID="pillLoan" runat="server"  Access="bank,loan" IconClass="sprites-loans-32" Text="Lang.Loans" Href="list.aspx?table=loan" />
        <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder>
    </div>
    <input type="hidden" runat="server" id="isadmin" class="isadmin" />
    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,bank'], '../');
            $(".system-bank a").each(enableMenu);
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'banka', 1)
            setClassBank();
        });
    </script>
</asp:Content>

