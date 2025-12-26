<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="menu_basicdefinitions, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="row">
        <JP:PageHeader ID="pageHeader" runat="server" Text="Lang.BasicDefinitions" />
    </div>


    <div id="pillsContainer" runat="server" class="row sub-system system-basicdefinitions"> 
        <%--<JP:Pill ID="pillPersonnelGroup" runat="server" Access="basicdefinitions,chart" IconClass="sprites-personnelgroup-32" Text="Lang.PersonnelGroup" Href="list.aspx?table=PersonnelGroup&menu=basicsa" />--%>
        <JP:Pill ID="pillPersons" runat="server" Access="basicdefinitions,person" IconClass="sprites-person-32" Text="Lang.Buyers" Href="list.aspx?table=Personnel&view=persons&menu=basicsa" />
        <JP:Pill ID="pillMeasurementUnits" runat="server" Access="basicdefinitions,units" IconClass="sprites-units-32" Text="Lang.MeasurementUnits" Href="list.aspx?table=Units&view=unittaxpayers&menu=basicsa" />
        <%--<JP:Pill ID="pillServiceType" runat="server" Access="basicdefinitions,servicetype" IconClass="sprites-producttype-32" Text="Lang.ServiceType" Href="list.aspx?table=ServiceType&menu=basicsa" />--%>
        <JP:Pill ID="pillCommodity" runat="server" Access="basicdefinitions,service" IconClass="sprites-product-32" Text="Lang.Service" Href="list.aspx?table=Service&view=servicetaxpayers&menu=basicsa" />
        <%--<JP:Pill ID="pillStore" runat="server" Access="stores,store" IconClass="sprites-store-32" Text="Lang.Store" Href="list.aspx?table=Stores&menu=storea" />--%>
      <asp:PlaceHolder runat="server" ID="mFreeForms"></asp:PlaceHolder> 
    </div>

    <script type="text/javascript">
        $(function () {
            checkAccess(['mainmenu,basicdefinitions'], '../');            
            var isadmin = $('.isadmin').val();
            if (isadmin != '1') {
                $(".system-basicdefinitions a").each(enableMenu);
            }
            $(".pill-container").each(enableMenuInternal);
            createCookie('activeMenu', 'basicsa', 1)            
            setClassBasic();
        });
    </script>
</asp:Content>

