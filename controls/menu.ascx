<%@ control language="C#" autoeventwireup="true" inherits="controls_menu, accounting" %>
<!--Mega Menu Anchor-->
<li>
    <a id="drugstorea" href="<%= ResolveClientUrl("~/")%>menu/drug.aspx" class='menua noexchange drugstore' title='<%= "MManagement".Translate() %>' access="mainmenu,sales" >
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "DrugStore".Translate() %>' class="navbar-img sprites sprites-cart-small" />
        <asp:Label Text="Lang.DrugStore" runat="server" />
    </a>
</li>
<li>
    <a id="sysa" href="<%= ResolveClientUrl("~/")%>menu/sys.aspx" class='menua noexchange nodrugstore' title='<%= "MManagement".Translate() %>' access="mainmenu,sys" level="3">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "MManagement".Translate() %>' class="navbar-img sprites sprites-system-small" />
        <asp:Label Text="Lang.MManagement" runat="server" />
    </a>
</li>
<li>
    <a id="managera" href="<%= ResolveClientUrl("~/")%>menu/admin.aspx" class='menua' title='<%= "Management".Translate() %>' access="mainmenu,admin">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Management".Translate() %>' class="navbar-img sprites sprites-admin-small" />
        <asp:Label Text="Lang.Management" runat="server" />
    </a>
</li>
<li>
    <a id="accountinga" href="<%= ResolveClientUrl("~/")%>menu/accounting.aspx" class='menua' title='<%= "Accounting".Translate() %>' access="mainmenu,accounting">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Accounting".Translate() %>' class="navbar-img sprites sprites-abacus-small" />
        <asp:Label Text="Lang.Accounting" runat="server" />
    </a>
</li>
<li>
    <a id="salesa" href="<%= ResolveClientUrl("~/")%>menu/sales.aspx" class='menua noexchange nodrugstore' title='<%= "SellAndBuy".Translate() %>' access="mainmenu,sales">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "SellAndBuy".Translate() %>' class="navbar-img sprites sprites-cart-small" />
        <asp:Label Text="Lang.SellAndBuy" runat="server" />
    </a>
</li>
<li>
    <a id="banka" href="<%= ResolveClientUrl("~/")%>menu/bank.aspx" class='menua noexchange' title='<%= "BankAndCheck".Translate() %>' access="mainmenu,bank">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "BankAndCheck".Translate() %>' class="navbar-img sprites sprites-bank-small" />
        <asp:Label Text="Lang.BankAndCheck" runat="server" />
    </a>
</li>
<li>
    <a id="storea" href="<%= ResolveClientUrl("~/")%>menu/store.aspx" class='menua noexchange' title='<%= "Store".Translate() %>' access="mainmenu,stores">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Store".Translate() %>' class="navbar-img sprites sprites-store-small" />
        <asp:Label Text="Lang.Store" runat="server" />
    </a>
</li>
<li>
    <a id="reportsa" href="<%= ResolveClientUrl("~/")%>menu/reports.aspx" class='menua' title='<%= "Reports".Translate() %>' access="mainmenu,reports">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Reports".Translate() %>' class="navbar-img sprites sprites-report-small" />
        <asp:Label Text="Lang.Reports" runat="server" />
    </a>
</li>
<li>
    <a id="dista" href="<%= ResolveClientUrl("~/")%>menu/distribution.aspx" class='menua noexchange nodrugstore' title='<%= "MDistribution".Translate() %>' access="mainmenu,distribution">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "MDistribution".Translate() %>' class="navbar-img sprites sprites-distribute-small" />
        <asp:Label Text="Lang.MDistribution" runat="server" />
    </a>
</li>
<li>
    <a id="salarysa" href="<%= ResolveClientUrl("~/")%>menu/salary.aspx" class='menua noexchange nodrugstore' title='<%= "MSalary".Translate() %>' access="mainmenu,salary">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "MSalary".Translate() %>' class="navbar-img sprites sprites-salary-small" />
        <asp:Label Text="Lang.MSalary" runat="server" />
    </a>
</li>
<li>
    <a id="asseta" href="<%= ResolveClientUrl("~/")%>menu/asset.aspx" class='menua noexchange nodrugstore' title='<%= "Asset".Translate() %>' access="mainmenu,asset">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Asset".Translate() %>' class="navbar-img sprites sprites-ward-small" />
        <asp:Label Text="Lang.Asset" runat="server" />
    </a>
</li>
<li>
    <a id="productiona" href="<%= ResolveClientUrl("~/")%>menu/production.aspx" class='menua noexchange nodrugstore' title='<%= "MProduction".Translate() %>' access="mainmenu,production">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "MProduction".Translate() %>' class="navbar-img sprites sprites-ward-small" />
        <asp:Label Text="Lang.MProduction" runat="server" />
    </a>
</li>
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
                        if (_options.viewController == interfaceEnum.Van) //Van
                        {
                            $(this).addClass('hidden');
                        }
                        else
                        {
                            $(this).addClass('disabled');
                        }
                    }
                }
            }

            // check level
            var level = $(this).attr("level");
            if (!level)
                level = 1;
            if (level > _Context.level)
                $(this).parent().hide();
            if (_options.viewController == interfaceEnum.Exchange)// exchange
            {
                if ($(this).hasClass('noexchange'))
                       $(this).parent().hide();
            }
            else
            {
                if ($(this).hasClass('drugstore'))
                    $(this).parent().hide();
            }

        }
        //if (!_Context.isAdmin)
            $(".menua").each(enableMenu);


        if (_Context.isAccountingVer)
            $('.noacc').hide();
    });
</script>
