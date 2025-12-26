<%@ page language="C#" autoeventwireup="true" masterpagefile="~/Master.master" inherits="StoreUserWelcome, accounting" %>


<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div align="center">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.WelcomeMessage" />
    </div>
    <div class="row">
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=userconfig">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-config-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label1" runat="server" Text="Label">Lang.Management</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=MetaSpecification&menu=storea">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-invoice-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label13" runat="server" Text="Label">Lang.MetaSpecification</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=Service&menu=storea">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-product-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label11" runat="server" Text="Label">Lang.Service</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="storeuserserviceprices.aspx">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-monetaryunit-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label6" runat="server" Text="Label">Lang.ServicePricing</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=Grouping&menu=salesa">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-invoice-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label10" runat="server" Text="Label">Lang.Grouping</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=Personnel&view=storeuserpersons">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-person-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label19" runat="server" Text="Label">Lang.Persons</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=StoreUserWorkSchedule">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-invoice-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label7" runat="server" Text="Label">Lang.SetupWorkSchedule</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=DoctorTurn">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-invoice-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label8" runat="server" Text="Label">Lang.DoctorTurns</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=Basket">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-storedraft-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label3" runat="server" Text="Label">Lang.BuyBags</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=DiscountCard">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-storedraft-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label2" runat="server" Text="Label">Lang.Wallet</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="reports/app/persons.aspx">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-person-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label4" runat="server" Text="Label">Lang.AppReportPersons</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="reports/app/services.aspx">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-bill-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label5" runat="server" Text="Label">Lang.CommoditySaleReport</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=Content">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-invoice-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label9" runat="server" Text="Label">Lang.Content</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=SliderManagement">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-invoice-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label12" runat="server" Text="Label">Lang.SliderManagement</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=ServicePriceReport">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-report-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label14" runat="server" Text="Label">Lang.ServicePriceReport</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=ServicePriceReport&view=storeletters">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-report-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label15" runat="server" Text="Label">Lang.QuestionAndAnswer</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=BulkRequest">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-report-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label16" runat="server" Text="Label">Lang.BulkPurchaseRequest</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=UserFile">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-report-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label17" runat="server" Text="Label">Lang.UserDocuments</asp:Label>
                    </div>
                </div>
            </a>
        </div>
        <div class="col-xs-12 col-md-4 col-lg-4 pill-container">
            <a href="list.aspx?table=CustomersComments">
                <div class="pill">
                    <div class="icon">
                        <img src="<%= UIHelper.DummyImage() %>" class="sprites sprites-report-32" />
                    </div>
                    <div class="text">
                        <asp:Label ID="Label18" runat="server" Text="Label">Lang.CustomersComments</asp:Label>
                    </div>
                </div>
            </a>
        </div>
    </div>
    <script type="text/javascript">
    </script>
</asp:Content>

