<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="smsmanagement, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-sm-10 visible-md visible-lg empty-div">&nbsp;</div>
            <div class="col-xs-12 col-sm-2 form-group-container form-col-without-padding">
                <div class="col-xs-12">
                    <div class="form-group">
                        <a id="doSetting" class="btn btn-xs btn-danger btn-block height-30" data-toggle="modal" data-target="#SettingModal">
                            <asp:Label runat="server">Lang.SMSSettings</asp:Label>
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-10-top">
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
                            <asp:ListItem Text="Lang.All" Value="-1"></asp:ListItem>
                            <asp:ListItem Text="Lang.Temp" Value="0"></asp:ListItem>
                            <asp:ListItem Text="Lang.SmsStatusNew" Value="1"></asp:ListItem>
                            <asp:ListItem Text="Lang.SmsStatusSent" Value="2"></asp:ListItem>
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
        </div>
        <div class="row margin-5-top">
            <div class="col-md-6">
                <div class="col-xs-12 min-height-40">
                </div>
                <div class="col-xs-12 col-sm-4 doShow">
                    <div class="form-group">
                        <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.CreditPrice</asp:Label>
                        <div class="col-xs-12 col-sm-8 form-col-without-padding">
                            <asp:Label ID="mCredit" runat="server" CssClass="bold"></asp:Label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-4 doShow">
                    <div class="form-group">
                        <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4 doSend">
                    <div class="form-group">
                        <a class="btn btn-xs btn-success btn-block height-30" id="doSend">
                            <asp:Label runat="server" Text="Lang.Send" CssClass="margin-10-top"></asp:Label>
                        </a>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-4">
                    <div class="form-group">
                        <a id="doNew" class="btn btn-xs btn-info btn-block height-30" data-toggle="modal" data-target="#SMSModal">
                            <asp:Label runat="server">Lang.GBNew2</asp:Label>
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
                <div class="col-xs-12 col-sm-4">
                    <div class="form-group">
                        <a class="btn btn-xs btn-info btn-block height-30" href="https://sms.karsms.ir" target="_blank">
                            <asp:Label runat="server" Text="Lang.BuyRecharge" CssClass="margin-10-top"></asp:Label>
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
    <asp:Panel ID="listSMSPanel" runat="server" Visible="False">
        <JP:MiniHeader runat="server" Text="Lang.SmsQueue" ID="mGridTitle" />
        <div class="row">
            <div class="col-xs-12">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" BorderStyle="None" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnRowDataBound="mGrid_DataBound">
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
                        <asp:BoundField DataField="SerialNo" HeaderText="Lang.No" ItemStyle-HorizontalAlign="Center" SortExpression="SerialNo" />
                        <asp:TemplateField HeaderText="Lang.CreationDate" SortExpression="AddDate">
                            <ItemTemplate>
                                <asp:Label ID="lblGridDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.SentDate" SortExpression="SentDate">
                            <ItemTemplate>
                                <asp:Label ID="lblSentDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="PersonnelID" HeaderText="Lang.Person" ItemStyle-CssClass="tl align-center" SortExpression="PersonnelID" />
                        <asp:TemplateField HeaderText="Lang.CellNumber" SortExpression="CellNumber">
                            <ItemTemplate>
                                <asp:Label ID="lblCellNumber" runat="server" />
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Message">
                            <ItemTemplate>
                                <asp:Label ID="lblMessage" runat="server" />
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Status">
                            <ItemTemplate>
                                <asp:DropDownList ID="ddlStatus" runat="server" CssClass="chosen-select chosen-rtl status" Enabled="false">
                                    <asp:ListItem Text="Lang.Temp" Value="0"></asp:ListItem>
                                    <asp:ListItem Text="Lang.SmsStatusNew" Value="1"></asp:ListItem>
                                    <asp:ListItem Text="Lang.SmsStatusSent" Value="2"></asp:ListItem>
                                    <asp:ListItem Text="Lang.SmsStatusFailed" Value="3"></asp:ListItem>
                                </asp:DropDownList>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Edit">
                            <ItemTemplate>
                                <asp:HyperLink ID="hlEdit" runat="server" Text="Lang.Edit" CssClass="doEdit btn btn-primary"></asp:HyperLink>
                            </ItemTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="GridHeader" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
            <asp:HiddenField runat="server" ID="SMSIds"></asp:HiddenField>
            <asp:Button runat="server" ID="doSendSMS" OnClick="doSendSMS_Click" CssClass="hidden" />
            <asp:Button runat="server" ID="doDelete" OnClick="doDelete_Click" CssClass="hidden" />
            <asp:Button runat="server" ID="doExcel" OnClick="doExcel_Click" CssClass="hidden" />
        </div>
    </asp:Panel>
    <div id="SettingModal" class="modal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title d-inline-block">
                        <asp:Label runat="server">Lang.SMSSettings</asp:Label></h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body min-height-300">
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="mSMSUsername" class="left-aligned-label control-label col-xs-12 col-sm-4" Text="Lang.SMSUsername" />
                            <div class="col-xs-12 col-sm-8 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mSMSUsername" CssClass="form-control"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0 tax-payer">
                        <div class="form-group">
                            <asp:Label runat="server" for="mSMSPassword" class="left-aligned-label control-label col-xs-12 col-sm-4" Text="Lang.SMSPassword" />
                            <div class="col-xs-12 col-sm-8 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mSMSPassword" CssClass="form-control"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0 trusted-company">
                        <div class="form-group">
                            <asp:Label runat="server" for="mSMSLineNumber" class="left-aligned-label control-label col-xs-12 col-sm-4" Text="Lang.SMSLineNumber" />
                            <div class="col-xs-12 col-sm-8 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mSMSLineNumber" CssClass="form-control"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="mAutoSMS" class="left-aligned-label control-label col-xs-12 col-sm-8" Text="Lang.AutoSms" />
                            <div class="col-xs-12 col-sm-4 form-col-without-padding">
                                <asp:CheckBox runat="server" ID="mAutoSMS"></asp:CheckBox>
                            </div>
                        </div>
                    </div>
                    <div class="col-xs-12 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="mSMSDefaultMessage" class="left-aligned-label control-label col-xs-12 col-sm-3" Text="Lang.SMSDefaultMessage" />
                            <div class="col-xs-12 col-sm-9 form-col-without-padding">
                                <asp:TextBox runat="server" ID="mSMSDefaultMessage" CssClass="form-control" TextMode="MultiLine" Rows="9"></asp:TextBox>
                                <label id="smsdefaultpattern"></label>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer d-flow-root">
                    <asp:Button runat="server" ID="doSaveSettings" type="button" class="btn btn-primary" Text="Lang.Save" OnClick="doSaveSettings_Click" />
                    <asp:Button runat="server" type="button" class="btn btn-secondary" data-dismiss="modal" Text="Lang.Close" />
                </div>
            </div>
        </div>
    </div>
    <div id="SMSModal" class="modal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title d-inline-block">
                        <asp:Label runat="server">Lang.SMS</asp:Label></h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body min-height-300">
                    <asp:HiddenField runat="server" ID="SMSID"/>
                    <asp:Panel runat="server" ID="PersonnelGroupPanel" CssClass="col-xs-12 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="PersonGroup" class="left-aligned-label control-label col-xs-12 col-sm-2" Text="Lang.PersonnelGroup" />
                            <div class="col-xs-12 col-sm-10 form-col-without-padding">
                                <asp:DropDownList runat="server" ID="PersonGroup" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                            </div>
                        </div>
                    </asp:Panel>
                    <div id="PersonPanel" class="row">
                        <div class="col-xs-12">
                            <div class="col-xs-12 form-group-container padding-0">
                            <div class="form-group">
                                <asp:Label runat="server" for="PersonnelID" class="left-aligned-label control-label col-xs-12 col-sm-2" Text="Lang.Person" />
                                <div class="col-xs-12 col-sm-10 form-col-without-padding">
                                    <asp:DropDownList runat="server" ID="PersonnelID" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                                </div>
                            </div>
                        </div>
                        <div class="col-xs-12 col-sm-6 form-group-container padding-0 hidden">
                            <div class="form-group">
                                <asp:Label runat="server" for="CellNo" class="left-aligned-label control-label col-xs-12 col-sm-4" Text="Lang.CellNumber" />
                                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                                    <asp:TextBox runat="server" ID="CellNo" CssClass="form-control input-sm"></asp:TextBox>
                                </div>
                            </div>
                        </div>
                        <div class="col-xs-12 col-sm-6 form-group-container padding-0">
                            <div class="form-group">
                                <asp:Label runat="server" for="Status" class="left-aligned-label control-label col-xs-12 col-sm-4" Text="Lang.Status" />
                                <div class="col-xs-12 col-sm-8 form-col-without-padding">
                                    <asp:DropDownList ID="Status" runat="server" CssClass="chosen-select chosen-rtl status" Enabled="false">
                                        <asp:ListItem Text="Lang.Temp" Value="0"></asp:ListItem>
                                        <asp:ListItem Text="Lang.SmsStatusNew" Value="1"></asp:ListItem>
                                        <asp:ListItem Text="Lang.SmsStatusSent" Value="2"></asp:ListItem>
                                        <asp:ListItem Text="Lang.SmsStatusFailed" Value="3"></asp:ListItem>
                                    </asp:DropDownList>
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div class="col-xs-12 form-group-container padding-0">
                        <div class="form-group">
                            <asp:Label runat="server" for="Message" class="left-aligned-label control-label col-xs-12 col-sm-2" Text="Lang.SmsMsg" />
                            <div class="col-xs-12 col-sm-10 form-col-without-padding">
                                <asp:TextBox runat="server" ID="Message" CssClass="form-control" TextMode="MultiLine" Rows="9"></asp:TextBox>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer d-flow-root">
                    <asp:Button runat="server" ID="doSaveAndSend" type="button" class="btn btn-primary" Text="Lang.SaveAndSend" OnClick="doSaveAndSend_Click" />
                    <asp:Button runat="server" type="button" class="btn btn-secondary" data-dismiss="modal" Text="Lang.Close" />
                </div>
            </div>
        </div>
    </div>
    <script type="text/javascript">
        $(function () {
            $("#SelectAll").click(function () {
                $(".data-select input").attr("checked", "checked");
            });

            $("#SelectNone").click(function () {
                $(".data-select input").attr("checked", false);
            });
            $("#smsdefaultpattern").html("{name}:" + Lang.PersonName + ";{price}:" + Lang.AmountPrice + ";{date}:" + Lang.Date + ";{remain}:" + Lang.CustomerRemain + ";{company}:" + Lang.CompanyName + ";{nature}:" + Lang.Nature + ";{factor}:" + Lang.Factors + ";{document}:" + Lang.DocumentProperties);
            dateSelect('.dateselect');
            $("#doSend").click(function () {
                doConfirm(function () {
                    var checkedSMS = $(".data-select input:checked"),
                        ids = [];
                    if (checkedSMS.length === 0) {
                        alert(Lang.PleaseChooseAnItem);
                        return;
                    }

                    $.each(checkedSMS, function () {
                        ids.push($(this).attr("data-id"));
                    });
                    $("#<%=SMSIds.ClientID%>").val(ids);
                    $("#<%=doSendSMS.ClientID%>").click();
                }, Lang.ConfirmDeletes);
            });
            $("#doDel").click(function () {
                doConfirm(function () {
                    var checkedSMS = $(".data-select input:checked"),
                        ids = [];
                    if (checkedSMS.length === 0) {
                        alert(Lang.PleaseChooseAnItem);
                        return;
                    }

                    $.each(checkedSMS, function () {
                        ids.push($(this).attr("data-id"));
                    });
                    $("#<%=SMSIds.ClientID%>").val(ids);
                    $("#<%=doDelete.ClientID%>").click();
                }, Lang.ConfirmDeletes);
            });
            $("#doExce").click(function () {
                $("#<%=doExcel.ClientID%>").click();
            });
            $("#<%=PersonGroup.ClientID%>").change(function () {
                if (parseInt($(this).val(), 0) > 0) {
                    $("#PersonPanel").hide();
                }
                else {
                    $("#PersonPanel").show();
                }
            });
            $(".doEdit").click(function () {
                var id = $(this).attr("data-id");
                var _url = "smsmanagement.aspx?op=EditSMS&id="+ id + appendTime();
                $.ajax({
                    type: "POST",
                    url: _url,
                    async: false,
                    success: function (response) {
                        if (response != "") {
                            var sms = JSON.parse(response);
                            $("#<%=SMSID.ClientID%>").val(sms.ID);
                            $("#<%=PersonnelID.ClientID%>").val(sms.PersonnelID);
                            triggerChosenUpdate("#<%=PersonnelID.ClientID%>");
                            $("#<%=CellNo.ClientID%>").val(sms.CellNo);
                            $("#<%=Status.ClientID%>").val(sms.Status);
                            triggerChosenUpdate("#<%=Status.ClientID%>");
                            $("#<%=Message.ClientID%>").val(sms.Message);
                            $("#<%=PersonnelGroupPanel.ClientID%>").hide();
                            $jQuery1_8("#SMSModal").modal();
                        }
                    },
                    error: function () {
                        _Context.success = false;
                    }
                });
            });
            checkAccess(['admin,smsqueue']);
            $("#bar").prepend(breadcrumb({
                title: Lang.SMSManagement,
                parent: {
                    title: Lang.Management,
                    url: 'menu/admin.aspx'
                }
            }));
            setClassManager();
        });
    </script>
</asp:Content>

