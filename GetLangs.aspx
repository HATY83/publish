<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="GetLangs, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div class="text-center margin-100-top">
        <asp:Button ID="doGetLangs" runat="server" Text="Lang.Apply" OnClick="doGetLangs_Click" CssClass="btn btn-primary"/>
    </div>
</asp:Content>

