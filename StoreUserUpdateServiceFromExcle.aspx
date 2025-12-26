<%@ page title="UpdateServiceFromExel" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="StoreUserUpdateServiceFromExcle, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <input type="hidden" runat="server" id="mMsg" class="mMsg" />
    <br />
    <div class="row">
        <div class="col-md-2">
       <span id="Title"></span>
            </div>
        <div class="col-md-10">
        <asp:FileUpload ID="FileUpload1" runat="server" />
        <br />
        <br />
        <asp:Button ID="btnUpload" runat="server" OnClick="btnUpload_Click" Text="Upload" />
        <br />
        <br />
        <div ID="Label1" runat="server" Text=""></div>
        <br />
        <asp:GridView ID="gvExcelFile" runat="server" CellPadding="4" forecolor="#0099ff" GridLines="None">
            <AlternatingRowStyle BackColor="White" ForeColor="#284775" />  
            <EditRowStyle BackColor="#999999" />  
            <FooterStyle BackColor="#5D7B9D" Font-Bold="True" ForeColor="White" />  
            <HeaderStyle BackColor="#5D7B9D" Font-Bold="True" ForeColor="White" />  
            <PagerStyle BackColor="#284775" ForeColor="White" HorizontalAlign="Center" />  
            <RowStyle BackColor="#F7F6F3" ForeColor="#333333" />  
            <SelectedRowStyle BackColor="#E2DED6" Font-Bold="True" ForeColor="#333333" />  
            <SortedAscendingCellStyle BackColor="#E9E7E2" />  
            <SortedAscendingHeaderStyle BackColor="#506C8C" />  
            <SortedDescendingCellStyle BackColor="#FFFDF8" />  
            <SortedDescendingHeaderStyle BackColor="#6F8DAE" /> 
        </asp:GridView>
            </div>
    </div>
    <script>

        $(function () {
            var msg = $('.mMsg').val();
            if (msg)
                Growl.Notice(msg);
            $('#Title').html(Lang.UpdateServiceFromExel + " : ");
        });
    </script>
</asp:Content>
