<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="welcome, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <%--<JP:PageHeader ID="pageHeader" runat="server" Text="Lang.WelcomeMessage" />--%>
    <div class="row">
        <div class="col-xs-12">
            <div class="r tc noacc">
                <h1>
                    <asp:Label runat="server" ID="mUsername"></asp:Label>
                </h1>
            </div>
        </div>
    </div>
    <div class="row welcomemenu margin-50-top">
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container  nodrugstore">
            <a href="menu/sys.aspx" access="mainmenu,sys" level="3">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-system-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label11" runat="server" Text="Label">Lang.MManagement</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container hidden drugstore">
            <a href="menu/drug.aspx">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-cart-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label13" runat="server" Text="Label">Lang.DrugStore</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/admin.aspx" access="mainmenu,admin">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="menu/accounting.aspx" access="mainmenu,accounting">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange nodrugstore">
            <a href="menu/sales.aspx" access="mainmenu,sales">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange">
            <a href="menu/bank.aspx" access="mainmenu,bank">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange">
            <a href="menu/store.aspx" access="mainmenu,stores">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange">
            <a href="menu/reports.aspx" access="mainmenu,reports">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange nodrugstore">
            <a href="menu/distribution.aspx" access="mainmenu,distribution">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-distribute-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label8" runat="server" Text="Label">Lang.MDistribution</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange nodrugstore">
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
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange nodrugstore">
            <a href="menu/asset.aspx" access="mainmenu,asset">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-ward-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label5" runat="server" Text="Label">Lang.Asset</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container noexchange nodrugstore">
            <a href="menu/production.aspx" access="mainmenu,production">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-ward-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label7" runat="server" Text="Label">Lang.MProduction</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container hidden exchange">
            <a href="menu/Exchange.aspx">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-bank-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label12" runat="server" Text="Label">Lang.CurrencyExchange</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <%--<asp:Image CssClass="sprites sprites-logo2 logo2" runat="server"/>--%>
        </div>
        <asp:HiddenField ID="showServicesOnTheOrderPoint" runat="server" />
    </div>
    <script type="text/javascript">
        $(function () {
            //if (!_Context.isAdmin)
                $(".welcomemenu a").each(enableMenu);

            if (_Context.isAccountingVer)
                $('.noacc').hide();
            _Context.baseUrl = ''
            function enableMenuLocal() {
                if (_options.viewController == interfaceEnum.Exchange)// exchange
                {
                    if ($(this).hasClass('exchange'))
                        $(this).removeClass('hidden');

                    if ($(this).hasClass('noexchange'))
                        $(this).hide();
                }
            }
            //if (!_Context.isAdmin)
            $(".pill-container").each(enableMenuLocal);
            if ($("#<%=showServicesOnTheOrderPoint.ClientID%>").val() == "1") {
                window.open('reports/accounting/services_old.aspx?baseon=2', '_blank');
            }
        });

    </script>
</asp:Content>
