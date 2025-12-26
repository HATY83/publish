<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="PurchaseFromExcel, accounting" %>

<%@ Register Src="controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc2" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>

    <asp:Label runat="server" ID="mMsg" CssClass="alert block" Visible="False" EnableViewState="False"></asp:Label><br />
    <div class="row dashed-bottom">
        <div class="col-md-1">
            <asp:Label runat="server" Text="Lang.ChooseFile" CssClass="padding-10-bottom margin-10-bottom yekan-family block"></asp:Label>
        </div>
        <div class="col-md-4">
            <div class="col-xs-8">
                <asp:FileUpload runat="server" ID="mFileUpload" CssClass="fileupload" />
            </div>
            <div class="col-xs-4">
                <asp:Label CssClass="" runat="server" ID="mFileName"></asp:Label>
            </div>
        </div>
        <div class="col-md-4">
            <asp:Button runat="server" ID="doUpload" Text="Lang.Upload" OnClick="doUpload_Click" CssClass="btn btn-sm btn-primary" />
        </div>
    </div>
    <br />
    <asp:Panel runat="server" ID="mDetail" Visible="false">
        <asp:Label runat="server" ID="mHeaders" Visible="false"></asp:Label>
        <asp:Label runat="server" Text="Lang.Preview"></asp:Label>:
        <asp:Label runat="server" ID="mPreview"></asp:Label><br />
        <div class="SettingRow">
            <uc2:ReportSetting ID="mReportSetting" runat="server" />
        </div>
        <asp:CheckBox runat="server" ID="mHeaderRow1" Text="Lang.HeaderRow1" Checked="true" /><br />
        <asp:CheckBox runat="server" ID="mReverseRows" Text="Lang.ReverseRows" Checked="false" Visible="false" /><br />
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.StartWorkFlow"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mStartWorkFlow" CssClass="startworkflow form-control input-sm" />
                    <input type="hidden" runat="server" ID="StartWorkFlowID" class="startworkflowid" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.Store"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mStore" CssClass="store form-control input-sm" />
                    <input type="hidden" runat="server" ID="StoreID" class="storeid" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.Seller"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mSeller" CssClass="seller form-control input-sm" />
                    <input type="hidden" runat="server" ID="SellerID" class="sellerid"/>
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.Date"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mDate" CssClass="dateSelect form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.ColNo Lang.CommodityCode"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mCommodityCodeIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.ColNo Lang.Num"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mNumIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.ColNo Lang.BuyPrice"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mBuyPriceIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.ColNo Lang.SalePrice"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mSalePriceIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding hidden">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.ColNo Lang.Discount"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mDiscountIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="left-aligned-label col-xs-12 col-sm-4 col-md-1" Text="Lang.ColNo Lang.ExpirationDate"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mExpireDateIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12">
            <asp:Button runat="server" ID="doCompare" Text="Lang.FactorRole" OnClick="CreatePurchase_Click" CssClass="btn btn-success" />
        </div>
        <asp:PlaceHolder runat="server" ID="mResult"></asp:PlaceHolder>
    </asp:Panel>
    <script>
        $(function () {
            debugger;
            dateSelect('.dateSelect');
            autoComplete('Stores', 'storeauto', '.store', '.storeid');
            var _autourl = 'get.aspx?op=Auto&table=Workflow&qd=starttaskautobyuser&Type=2' + appendTime();
            autoComplete('Workflow', 'starttaskautobyuser', '.startworkflow', '.startworkflowid', null, null, null, null, _autourl);
            autoCompleteFree('Personnel', 'personnelselectauto', '.seller', '.sellerid', null
                , function (data, i, n, value) {
                    //$('#SellerID').val('');
                    return formatPersonnelItem(data);
                });

            $("#bar").prepend(breadcrumb({
                title: Lang.BankDifference,
                parent: {
                    title: Lang.BankAndCheck,
                    url: 'menu/bank.aspx'
                }
            }));
        });
    </script>
</asp:Content>



