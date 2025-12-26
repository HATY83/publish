<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_drugstoreadmin, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.Management" />
    </div>


    <div id="pillsContainer" runat="server" class="row sub-system system-admin">
        <JP:Pill ID="pillConfig" runat="server" Access="admin,config" IconClass="sprites-config-32" Text="Lang.Settings" Href="list.aspx?table=config" />
        <JP:Pill ID="pillDrugStoreConfig" runat="server" Access="admin,drugstoreconfig" ViewControllerClass="not_ku_drugstore" IconClass="sprites-config-32" Text="Lang.DrugStoreConfig" Href="list.aspx?table=DrugStoreConfig&menu=accountinga" />
        <JP:Pill ID="pillDbAdmin" runat="server" Access="admin,database" IconClass="sprites-dbadmin-32" Text="Lang.DataBaseAdmin" Href="dbadmin.aspx" />
        <JP:Pill ID="pillRoles" runat="server" Access="admin,roles" IconClass="sprites-role-32" Text="Lang.Permission" Href="list.aspx?table=roles" />
        <JP:Pill ID="pillUsers" runat="server" Access="admin,users" IconClass="sprites-users-32" Text="Lang.Users" Href="list.aspx?table=users" />
        <JP:Pill ID="pillTechnicalRight" runat="server" Access="admin,technicalright" ViewControllerClass="not_ku_drugstore" IconClass="sprites-voucher-32"  Text="Lang.TechnicalRights" Href="list.aspx?table=TechnicalRight&menu=accountinga" />
        <JP:Pill ID="pillInsuranceType" runat="server" Access="admin,insurancetype" ViewControllerClass="not_ku_drugstore" IconClass="sprites-voucher-32"  Text="Lang.InsuranceType" Href="list.aspx?table=InsuranceType&menu=accountinga" />
        <JP:Pill ID="pillDoctor" runat="server" Access="admin,doctor" IconClass="sprites-voucher-32"  Text="Lang.DoctorDB" Href="list.aspx?table=Doctor&menu=accountinga" />
        <JP:Pill ID="pillHoliDays" runat="server" Access="admin,holidays" IconClass="sprites-holiday-32" Text="Lang.Holidays" Href="list.aspx?table=HoliDays&view=holidays" />        
        <JP:Pill ID="pillPcPos" runat="server" Access="admin,pcpos" ViewControllerClass="not_ku_drugstore" IconClass="sprites-monetaryunit-32" Text="Lang.POS" Href="list.aspx?table=PcPos" />
        <JP:Pill ID="pillSmsItems" runat="server" Access="admin,smsqueue" IconClass="sprites-contactcenter-32" Text="Lang.SmsQueue" Href="list.aspx?table=items" />
        <JP:Pill ID="pillBranch" runat="server"  Access="admin,branch" IconClass="sprites-form-32" Text="Lang.Branch" Href="list.aspx?table=Branch&menu=admin" Visible="false"/>
      <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder> 
    </div>

    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,admin'], '../');            
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-admin a").each(enableMenu);
            }
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'managera', 1)            
            setClassManager();
        });
    </script>
</asp:Content>

