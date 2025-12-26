<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_TreeRemain, accounting" %>

<%@ Register Src="../../controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>


    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4 col-lg-one-ninth-to-x-third">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 col-lg-eight-ninth-to-x-third form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-8 col-lg-9 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container padding-0-left">
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block height-30" value="" />
                </div>
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-xs-12">
            <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
        </div>
        <div class="col-xs-12">
            <JP:MiniHeader ID="mTitle" runat="server" Text="Lang.TopicReview" />
            <asp:UpdatePanel runat="server" ID="mUP">
                <ContentTemplate>
                    <div class="well callout padding-5">
                        <div class="row">
                            <div class="col-xs-12 col-sm-10 form-group-container">
                                <asp:PlaceHolder runat="server" ID="mBC"></asp:PlaceHolder>
                            </div>
                            <div class="col-xs-12 col-sm-2 form-group-container form-col-without-padding">
                                <div class="col-xs-12 col-sm-3">
                                    <asp:LinkButton ID="doForward" runat="server" CssClass="btn btn-primary" OnClick="doForward_Click" Visible="false">
                                        <span aria-hidden="true" class="glyphicon glyphicon-arrow-left"></span>
                                    </asp:LinkButton>
                                </div>
                                <div class="col-xs-12 col-sm-3">
                                    <asp:LinkButton ID="doBack" runat="server" CssClass="btn btn-primary" OnClick="doBack_Click">
                                        <span aria-hidden="true" class="glyphicon glyphicon-arrow-right"></span>
                                    </asp:LinkButton>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="grid-view-container">
                        <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                            Scrolling="Vertical" runat="server" ShowFooter="True" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound"
                            AllowSorting="True" OnSorting="mGrid_Sorting" OnSelectedIndexChanged="mGrid_SelectedIndexChanged">
                            <Columns>
                                <asp:BoundField DataField="TreePath" Visible="false" />
                                <asp:BoundField DataField="Code" HeaderText="Lang.Code" ItemStyle-HorizontalAlign="Center" SortExpression="Code">
                                    <ItemStyle HorizontalAlign="Center" />
                                </asp:BoundField>
                                <asp:TemplateField HeaderText="Lang.Topic" ItemStyle-CssClass="tr" SortExpression="Title">
                                    <ItemTemplate>
                                        <asp:Button ID="btnSelect" runat="server" Text='<%# Eval("Title") %>' CommandName="Select" CssClass="btn-link" />
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.PayMethodOwe" SortExpression="Owe" ItemStyle-CssClass="align-center">
                                    <ItemTemplate>
                                        <asp:Label ID="Owe" runat="server" Text='<%#Eval("Owe") %>' />
                                    </ItemTemplate>
                                    <FooterTemplate>
                                        <asp:Label ID="totalOwe" runat="server" Text="Lang.Sum" />
                                    </FooterTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.PayMethodDue" SortExpression="Due">
                                    <ItemTemplate>
                                        <asp:Label ID="Due" runat="server" Text='<%#Eval("Due") %>' />
                                    </ItemTemplate>
                                    <FooterTemplate>
                                        <asp:Label ID="totalDue" runat="server" Text="Lang.Sum" />
                                    </FooterTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.Remained" SortExpression="Remain">
                                    <ItemTemplate>
                                        <asp:Label ID="Remain" runat="server" Text='<%#Eval("Remain") %>' />
                                    </ItemTemplate>
                                    <FooterTemplate>
                                        <asp:Label ID="totalRemain" runat="server" Text="Lang.Sum" />
                                    </FooterTemplate>
                                </asp:TemplateField>
                                <asp:BoundField DataField="Owe" HeaderText="Lang.Diagnosis" ItemStyle-CssClass="tl align-center" SortExpression="Remain">
                                    <ItemStyle CssClass="tl align-center" />
                                </asp:BoundField>
                                <asp:BoundField DataField="IsParent" Visible="false" />
                            </Columns>
                            <HeaderStyle CssClass="gridViewFixHead" />
                            <RowStyle CssClass="GridRow" />
                            <SelectedRowStyle CssClass="GridRowSelected" />
                        </asp:GridView>
                    </div>
                </ContentTemplate>
            </asp:UpdatePanel>
        </div>
    </div>

    <script>
        $(function () {
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                var title = Lang.TopicReview;
 <%--                if ($('#<%=mTotals.ClientID %>').val() != '') {
                    title += '/' + Lang.Topic + ': ' + $('#<%=mTotals.ClientID %> option:selected').text();
                }
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    title += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    title += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
               if ($("#<%=mFromVoucherNo.ClientID %>").val() != '') {
                    title += '/' + Lang.FromDocNo + ': ' + $("#<%=mFromVoucherNo.ClientID %>").val();
                }
                if ($("#<%=mToVoucherNo.ClientID %>").val() != '') {
                    title += '/' + Lang.ToDocNo + ': ' + $("#<%=mToVoucherNo.ClientID %>").val();
                }

                if ($('#<%=mWards.ClientID %>').val() != -1) {
                    title += '/' + Lang.Project + ': ' + $('#<%=mWards.ClientID %> option:selected').text();
                }--%>
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    title += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    title += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                printTable('.ScrollPanelCartable', '../../', title);
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            });
            dateSelect('.dateselect');
            $("#bar").prepend(breadcrumb({
                title: Lang.TopicAccountReport,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();
        });
    </script>
</asp:Content>

