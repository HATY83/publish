<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="reports_Default, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <a href='../list.aspx?table=reports'>
        <asp:Label Text="Lang.MReportBuilders" runat="server" />
    </a><br />
    <asp:PlaceHolder runat="server" ID="mList"></asp:PlaceHolder>
    <script type="text/javascript">
        $(function () {
            setClassReport();
        });
    </script>
</asp:Content>
