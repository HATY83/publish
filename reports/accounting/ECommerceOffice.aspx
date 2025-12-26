<%@ page language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_ECommerceOffice, accounting" %>

<%@ Register Src="../../controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
     <asp:Panel ID="panelDBs" runat="server" CssClass="well callout padding-5">
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.DataBase</asp:Label>
                </h5>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <asp:CheckBoxList runat="Server" ID="mDBList" RepeatLayout="Flow" RepeatDirection="Horizontal" />
            </div>
        </div>
     </asp:Panel>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 form-group-container">
                <asp:Label ID="Label3" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.TopicName</asp:Label>
                <div class="form-group">
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mTotals" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container hidden">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label runat="server">Lang.AmountPrice</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mAmount" runat="server" CssClass="T form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-md-8 col-lg-3 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block height-30" value="" />

                </div>
            </div>
        </div>
<%--        <input type="text" runat="server" id="mFromPreviousPageDue" class="hidden mfrompreviouspagedue"/>
        <input type="text" runat="server" id="mFromPreviousPageOwe"  class="hidden mfrompreviouspageowe"/>--%>
    </div>
    
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <asp:Panel ID="voucherDetailPanel" runat="server">
        <JP:MiniHeader runat="server" Text="Lang.ECommerceOfficeReport" ID="mGridTitle" />
        <div class="row">
            <div class="col-xs-3">
                <div class="d-flex flex-row align-items-center justify-content-start mb-3 paginationSelect">
                    <asp:Label runat="server" AssociatedControlID="PageSizeList">Lang.RowCountShownInPage</asp:Label>
                    <asp:DropDownList id="PageSizeList"
                        AutoPostBack="True"
                        OnSelectedIndexChanged="Selection_Page_Change"
                        runat="server" >
                        <asp:ListItem Selected="True">25</asp:ListItem>
                        <asp:ListItem>50</asp:ListItem>
                        <asp:ListItem>100</asp:ListItem>
                        <asp:ListItem>500</asp:ListItem>
                        <asp:ListItem>1000</asp:ListItem>
                        <asp:ListItem>5000</asp:ListItem>
                    </asp:DropDownList>
                </div>
            </div>
            <div class="col-xs-12" id="grid-view-container">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="mGrid_Sorting" AllowCustomPaging="true" AllowPaging="true" PageSize="25"  ShowFooter="false" 
                    OnPageIndexChanging="mGrid_PageIndexChanging" PagerSettings-Mode="NumericFirstLast" PagerSettings-Position ="TopAndBottom">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
<%--                                <%# Container.DataItemIndex + 1 %>--%>
                                <asp:Label ID="lblRowNumber" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="Date" HeaderText="Lang.Date" ItemStyle-HorizontalAlign="Center" SortExpression="Date" />
                        <asp:BoundField DataField="TotalAccountCode" HeaderText="Lang.TotalAccountCode" ItemStyle-HorizontalAlign="Center" SortExpression="TotalAccountCode" />
                        <asp:BoundField DataField="TotlaAccountTitle" HeaderText="Lang.TotlaAccountTitle" ItemStyle-HorizontalAlign="Center" SortExpression="TotlaAccountTitle" />
                        <asp:BoundField DataField="MoeinAccountCode" HeaderText="Lang.MoeinAccountCode" ItemStyle-HorizontalAlign="Center" SortExpression="MoeinAccountCode" />
                        <asp:BoundField DataField="MoeinAccountTitle" HeaderText="Lang.MoeinAccountTitle" ItemStyle-HorizontalAlign="Center" SortExpression="MoeinAccountTitle" />
                        <asp:BoundField DataField="TafsiliAccountCode" HeaderText="Lang.TafsiliAccountCode" ItemStyle-HorizontalAlign="Center" SortExpression="TafsiliAccountCode" Visible="false" />
                        <asp:BoundField DataField="TafsiliAccountTitle" HeaderText="Lang.TafsiliAccountTitle" ItemStyle-HorizontalAlign="Center" SortExpression="TafsiliAccountTitle" Visible="false" />
                        <asp:BoundField DataField="Comments" HeaderText="Lang.Comments" ItemStyle-HorizontalAlign="Center" SortExpression="Comments" />
                        <asp:BoundField DataField="Owe" HeaderText="Lang.Owe" ItemStyle-HorizontalAlign="Center" SortExpression="Owe" />
                        <asp:BoundField DataField="Due" HeaderText="Lang.Due" ItemStyle-HorizontalAlign="Center" SortExpression="Due" />
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                    <PagerStyle CssClass="pagerrow" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <script>
        $(function () {
            $('#sum').attr('text', Lang.Print);
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                var title = Lang.PaperBook;
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    title += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    title += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                printTable('.ScrollPanelCartable', '../../', title);
            });

            //$('.doShow').click(function () {
            //    $('.mfrompreviouspageowe').val($('.frompreviouspageowe').val());
            //    $('.mfrompreviouspagedue').val($('.frompreviouspagedue').val());
            //});


            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            })
            $('a.no').click(function () {
                var url = $(this).attr('href');
                var otherID = $(this).attr('otherid');
                var mode = $(this).attr('mode');
                var table, title;
                if (mode == 4) {
                    table = 'Purchase';
                    title = Lang.PurchaseInvoice;
                } else if (mode == 7) {
                    table = 'StoreDraft';
                    title = ' Lang.SalesInvoice';
                } else if (mode == 6) {
                    table = 'Returns';
                    title = Lang.ReturnInvoice;
                } else if (mode == 5) {
                    table = 'Refuse';
                    title = Lang.RefuseInvoice;
                }
                showMenu({
                    parent: this, width: '100px',
                    cmds: [["سند", 'Voucher']
                        , [title, 'Table']
                        , [Lang.Cancel, 'Cancel']],
                    callback: function (cmd) {
                        if (cmd == 'Voucher')
                            document.location = url;
                        else if (cmd == 'Table')
                            document.location = "../../list.aspx?table=" + table + "&menu=accountinga&id=" + otherID;
                    }
                });
                return false;
            });
            dateSelect('.dateselect');
            $("#bar").prepend(breadcrumb({
                title: Lang.ECommerceOfficeReport,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();
        });
    </script>
</asp:Content>