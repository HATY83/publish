<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_admin, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.Management" />
    </div>


    <div id="pillsContainer" runat="server" class="row sub-system system-admin">
        <JP:Pill ID="pillConfig" runat="server" Access="admin,config" IconClass="sprites-config-32" Text="Lang.Settings" Href="list.aspx?table=config" />
        <JP:Pill ID="pillRoles" runat="server" Access="admin,roles" IconClass="sprites-role-32" Text="Lang.Permission" Href="list.aspx?table=roles" />
        <JP:Pill ID="pillUsers" runat="server" Access="admin,users" IconClass="sprites-users-32" Text="Lang.Users" Href="list.aspx?table=users" />
        <%--<JP:Pill ID="pill2" runat="server" Access="admin,introduceddoctor" IconClass="sprites-users-32" Text="Lang.IntroducedDoctors" Href="list.aspx?table=IntroducedDoctors" />--%>
        <JP:Pill ID="pillDbAdmin" runat="server" Access="admin,database" IconClass="sprites-dbadmin-32" Text="Lang.DataBaseAdmin" Href="dbadmin.aspx" />
        <JP:Pill ID="pillCloseTopics" runat="server" Access="admin,close" IconClass="sprites-closetopic-32" Text="Lang.CloseTopics" Href="CloseTopics.aspx" />
        <JP:Pill ID="pillFinanceYear" runat="server" Access="admin,financeyear" IconClass="sprites-financeyear-32" Text="Lang.FinanceYear" Href="list.aspx?table=FinanceYear" />
        <JP:Pill ID="pillOpenTopics" runat="server" Access="admin,open" IconClass="sprites-opentopic-32" Text="Lang.ActivateYear" Href="OpenTopics.aspx" />
        
        <JP:Pill ID="pillMonetaryunit" runat="server" Level="2" Access="admin,monetaryunit" IconClass="sprites-monetaryunit-32" Text="Lang.MonetaryUnit" Href="list.aspx?table=MonetaryUnit" />
        <JP:Pill ID="pillConversion" runat="server" Level="2" Access="admin,conversion" IconClass="sprites-conversion-32" Text="Lang.Conversion" Href="list.aspx?table=Conversion" />
        
        <JP:Pill ID="pillHoliDays" runat="server" Access="admin,holidays" IconClass="sprites-holiday-32" Text="Lang.Holidays" Href="list.aspx?table=HoliDays&view=holidays" />        
        <JP:Pill ID="pillPcPos" runat="server" Access="admin,pcpos" IconClass="sprites-monetaryunit-32" Text="Lang.POS" Href="list.aspx?table=PcPos" />
        <JP:Pill ID="pillStart" runat="server" Access="admin,start" IconClass="sprites-getprice-32" Text="Lang.Start" Href="start.aspx" />
        <JP:Pill ID="pillCloseStore" runat="server" Access="admin,storehandling" IconClass="sprites-getprice-32" Text="Lang.CloseStore" Href="list.aspx?table=StoreHandling" />
        <JP:Pill ID="pillSmsItems" runat="server" Access="admin,smsqueue" IconClass="sprites-contactcenter-32" Text="Lang.SMSManagement" Href="smsmanagement.aspx" />
        <JP:Pill ID="pill1" runat="server" Access="admin,smsqueue" Visible="false" IconClass="sprites-contactcenter-32"  Text="Lang.Advertisement" Href="list.aspx?table=Advertisement" />
        <JP:Pill ID="pillTransfer" runat="server" ViewControllerClass="nodrugstore" Access="admin,database" IconClass="sprites-getprice-32" Text="Lang.TransferFactors" Href="transfer.aspx" />
        <JP:Pill ID="pillExportToSeasonalTrades" runat="server" Access="admin,database" Visible="false" IconClass="sprites-getprice-32" Text="Lang.ExportToSeasonalTrades" Href="ExportToSeasonalTrades.aspx" />
        <JP:Pill ID="pillCustomDescription" runat="server" ViewControllerClass="nodrugstore" Access="admin,customdescription"  IconClass="sprites-definition-32" Text="Lang.CustomDescription" Href="list.aspx?table=CustomDescription" />
        <JP:Pill ID="pillCountry" runat="server" ViewControllerClass="nodrugstore" Access="admin,country" IconClass="sprites-form-32" Text="Lang.Country" Href="list.aspx?table=Country&menu=admin" />
        <JP:Pill ID="pillProvince" runat="server" ViewControllerClass="nodrugstore" Access="admin,province" IconClass="sprites-form-32" Text="Lang.Province" Href="list.aspx?table=Province&menu=admin" />
        <JP:Pill ID="pillCity" runat="server" ViewControllerClass="nodrugstore" Access="admin,city" IconClass="sprites-form-32" Text="Lang.City" Href="list.aspx?table=City&menu=admin" />
        <JP:Pill ID="pillBranch" runat="server" ViewControllerClass="nodrugstore" Access="admin,branch" IconClass="sprites-form-32" Text="Lang.Branch" Href="list.aspx?table=Branch&menu=admin" Visible="false"/>
        <%--<JP:Pill ID="pillServiceSynchronization" runat="server" Access="admin,database" IconClass="sprites-getprice-32" Text="Lang.ServiceSynchronization" Href="ServiceSynchronization.aspx" />--%>
      <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder> 
    </div>

    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,admin'], '../');            
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-admin a").each(enableMenu);
                $(".pill-container").each(enableMenuInternal);
            }
            createCookie('activeMenu', 'managera', 1)
            setClassManager();
        });
    </script>
</asp:Content>

