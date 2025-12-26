<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="customswelcome, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.MainPage" />
    </div>


    <div id="pillsContainer" runat="server" class="row sub-system system-customs">
        <JP:Pill ID="pillCustoms" runat="server" Access="customs,customs" IconClass="sprites-getprice-32" Text="Lang.Customs" Href="list.aspx?table=Customs" />
        <JP:Pill ID="pillPersonnelGroup" runat="server" Access="customs,personnelgroup" IconClass="sprites-personnelgroup-32" Text="Lang.PersonnelGroup" Href="list.aspx?table=PersonnelGroup&menu=accountinga" />
        <JP:Pill ID="pillPersons" runat="server" Access="customs,person" IconClass="sprites-person-32" Text="Lang.Persons" Href="list.aspx?table=Personnel&view=persons" />
        <JP:Pill ID="pillServiceType" runat="server" Access="customs,servicetype" IconClass="sprites-producttype-32" Text="Lang.ServiceType" Href="list.aspx?table=ServiceType&menu=storea" />
        <%--<JP:Pill ID="pillCommodity" runat="server" Access="customs,service" IconClass="sprites-product-32" Text="Lang.Service" Href="list.aspx?table=Service&menu=storea" />--%>
        <JP:Pill ID="pillRoles" runat="server" Access="customs,roles" IconClass="sprites-role-32" Text="Lang.Permission" Href="list.aspx?table=roles" />
        <JP:Pill ID="pillUsers" runat="server" Access="customs,users" IconClass="sprites-users-32" Text="Lang.Users" Href="list.aspx?table=users" />
        <JP:Pill ID="pillDbAdmin" runat="server" Access="customs,database" IconClass="sprites-dbadmin-32" Text="Lang.DataBaseAdmin" Href="dbadmin.aspx" />
      <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder> 
    </div>

    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,customs'], '../');
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-customs a").each(enableMenu);
            }
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'managera', 1)
            //setClassManager();
        });
    </script>
</asp:Content>
