<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="storeuserserviceprices, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar"></div>
    <input type="hidden" runat="server" id="mMsg" class="mMsg" />
    <br />
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12">
               <strong><asp:Label runat="server" Text="Lang.AppPriceModelTitle" />: </strong><asp:Label runat="server" Text="Lang.AppPriceModel" />
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-6 form-group-container">
            <div class="form-group">
                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                    <asp:Button runat="server" ID="doSavePrice1" OnClick="doSavePrice_Click" Text="Lang.Save (F2)" CssClass="btn btn-primary doSavePrice" />
                    <a href="StoreUserUpdateServiceFromExcle.aspx" target="blank" id="UpdateServiceFromExel" class="btn btn-primary"></a>
                    <a href="list.aspx?table=saletype" id="sppgLink" class="btn btn-success"></a>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-6 form-group-container">
            <div class="form-group">
                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                </div>
            </div>
        </div>
    </div>
    <asp:PlaceHolder runat="server" ID="mH"></asp:PlaceHolder>
    <script>

        $(function () {
            var msg = $('.mMsg').val();
            if (msg)
                Growl.Notice(msg);
            $('#UpdateServiceFromExel').html(Lang.UpdateServiceFromExel);
            $('#sppgLink').html(Lang.DiscountForPersonGroup);
            $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.ServicePricing } }));
        });
    </script>
</asp:Content>

