<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="ExcelToJson, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div class="row">
        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-2 label-30 padding-0-left">
            Lang.ChooseFile
        </asp:Label>
        <div class="col-xs-12 col-lg-4 padding-0-left">
            <asp:FileUpload runat="server" ID="mFile" CssClass="fileupload" />
        </div>
        <div class="col-xs-12 col-lg-2">
            <asp:LinkButton runat="server" ID="doCreateJson" OnClick="doCreateJson_Click" CssClass="btn btn-sm btn-primary btn-block">
                <i class="fa fa-upload"></i>
                <asp:Label runat="server">Lang.CreateJson</asp:Label>
            </asp:LinkButton>
        </div>
        <div class="col-xs-12 col-lg-4">
            <asp:Label runat="server" ID="lblUploadMessage" CssClass="label-30 alert block padding-0 padding-5-right" EnableViewState="False">
            </asp:Label>
        </div>
    </div>
</asp:Content>

