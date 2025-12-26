<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="goldstorewelcome, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <%--<JP:PageHeader ID="pageHeader" runat="server" Text="Lang.WelcomeMessage" />--%>
    <%--    <div class="row">
        <div class="col-xs-12">
            <div class="r tc noacc">
                <h1>
                    <asp:Label runat="server" ID="mUsername"></asp:Label>
                </h1>
            </div>
        </div>
    </div>--%>
    <div class="row welcomemenu margin-50-top">
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange nodrugstore">
            <a href="menu/goldsales.aspx" access="mainmenu,sales">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-cart-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label1" runat="server" Text="Label">Lang.SellAndBuy</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/goldstorestore.aspx" access="mainmenu,stores">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-store-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label6" runat="server" Text="Label">Lang.Store</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/goldstoreaccounting.aspx" access="mainmenu,accounting">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-abacus-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label3" runat="server" Text="Label">Lang.Accounting</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/goldstorebank.aspx" access="mainmenu,bank">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-bank-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label2" runat="server" Text="Label">Lang.BankAndCheck</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/goldstorereports.aspx" access="mainmenu,reports">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-reports-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label4" runat="server" Text="Label">Lang.Reports</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/goldstoreadmin.aspx" access="mainmenu,admin">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-admin-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label10" runat="server" Text="Label">Lang.Management</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <% if (SiteSettings.DongleSalary)
            { %>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/salary.aspx" access="mainmenu,salary">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-salary-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label9" runat="server" Text="Label">Lang.MSalary</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <%} %>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <%--<asp:Image CssClass="sprites sprites-logo2 logo2" runat="server"/>--%>
        </div>
        <asp:HiddenField ID="showServicesOnTheOrderPoint" runat="server" />
    </div>
    <script type="text/javascript">
        $(function () {
            if ($("#<%=showServicesOnTheOrderPoint.ClientID%>").val() == "1") {
                window.open('reports/accounting/services_old.aspx?baseon=2', '_blank');
            }
        });
    </script>
</asp:Content>
