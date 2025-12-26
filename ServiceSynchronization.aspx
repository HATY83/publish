<%@ page title="UpdateServiceFromExel" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="ServiceSynchronization, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <input type="hidden" runat="server" id="mMsg" class="mMsg" />
    <br />
    <div class="row padding-40-top" align="center">
        <div class="col-md-12">
            <asp:Button ID="btnUpload" runat="server" OnClick="btnUpload_Click" CssClass="btn-dark-grey width-20-percent syncservicebtn" Text="Lang.ServiceSynchronizationButtn" />
        </div>
        <div  class="col-md-12 padding-40-top">
            <div id="Label1" runat="server" text="" class="label1"></div>
        </div>
    </div>
    <script>

        $(function () {
            var msg = $('.mMsg').val();
            if (msg)
                Growl.Notice(msg);
            $('#Title').html(Lang.UpdateServiceFromExel + " : ");
            $('.syncservicebtn')
                .click(function () {
                    $('.label1').html(Lang.ProccessingPleaseWait);
                });
        });
    </script>
</asp:Content>
