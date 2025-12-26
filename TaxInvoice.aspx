<%@ page title="" language="C#" async="true" masterpagefile="~/Master.master" autoeventwireup="true" inherits="TaxInvoice, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
    <style>
        /* Scope fixes to taxinvoice page only */
        .taxinvoice-page .taxinvoice-section,
        .taxinvoice-page .taxinvoice-section .row,
        .taxinvoice-page .taxinvoice-section .form-group-container {
            position: relative !important;
            overflow: visible !important;
        }

        .taxinvoice-page .chosen-container {
            z-index: 11000 !important;
        }

        .taxinvoice-page .chosen-drop {
            z-index: 11001 !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="taxinvoice-page">
        <div id="bar">
        </div>
        <div class="taxinvoice-section taxinvoice-hero">
            <div class="section-title">
                <span class="dot"></span>
                <span>صورتحساب مالیاتی</span>
            </div>
            <div class="row taxinvoice-top-actions">
                <div class="col-sm-8 visible-md visible-lg empty-div">&nbsp;</div>
                <div class="col-xs-12 col-sm-4 form-group-container form-col-without-padding">
                    <div class="col-xs-12 col-sm-6">
                        <div class="form-group">
                            <asp:Button ID="doSendCommodity" runat="server" Text="Lang.RegisterServiceInSystem" CssClass="btn btn-xs btn-info btn-block" OnClick="doSendCommodity_Click" />
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6">
                        <div class="form-group">
                            <a id="doSetting" class="btn btn-xs btn-danger btn-block height-30" data-toggle="modal" data-target="#SettingModal">
                                <asp:Label runat="server">Lang.TaxPayerSettings</asp:Label>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="taxinvoice-section">
            <div class="section-title">
                <span class="dot"></span>
                <span>فیلترها</span>
            </div>
            <div class="row">
                <asp:ScriptManager ID="ScriptManager1" runat="server"></asp:ScriptManager>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label7" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Status</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList runat="server" ID="ddlStatus" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.NotSend" Value="0"></asp:ListItem>
                            <asp:ListItem Text="Lang.SmsStatusSent" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Sending" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.SmsStatusFailed" Value="3"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromNum</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromNum" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label4" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToNum</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToNum" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Buyer</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="mBuyer" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label6" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.User</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="mUser" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label9" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.PayMethod</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="mPayMethod" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.All" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodCash" Value="0"></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodCheck1" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodOwe" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodComplex" Value="3"></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodBank" Value="4"></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodCheck2" Value="5"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label10" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Subject</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="mSubject" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.All" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.RecordStatusNew" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Reformative" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.Cancellation" Value="3"></asp:ListItem>
                            <asp:ListItem Text="Lang.ReturnInvoice" Value="4"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container showDrug">
                <div class="form-group">
                    <asp:Label ID="Label8" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.InsuranceType</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="mInsuranceType" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-4 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label11" runat="server" AssociatedControlID="mFactorDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FactorDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <div class="input-group taxinvoice-date-group">
                            <asp:TextBox ID="mFactorDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                            <span class="input-group-btn">
                                <a class="btn btn-primary btn-xs" id="doChangeDate">
                                    <asp:Label runat="server" Text="Lang.ApplyOnSelected"></asp:Label>
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                &nbsp
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-6 doShow">
                    <div class="form-group">
                        <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                    </div>
                </div>
                <div class="col-xs-12 col-sm-6 doSend">
                    <div class="form-group">
                        <a class="btn btn-xs btn-success btn-block height-30" id="doSend">
                            <asp:Label runat="server" Text="Lang.Send" CssClass="margin-10-top"></asp:Label>
                        </a>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 doDelete">
                    <div class="form-group">
                        <a class="btn btn-xs btn-danger btn-block height-30" id="doDel">
                            <asp:Label runat="server" Text="Lang.Delete" CssClass="margin-10-top"></asp:Label>
                        </a>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-6 doInquiry">
                    <div class="form-group">
                        <a class="btn btn-xs btn-info btn-block height-30" id="Inquiry">
                            <asp:Label runat="server" Text="Lang.Inquiry" CssClass="margin-10-top"></asp:Label>
                        </a>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 doExcel">
                    <div class="form-group">
                        <a class="btn btn-xs btn-warning btn-block height-30" id="doExce">
                            <asp:Label runat="server" Text="Lang.Excel" CssClass="margin-10-top"></asp:Label>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
        <div class="taxinvoice-section taxinvoice-options">
            <div class="section-title">
                <span class="dot"></span>
                <span>گزینه‌های فاکتور</span>
            </div>
            <div class="col-xs-12 invoiceOption">
                <div class="col-xs-12 col-sm-4 col-md-2 form-group-container">
                    <div class="form-group">
                        <asp:DropDownList ID="InvoiceType" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.InvoiceType" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.FirstType" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.SecondType" Value="2"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 col-md-2 form-group-container">
                    <div class="form-group">
                        <asp:DropDownList ID="Subject" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.Subject" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.RecordStatusNew" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Reformative" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.Cancellation" Value="3"></asp:ListItem>
                            <asp:ListItem Text="Lang.ReturnInvoice" Value="4"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 col-md-2 form-group-container">
                    <div class="form-group">
                        <asp:DropDownList ID="Template" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.InvoiceTemplate" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.Sale" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.SaleCurrency" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.Jewelry" Value="3"></asp:ListItem>
                            <asp:ListItem Text="Lang.Contracting" Value="4"></asp:ListItem>
                            <asp:ListItem Text="Lang.UtilityBills" Value="5"></asp:ListItem>
                            <asp:ListItem Text="Lang.Airfare" Value="6"></asp:ListItem>
                            <asp:ListItem Text="Lang.Export" Value="7"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 col-md-2 form-group-container">
                    <div class="form-group">
                        <asp:DropDownList ID="SettlementMethod" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.SettlementMethod" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodCash" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Debt" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.CashDebt" Value="3"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 col-md-2 form-group-container">
                    <div class="form-group">
                        <asp:DropDownList ID="PayMethod" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Text="Lang.PayMethod" Value=""></asp:ListItem>
                            <asp:ListItem Text="Lang.Check" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Tahator" Value="2"></asp:ListItem>
                            <asp:ListItem Text="Lang.PayMethodCash" Value="3"></asp:ListItem>
                            <asp:ListItem Text="Lang.POS" Value="4"></asp:ListItem>
                            <asp:ListItem Text="Lang.BasketPayMethodOnline" Value="5"></asp:ListItem>
                            <asp:ListItem Text="Lang.CardToCard" Value="6"></asp:ListItem>
                            <asp:ListItem Text="Lang.MoveToAccount" Value="7"></asp:ListItem>
                            <asp:ListItem Text="Lang.Other" Value="8"></asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 col-md-2 form-group-container">
                    <div class="form-group">
                        <asp:Button runat="server" ID="doChangeInvoiceOption" CssClass="btn btn-primary btn-sm width-100-percent" Text="Lang.Apply"></asp:Button>
                    </div>
                </div>
            </div>
        </div>

        <div class="taxinvoice-section taxinvoice-bulk">
            <div class="section-title">
                <span class="dot"></span>
                <span>عملیات گروهی</span>
            </div>
            <div class="col-xs-12">
                <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-info block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
            </div>
            <div class="row">
                <div class="margin-10">
                    <a class="btn btn-xs btn-primary" id="SelectAll">
                        <i class="fa fa-check"></i>
                        <asp:Label runat="server" Text="Lang.SelectAll"></asp:Label>
                    </a>
                    <a class="btn btn-xs btn-primary" id="SelectNone">
                        <i class="fa fa-remove"></i>
                        <asp:Label runat="server" Text="Lang.SelectNone"></asp:Label>
                    </a>
                </div>
            </div>
        </div>

        <div class="taxinvoice-section taxinvoice-grid">
            <div class="section-title">
                <span class="dot"></span>
                <span>فاکتورها</span>
            </div>
            <asp:Panel ID="invoicePanel" runat="server" Visible="False">
                <JP:MiniHeader runat="server" Text="Lang.TaxInvoice" ID="mGridTitle" />
                <div class="row">
                    <div class="col-xs-12">
                        <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                            Scrolling="Vertical" runat="server" BorderStyle="None" GridLines="Both" EmptyDataText=""
                            AllowSorting="true" ShowFooter="true" OnRowDataBound="mGrid_DataBound">
                            <Columns>
                                <asp:TemplateField HeaderText="Lang.Row">
                                    <ItemTemplate>
                                        <%# Container.DataItemIndex + 1 %>
                                    </ItemTemplate>
                                    <ItemStyle CssClass="row-cell"></ItemStyle>
                                    <HeaderStyle CssClass="row-cell"></HeaderStyle>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="" ItemStyle-Width="50px">
                                    <ItemTemplate>
                                        <asp:CheckBox ID="chkID" runat="server" />
                                    </ItemTemplate>
                                    <ItemStyle CssClass="align-center"></ItemStyle>
                                </asp:TemplateField>
                                <asp:BoundField DataField="NoSerial" HeaderText="Lang.No" ItemStyle-HorizontalAlign="Center" SortExpression="NOSerial" />
                                <asp:TemplateField HeaderText="Lang.FactorDate" SortExpression="FactorDate">
                                    <ItemTemplate>
                                        <asp:Label ID="lblGridDate" runat="server"></asp:Label>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.InvoiceDate" SortExpression="InvoiceDate">
                                    <ItemTemplate>
                                        <asp:TextBox ID="txtInvoiceDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:BoundField DataField="BuyerName" HeaderText="Lang.Buyer" ItemStyle-CssClass="tl align-center" SortExpression="BuyerName" />
                                <asp:TemplateField HeaderText="Lang.FinalPrice" SortExpression="TotalPrice">
                                    <ItemTemplate>
                                        <asp:Label ID="FinalPrice" runat="server" Text='<%#Eval("TotalPrice") %>' />
                                    </ItemTemplate>
                                    <FooterTemplate>
                                        <asp:Label ID="TotalFinalPrice" runat="server" />
                                    </FooterTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.TaxID" Visible="false">
                                    <ItemTemplate>
                                        <asp:Label ID="TaxID" runat="server" Text='<%#Eval("TaxID") %>' />
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.InvoiceType">
                                    <ItemTemplate>
                                        <asp:DropDownList ID="InvoiceType" runat="server" CssClass="chosen-select chosen-rtl invoiceType">
                                            <asp:ListItem Text="Lang.FirstType" Value="1"></asp:ListItem>
                                            <asp:ListItem Text="Lang.SecondType" Value="2"></asp:ListItem>
                                        </asp:DropDownList>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.Subject">
                                    <ItemTemplate>
                                        <asp:DropDownList ID="Subject" runat="server" CssClass="chosen-select chosen-rtl subject">
                                            <asp:ListItem Text="Lang.RecordStatusNew" Value="1"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Reformative" Value="2"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Cancellation" Value="3"></asp:ListItem>
                                            <asp:ListItem Text="Lang.ReturnInvoice" Value="4"></asp:ListItem>
                                        </asp:DropDownList>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.InvoiceTemplate">
                                    <ItemTemplate>
                                        <asp:DropDownList ID="Template" runat="server" CssClass="chosen-select chosen-rtl template">
                                            <asp:ListItem Text="Lang.Sale" Value="1"></asp:ListItem>
                                            <asp:ListItem Text="Lang.SaleCurrency" Value="2"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Jewelry" Value="3"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Contracting" Value="4"></asp:ListItem>
                                            <asp:ListItem Text="Lang.UtilityBills" Value="5"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Airfare" Value="6"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Export" Value="7"></asp:ListItem>
                                        </asp:DropDownList>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.SettlementMethod">
                                    <ItemTemplate>
                                        <asp:DropDownList ID="SettlementMethod" runat="server" CssClass="chosen-select chosen-rtl settlementMethod">
                                            <asp:ListItem Text="Lang.PayMethodCash" Value="1"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Debt" Value="2"></asp:ListItem>
                                            <asp:ListItem Text="Lang.CashDebt" Value="3"></asp:ListItem>
                                        </asp:DropDownList>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.PayMethodName">
                                    <ItemTemplate>
                                        <asp:DropDownList ID="PayMethod" runat="server" CssClass="chosen-select chosen-rtl payMethod">
                                            <asp:ListItem Text="Lang.Check" Value="1"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Tahator" Value="2"></asp:ListItem>
                                            <asp:ListItem Text="Lang.PayMethodCash" Value="3" Selected="True"></asp:ListItem>
                                            <asp:ListItem Text="Lang.POS" Value="4"></asp:ListItem>
                                            <asp:ListItem Text="Lang.BasketPayMethodOnline" Value="5"></asp:ListItem>
                                            <asp:ListItem Text="Lang.CardToCard" Value="6"></asp:ListItem>
                                            <asp:ListItem Text="Lang.MoveToAccount" Value="7"></asp:ListItem>
                                            <asp:ListItem Text="Lang.Other" Value="8"></asp:ListItem>
                                        </asp:DropDownList>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:TemplateField HeaderText="Lang.ReferenceTaxID">
                                    <ItemTemplate>
                                        <asp:TextBox ID="ReferenceTaxID" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                                    </ItemTemplate>
                                </asp:TemplateField>
                                <asp:BoundField DataField="ReferenceNumber" HeaderText="Lang.TrackingCode" ItemStyle-HorizontalAlign="Center" SortExpression="ReferenceNumber" Visible="false" />
                                <asp:TemplateField HeaderText="Lang.Errors">
                                    <ItemTemplate>
                                        <asp:TextBox ID="ErrorMessage" runat="server" CssClass="form-control input-sm" TextMode="MultiLine" ReadOnly="true"></asp:TextBox>
                                    </ItemTemplate>
                                </asp:TemplateField>
                            </Columns>
                            <HeaderStyle CssClass="GridHeader" />
                            <RowStyle CssClass="GridRow" />
                            <SelectedRowStyle CssClass="GridRowSelected" />
                        </asp:GridView>
                    </div>
                    <asp:HiddenField runat="server" ID="InvoiceIds"></asp:HiddenField>
                    <asp:Button runat="server" ID="doSendInvoice" OnClick="doSendInvoice_Click" CssClass="hidden" />
                    <asp:Button runat="server" ID="doInquiry" OnClick="doInquiry_Click" CssClass="hidden" />
                    <asp:Button runat="server" ID="doDelete" OnClick="doDelete_Click" CssClass="hidden" />
                    <asp:Button runat="server" ID="doExcel" OnClick="doExcel_Click" CssClass="hidden" />
                </div>
            </asp:Panel>
        </div>
    </div>
    <div id="SettingModal" class="modal" data-backdrop="false" data-keyboard="true" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title d-inline-block">
                        <asp:Label runat="server">Lang.TaxPayerSettings</asp:Label></h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body min-height-400">
                    <div class="row">
                        <asp:Label ID="mError" runat="server" Visible="false" CssClass="text-danger">Lang.SetCompanyIDInSettings</asp:Label>
                        <asp:HiddenField runat="server" ID="mPersonID" />
                    </div>
                    <div class="col-xs-12 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="SendInvoiceType" class="left-aligned-label control-label col-xs-12 col-sm-3" Text="Lang.SendInvoiceType" />
                            <div class="col-xs-12 col-sm-9 form-col-without-padding">
                                <asp:RadioButton ID="TaxPayer" runat="server" GroupName="SendInvoiceType" Text="Lang.TaxPayer" />
                                <asp:RadioButton ID="TrustedCompany" runat="server" GroupName="SendInvoiceType" Text="Lang.TrustedCompany" />
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 form-group-container padding-0 tax-payer">
                        <div class="form-group">
                            <asp:Label runat="server" for="mTaxMemoryID" class="left-aligned-label control-label col-xs-12 col-sm-3" Text="Lang.TaxMemoryID" />
                            <div class="col-xs-12 col-sm-9 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mTaxMemoryID" CssClass="form-control"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 form-group-container padding-0 trusted-company">
                        <div class="form-group">
                            <asp:Label runat="server" for="mTaxUsername" class="left-aligned-label control-label col-xs-12 col-sm-3" Text="Lang.TaxUsername" />
                            <div class="col-xs-12 col-sm-9 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mTaxUsername" CssClass="form-control"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 form-group-container padding-0 trusted-company">
                        <div class="form-group">
                            <asp:Label runat="server" for="mTaxPassword" class="left-aligned-label control-label col-xs-12 col-sm-3" Text="Lang.TaxPassword" />
                            <div class="col-xs-12 col-sm-9 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mTaxPassword" CssClass="form-control"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 form-group-container padding-0 tax-payer">
                        <div class="form-group">
                            <asp:Label runat="server" for="mPrivateKey" class="left-aligned-label control-label col-xs-12 col-sm-3" Text="Lang.PrivateKey" />
                            <div class="col-xs-12 col-sm-9 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mPrivateKey" CssClass="form-control ltr" TextMode="MultiLine" Rows="12"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="sInvoiceType" class="left-aligned-label control-label col-xs-12 col-sm-5" Text="Lang.InvoiceType" />
                            <div class="col-xs-12 col-sm-7 form-col-without-padding">
                                <asp:DropDownList ID="sInvoiceType" runat="server" CssClass="chosen-select chosen-rtl">
                                    <asp:ListItem Text="Lang.Default" Value=""></asp:ListItem>
                                    <asp:ListItem Text="Lang.FirstType" Value="1"></asp:ListItem>
                                    <asp:ListItem Text="Lang.SecondType" Value="2"></asp:ListItem>
                                </asp:DropDownList>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="sSubject" class="left-aligned-label control-label col-xs-12 col-sm-5" Text="Lang.Subject" />
                            <div class="col-xs-12 col-sm-7 form-col-without-padding">
                                <asp:DropDownList ID="sSubject" runat="server" CssClass="chosen-select chosen-rtl">
                                    <asp:ListItem Text="Lang.Default" Value=""></asp:ListItem>
                                    <asp:ListItem Text="Lang.RecordStatusNew" Value="1"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Reformative" Value="2"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Cancellation" Value="3"></asp:ListItem>
                                    <asp:ListItem Text="Lang.ReturnInvoice" Value="4"></asp:ListItem>
                                </asp:DropDownList>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="sTemplate" class="left-aligned-label control-label col-xs-12 col-sm-5" Text="Lang.InvoiceTemplate" />
                            <div class="col-xs-12 col-sm-7 form-col-without-padding">
                                <asp:DropDownList ID="sTemplate" runat="server" CssClass="chosen-select chosen-rtl">
                                    <asp:ListItem Text="Lang.Default" Value=""></asp:ListItem>
                                    <asp:ListItem Text="Lang.Sale" Value="1"></asp:ListItem>
                                    <asp:ListItem Text="Lang.SaleCurrency" Value="2"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Jewelry" Value="3"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Contracting" Value="4"></asp:ListItem>
                                    <asp:ListItem Text="Lang.UtilityBills" Value="5"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Airfare" Value="6"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Export" Value="7"></asp:ListItem>
                                </asp:DropDownList>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="sSettlementMethod" class="left-aligned-label control-label col-xs-12 col-sm-5" Text="Lang.SettlementMethod" />
                            <div class="col-xs-12 col-sm-7 form-col-without-padding">
                                <asp:DropDownList ID="sSettlementMethod" runat="server" CssClass="chosen-select chosen-rtl">
                                    <asp:ListItem Text="Lang.Default" Value=""></asp:ListItem>
                                    <asp:ListItem Text="Lang.PayMethodCash" Value="1"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Debt" Value="2"></asp:ListItem>
                                    <asp:ListItem Text="Lang.CashDebt" Value="3"></asp:ListItem>
                                </asp:DropDownList>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="sPayMethod" class="left-aligned-label control-label col-xs-12 col-sm-5" Text="Lang.PayMethod" />
                            <div class="col-xs-12 col-sm-7 form-col-without-padding">
                                <asp:DropDownList ID="sPayMethod" runat="server" CssClass="chosen-select chosen-rtl">
                                    <asp:ListItem Text="Lang.Default" Value=""></asp:ListItem>
                                    <asp:ListItem Text="Lang.Check" Value="1"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Tahator" Value="2"></asp:ListItem>
                                    <asp:ListItem Text="Lang.PayMethodCash" Value="3"></asp:ListItem>
                                    <asp:ListItem Text="Lang.POS" Value="4"></asp:ListItem>
                                    <asp:ListItem Text="Lang.BasketPayMethodOnline" Value="5"></asp:ListItem>
                                    <asp:ListItem Text="Lang.CardToCard" Value="6"></asp:ListItem>
                                    <asp:ListItem Text="Lang.MoveToAccount" Value="7"></asp:ListItem>
                                    <asp:ListItem Text="Lang.Other" Value="8"></asp:ListItem>
                                </asp:DropDownList>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12">
                        <div class="factortasks d-span-inline">
                            <input type="hidden" id="TaskID" name="TaskID" value="@TaskID" />
                            <label id="TaskError" class="error-title" runat="server"></label>
                            <span class="choosTaskLabel"></span>
                            <asp:HiddenField ID="TID" runat="server" />
                            <asp:HiddenField ID="HasTask" runat="server" />
                        </div>
                    </div>
                </div>
                <div class="modal-footer d-flow-root">
                    <asp:Button runat="server" ID="doSaveSettings" type="button" class="btn btn-primary" Text="Lang.Save" OnClientClick="setTaskID()" OnClick="doSaveSettings_Click" />
                    <asp:Button runat="server" type="button" class="btn btn-secondary" data-dismiss="modal" Text="Lang.Close" />
                </div>
            </div>
        </div>
    </div>
    <script type="text/javascript">
        function setTaskID() {
            $("#<%=TID.ClientID%>").val($("#TaskID").val());
        }
        $(function () {
            $("#SelectAll").click(function () {
                $(".data-select input").attr("checked", "checked");
            });

            $("#SelectNone").click(function () {
                $(".data-select input").attr("checked", false);
            });
            dateSelect('.dateselect');
            if (_options.viewController != interfaceEnum.DrugStore && _options.viewController != interfaceEnum.DrugStoreKu)//isdrugstore
                $('.showDrug').hide();
            $("#doSend").click(function () {
                doConfirm(function () {
                    var checkedInvoices = $(".data-select input:checked"),
                        ids = [];
                    if (checkedInvoices.length === 0) {
                        alert(Lang.PleaseSelectInvoiceForSend);
                        return;
                    }

                    $.each(checkedInvoices, function () {
                        ids.push($(this).attr("data-id"));
                    });
                    $("#<%=InvoiceIds.ClientID%>").val(ids);
                    $("#<%=doSendInvoice.ClientID%>").click();
                }, Lang.AreYouSureSendTaxInvoice);
            });
            $("#Inquiry").click(function () {
                var checkedInvoices = $(".data-select input:checked"),
                    ids = [];
                if (checkedInvoices.length === 0) {
                    alert(Lang.PleaseSelectInvoiceForSend);
                    return;
                }

                $.each(checkedInvoices, function () {
                    ids.push($(this).attr("data-id"));
                });
                $("#<%=InvoiceIds.ClientID%>").val(ids);
                $("#<%=doInquiry.ClientID%>").click();
            });
            $("#doDel").click(function () {
                doConfirm(function () {
                    var checkedInvoices = $(".data-select input:checked"),
                        ids = [];
                    if (checkedInvoices.length === 0) {
                        alert(Lang.PleaseSelectInvoiceForDelete);
                        return;
                    }

                    $.each(checkedInvoices, function () {
                        ids.push($(this).attr("data-id"));
                    });
                    $("#<%=InvoiceIds.ClientID%>").val(ids);
                    $("#<%=doDelete.ClientID%>").click();
                }, Lang.AreYouSureDeleteTaxInvoice);
            });
            $("#doExce").click(function () {
                $("#<%=doExcel.ClientID%>").click();
            });
            if ($("#<%=TaxPayer.ClientID%>").attr("checked") == "checked") {
                $('.trusted-company').hide();
                $('.tax-payer').show();
            }
            if ($("#<%=TrustedCompany.ClientID%>").attr("checked") == "checked") {
                $('.tax-payer').hide();
                $('.trusted-company').show();
            }
            $("#<%=TaxPayer.ClientID%>").change(function () {
                if ($(this).attr("checked") == "checked") {
                    $('.trusted-company').hide();
                    $('.tax-payer').show();

                }
            });
            $("#<%=TrustedCompany.ClientID%>").change(function () {
                if ($(this).attr("checked") == "checked") {
                    $('.tax-payer').hide();
                    $('.trusted-company').show();

                }
            });
            if ($("#<%=ddlStatus.ClientID%>").val() == "2") {
                $('.doSend').hide();
                $('.doInquiry').show();
            }
            else {
                $('.doSend').show();
                $('.doInquiry').hide();
            }
            if ($("#<%=ddlStatus.ClientID%>").val() == "1") {
                $('.doSend').removeClass("col-sm-6").addClass("col-sm-4");
                $('.doShow').removeClass("col-sm-6").addClass("col-sm-4");
                $('.doDelete').hide();
                $('.doExcel').show();
            }
            else {
                $('.doSend').removeClass("col-sm-4").addClass("col-sm-6");
                $('.doShow').removeClass("col-sm-4").addClass("col-sm-6");
                $('.doDelete').hide();
                $('.doExcel').hide();
            }
            $("#<%=ddlStatus.ClientID%>").change(function () {
                if ($(this).val() == "0") {
                    $('.invoiceOption').show();
                }
                else {
                    $('.invoiceOption').hide();
                }
                if ($(this).val() == "2") {
                    $('.doSend').hide();
                    $('.doInquiry').show();
                }
                else {
                    $('.doSend').show();
                    $('.doInquiry').hide();
                }
                if ($(this).val() == "1") {
                    $('.doSend').removeClass("col-sm-6").addClass("col-sm-4");
                    $('.doShow').removeClass("col-sm-6").addClass("col-sm-4");
                    $('.doDelete').hide();
                    $('.doExcel').show();
                }
                else {
                    $('.doSend').removeClass("col-sm-4").addClass("col-sm-6");
                    $('.doShow').removeClass("col-sm-4").addClass("col-sm-6");
                    $('.doDelete').hide();
                    $('.doExcel').hide();
                }
            });
            $("#<%=doChangeInvoiceOption.ClientID%>").click(function () {
                var invoicetype = $("#<%=InvoiceType.ClientID%>").val();
                var subject = $("#<%=Subject.ClientID%>").val();
                var template = $("#<%=Template.ClientID%>").val();
                var settlementmethod = $("#<%=SettlementMethod.ClientID%>").val();
                var paymethod = $("#<%=PayMethod.ClientID%>").val();
                if (invoicetype == '' && subject == '' && template == '' && settlementmethod == '' && paymethod == '') {
                    alert(Lang.NotSelectInvoiceOptionForChange);
                    return;
                }
                var checkedInvoices = $(".data-select input:checked");
                if (checkedInvoices.length === 0) {
                    alert(Lang.PleaseSelectInvoiceForChange);
                    return;
                }

                $.each(checkedInvoices, function () {
                    if (invoicetype != '') {
                        $(this).parent().parent().parent().find('.invoiceType').val(invoicetype);
                    }
                    if (subject != '') {
                        $(this).parent().parent().parent().find('.subject').val(subject);
                    }
                    if (template != '') {
                        $(this).parent().parent().parent().find('.template').val(template);
                    }
                    if (settlementmethod != '') {
                        $(this).parent().parent().parent().find('.settlementMethod').val(settlementmethod);
                    }
                    if (paymethod != '') {
                        $(this).parent().parent().parent().find('.payMethod').val(paymethod);
                    }
                });
            });
            $("#doChangeDate").click(function () {
                var factordate = $("#<%=mFactorDate.ClientID%>").val();
                if (factordate.trim() == "") {
                    alert(Lang.FactorDateIsEmpty);
                    return;
                }
                var checkedInvoices = $(".data-select input:checked");
                if (checkedInvoices.length === 0) {
                    alert(Lang.PleaseSelectInvoiceForChange);
                    return;
                }

                $.each(checkedInvoices, function () {
                    $(this).parent().parent().parent().find('.dateselect').val(factordate);
                });
                Growl.Notice(Lang.SuccessChangeFactorDateSelected, 3000);
            });

            var factortaskIds = $("#<%=TID.ClientID%>").val();
            if (factortaskIds != '') {
                $('#tasks').val(factortaskIds);
            }
            $(".choosTaskLabel").text(Lang.SelectWorkflow);
            getAllFactorTask("<%= ResolveClientUrl("~/") %>");
            var selectedTask;
            if ($("#<%=TID.ClientID%>").val())
                selectedTask = $("#<%=TID.ClientID%>").val().split(',').map(Number);
            else
                selectedTask = new Array();
            $('#tasks').val(selectedTask).trigger('change');



            $("#bar").prepend(breadcrumb({
                title: Lang.TaxInvoice,
                parent: {
                    title: Lang.SellAndBuy,
                    url: 'menu/sales.aspx'
                }
            }));
            setClassSales();
        });
    </script>
</asp:Content>

