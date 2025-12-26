<%@ control language="C#" autoeventwireup="true" inherits="controls_goldstoremenu, accounting" %>
<!--Mega Menu Anchor-->
<li>
    <a id="goldstorea" href="<%= ResolveClientUrl("~/")%>menu/goldsales.aspx" class='menua' title='<%= "MManagement".Translate() %>' access="mainmenu,sales">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "DrugStore".Translate() %>' class="navbar-img sprites sprites-cart-small" />
        <asp:Label Text="Lang.SellAndBuy" runat="server" />
    </a>
</li>
<li>
    <a id="storea" href="<%= ResolveClientUrl("~/")%>menu/goldstorestore.aspx" class='menua noexchange' title='<%= "Store".Translate() %>' access="mainmenu,stores">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Store".Translate() %>' class="navbar-img sprites sprites-store-small" />
        <asp:Label Text="Lang.Store" runat="server" />
    </a>
</li>
<li>
    <a id="accountinga" href="<%= ResolveClientUrl("~/")%>menu/goldstoreaccounting.aspx" class='menua' title='<%= "Accounting".Translate() %>' access="mainmenu,accounting">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Accounting".Translate() %>' class="navbar-img sprites sprites-abacus-small" />
        <asp:Label Text="Lang.Accounting" runat="server" />
    </a>
</li>
<li>
    <a id="banka" href="<%= ResolveClientUrl("~/")%>menu/goldstorebank.aspx" class='menua noexchange' title='<%= "BankAndCheck".Translate() %>' access="mainmenu,bank">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "BankAndCheck".Translate() %>' class="navbar-img sprites sprites-bank-small" />
        <asp:Label Text="Lang.BankAndCheck" runat="server" />
    </a>
</li>
<li>
    <a id="reportsa" href="<%= ResolveClientUrl("~/")%>menu/goldstorereports.aspx" class='menua' title='<%= "Reports".Translate() %>' access="mainmenu,reports">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Reports".Translate() %>' class="navbar-img sprites sprites-report-small" />
        <asp:Label Text="Lang.Reports" runat="server" />
    </a>
</li>
<li>
    <a id="managera" href="<%= ResolveClientUrl("~/")%>menu/goldstoreadmin.aspx" class='menua' title='<%= "Management".Translate() %>' access="mainmenu,admin">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Management".Translate() %>' class="navbar-img sprites sprites-admin-small" />
        <asp:Label Text="Lang.Management" runat="server" />
    </a>
</li>
<% if (SiteSettings.DongleSalary)
    { %>
<li>
    <a id="salarysa" href="<%= ResolveClientUrl("~/")%>menu/salary.aspx" class='menua noexchange nodrugstore' title='<%= "MSalary".Translate() %>' access="mainmenu,salary">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "MSalary".Translate() %>' class="navbar-img sprites sprites-salary-small" />
        <asp:Label Text="Lang.MSalary" runat="server" />
    </a>
</li>
<%} %>
<%--<br />
<br />
<li>
    <h4><span class="label label-info" style="margin-right:15px">پشتیبانی : </span></h4>
</li>
<li>
    <h4><span class="label label-info text-left" style="margin-right:15px;"> <span style="margin-right:5px;">0992</span><span style="margin-right:5px;">036</span><span>1599</span> </span></h4>
</li>
<li>
    <h4><span class="label label-info" style="margin-right:15px"><span style="margin-right:5px;">0918</span><span style="margin-right:5px;">325</span><span>1209</span> </span></h4>
</li>
<li>
    <h4><span class="label label-info" style="margin-right:15px"><span style="margin-right:5px;">0918</span><span style="margin-right:5px;">236</span><span>4575</span> </span></h4>
</li>--%>
<div id="submenu" class="megamenu popupOptions" style='position: absolute'>
</div>

<script type="text/javascript">
    $(function () {
        function enableMenu() {
            var access = $(this).attr("access");
            if (access && access.length > 0) {
                var formButton = access.split(",");
                if (formButton.length == 2) {
                    if (!hasAccess("link", formButton[0], formButton[1])) {
                        $(this).attr("href", "#");
                        $(this).addClass('disabled');
                    }
                }
            }

            // check level
            var level = $(this).attr("level");
            if (!level)
                level = 1;
            if (level > _Context.level)
                $(this).parent().hide();

        }
        //if (!_Context.isAdmin)
        $(".menua").each(enableMenu);


        if (_Context.isAccountingVer)
            $('.noacc').hide();
    });
</script>
