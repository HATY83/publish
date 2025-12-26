<%@ control language="C#" autoeventwireup="true" inherits="controls_taxpayermenu, accounting" %>
<!--Mega Menu Anchor-->
<li class="has-children">
    <a id="basicsa" href="<%= ResolveClientUrl("~/")%>menu/basicdefinitions.aspx" class='menua' title='<%= "BasicDefinitions".Translate() %>' access="mainmenu,basicdefinitions">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "BasicDefinitions".Translate() %>' class="navbar-img sprites sprites-basicdefinitions-small" />
        <asp:Label Text="Lang.BasicDefinitions" runat="server" />
    </a>
    <ul class="sub-nav">
        <li>
            <a href="<%= ResolveClientUrl("~/")%>list.aspx?table=Personnel&view=persons&menu=basicsa" class="menua" access="mainmenu,basicdefinitions">
                <span class="sub-icon icon-buyer"></span>
                <asp:Label runat="server" Text="Lang.Buyers"></asp:Label>
            </a>
        </li>
        <li>
            <a href="<%= ResolveClientUrl("~/")%>list.aspx?table=Units&menu=basicsa" class="menua" access="mainmenu,basicdefinitions">
                <span class="sub-icon icon-units"></span>
                <asp:Label runat="server" Text="Lang.MeasurementUnits"></asp:Label>
            </a>
        </li>
        <li>
            <a href="<%= ResolveClientUrl("~/")%>list.aspx?table=Service&menu=basicsa" class="menua" access="mainmenu,basicdefinitions">
                <span class="sub-icon icon-service"></span>
                <asp:Label runat="server" Text="Lang.Service"></asp:Label>
            </a>
        </li>
    </ul>
</li>
<li class="has-children open">
    <a id="taxinvoicea" href="<%= ResolveClientUrl("~/")%>menu/taxpayersales.aspx" class='menua' title='<%= "StoreDraftTaxInvoice".Translate() %>' access="mainmenu,taxinvoice">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "StoreDraftTaxInvoice".Translate() %>' class="navbar-img sprites sprites-taxinvoice-small" />
        <asp:Label Text="Lang.StoreDraftTaxInvoice" runat="server" />
    </a>
    <ul class="sub-nav">
        <li>
            <a href="<%= ResolveClientUrl("~/")%>list.aspx?table=StoreDraft&menu=taxinvoicea&view=goldstoredrafts" class="menua" access="taxinvoice,storedraft">
                <span class="sub-icon icon-draft"></span>
                <asp:Label runat="server" Text="Lang.GoldStoreDraft"></asp:Label>
            </a>
        </li>
        <li>
            <a href="<%= ResolveClientUrl("~/")%>taxinvoice.aspx" class="menua" access="taxinvoice,taxinvoice">
                <span class="sub-icon icon-tax"></span>
                <asp:Label runat="server" Text="Lang.StoreDraftTaxInvoice"></asp:Label>
            </a>
        </li>
    </ul>
</li>
<li class="has-children open">
    <a id="managera" href="<%= ResolveClientUrl("~/")%>menu/taxpayeradmin.aspx" class='menua' title='<%= "Management".Translate() %>' access="mainmenu,admin">
        <img src='<%= UIHelper.DummyImage() %>' alt='<%= "Management".Translate() %>' class="navbar-img sprites sprites-admin-small" />
        <asp:Label Text="Lang.Management" runat="server" />
    </a>
    <ul class="sub-nav">
        <li>
            <a href="<%= ResolveClientUrl("~/")%>dbadmin.aspx" class="menua" access="admin,database">
                <span class="sub-icon icon-db"></span>
                <asp:Label runat="server" Text="Lang.DataBaseAdmin"></asp:Label>
            </a>
        </li>
        <li>
            <a href="<%= ResolveClientUrl("~/")%>list.aspx?table=roles" class="menua" access="admin,roles">
                <span class="sub-icon icon-roles"></span>
                <asp:Label runat="server" Text="Lang.Permission"></asp:Label>
            </a>
        </li>
        <li>
            <a href="<%= ResolveClientUrl("~/")%>list.aspx?table=users" class="menua" access="admin,users">
                <span class="sub-icon icon-users"></span>
                <asp:Label runat="server" Text="Lang.Users"></asp:Label>
            </a>
        </li>
    </ul>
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

        // tree toggle for basic definitions
        $('.has-children > a').on('click', function (e) {
            e.preventDefault();
            $(this).closest('li').toggleClass('open');
        });
    });
</script>
