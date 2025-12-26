<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="getprice, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <br />
    <br />
    <br />
    <div class="row">
        <div class="col-lg-12 col-md-12 col-sm-12 align-center">
            <asp:ScriptManager ID="ScriptManager1" runat="server"></asp:ScriptManager>
            <asp:UpdatePanel ID="updatePanelMain" runat="server">
                <ContentTemplate>
                    <asp:Button runat="server" ID="UpdateDrugPrice" Text="Lang.UpdateDrugPrice" CssClass="updatedrugprice hidden" OnClick="UpdateTaminPrice" />
                    <%--<asp:Button runat="server" ID="UpdateNiroMosalah" Text="Lang.UpdateNiroMosalah" CssClass="updateniromosalah" OnClick="UpdateTaminPrice" />--%>
                    <br />
                    <br />
                    <h4><asp:Label runat="server" ID="msg" CssClass="msgg"></asp:Label></h4>
                </ContentTemplate>
            </asp:UpdatePanel>
            <br />
            <br />
            <asp:UpdateProgress ID="UpdateProgress1" runat="server" AssociatedUpdatePanelID="updatePanelMain" DisplayAfter="200">
                <ProgressTemplate>
                    <div class="">
                        <h4><asp:Label runat="server" ID="doing" CssClass="doing"></asp:Label>
                        <br />
                        <br />
                        <img src="img/ajax-loader.gif" class="" /></h4>
                    </div>
                </ProgressTemplate>
            </asp:UpdateProgress>
        </div>
    </div>

    <script type="text/javascript">
        $(document).ready(function () {
            $('.updatedrugprice').click(function () {
                $('.msgg').text('');
                $('.doing').text(Lang.WFStatusInProgress + ' ' + Lang.UpdateDrugPrice + ' ' + Lang.PleaseWait);

            });
            setTimeout(function () {
                $('.updatedrugprice').click();
            }, 20)
        });

            //$('.updateniromosalah').click(function () {
            //    $('.msgg').text('');
            //    $('.doing').text(Lang.WFStatusInProgress + ' ' + Lang.UpdateNiroMosalah + ' ' + Lang.PleaseWait);

            //});
      </script>
</asp:Content>


