<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="reports_accounting_Report1, accounting" %>
<%@ Import Namespace="System.Web.Services.Protocols" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>

<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
        <div class="branchname">
        <input type="hidden" id="BranchID" name="BranchID" value="@BranchID"/>
        <label id="BranchError" class="error-title" runat="server"></label>
        <span class="choosBranchLabel"></span>
        <asp:HiddenField ID="BID" runat="server" />
        <asp:HiddenField ID="HasBranch" runat="server" />
        <asp:HiddenField ID="GeneralTableName" runat="server" Value="Z_Report1"/>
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
                <div class="form-group">
                    <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Person</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mPersons" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Project</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mProjects" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container hidden">
                <div class="form-group">
                    <asp:Label ID="Label8" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.ReportEquipment</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mEquipments" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label10" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.CostCenter</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mCostCenters" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label11" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Service</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mService" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label15" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Store</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mStores" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label16" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.ServiceType</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mServiceType" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label12" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.BOM</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mBOM" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label13" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Overhead</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mOverhead" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label14" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Asset</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mAsset" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>

            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label ID="Label4" runat="server">Lang.From</asp:Label>
                        <asp:Label ID="Label7" runat="server">Lang.DocumentNumber</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromVoucherNo" runat="server" CssClass="T2 form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-3 form-group-container">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label ID="Label5" runat="server">Lang.To</asp:Label>
                        <asp:Label ID="Label6" runat="server">Lang.DocumentNumber</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToVoucherNo" runat="server" CssClass="T2 form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <span class="left-aligned-label control-label col-xs-12 col-sm-4">
                        <asp:Label runat="server">Lang.AmountPrice</asp:Label>
                    </span>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <div class="input-group input-group-sm">
                            <asp:TextBox ID="mAmount" runat="server" CssClass="T form-control input-sm monetary"></asp:TextBox>
                            <span class="input-group-btn">
                                <img src="../../img/plus_minus.png" />
                            </span>
                            <asp:TextBox ID="mPOrM" runat="server" CssClass="T form-control input-sm monetary"></asp:TextBox>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label9" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Comments</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:TextBox ID="mComments" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            </div>
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-12 col-lg-12 form-group-container col-lg-offset-1">
                <div class="form-group">
                        <asp:CheckBox runat="server" ID="mnotShowDetail" ClientIDMode="Static" Text="Lang.NotShowDetail" CssClass="mnotShowDetail" />
                        <asp:CheckBox runat="server" ID="mnotShowDetailByPerson" Text="Lang.NotShowDetailByPerson" CssClass="mnotShowDetailByPerson padding-10-right" />
                        <asp:CheckBox runat="server" ID="mjustOwe" Text="Lang.justOwe" CssClass="mjustOwe padding-10-right" />
                        <asp:CheckBox runat="server" ID="mjustDue" Text="Lang.justDue" CssClass="mjustDue padding-10-right" />
                        <asp:CheckBox runat="server" ID="PWECommentMerge" ClientIDMode="Static" Text="Lang.PWECommentMerge" Checked="True" CssClass="mPWECommentMerge padding-10-right" />
                        <asp:CheckBox ID="mShowInitRemain" Text="Lang.InitRemain" runat="server" CssClass=" padding-10-right"></asp:CheckBox>
                        <asp:Panel ID="panelShowInProgressVouchers" runat="server" CssClass="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container padding-10-right">
                          <asp:CheckBox ID="mShowInProgressVouchers" runat="server" Text="Lang.ShowInProgressVouchers"></asp:CheckBox>
                        </asp:Panel>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-8 col-lg-9 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container padding-0-left">
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" OnClientClick="setBranchID()"/>
                </div>
                <div class="col-xs-12 col-sm-4">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" OnClientClick="excelClicked()" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-4">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>
            </div>
        </div>
    </div>
    
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <table class="full-width">
        <tr>
            <td valign="top">
                <asp:TreeView ID="mTree" runat="server" CssClass="Tree" ShowLines="True" ShowCheckBoxes="All">
                    <SelectedNodeStyle CssClass="TreeSelected" />
                </asp:TreeView>
            </td>
            <td valign="top">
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
                            <asp:ListItem>10000</asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
                <div id="grid-view-container">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText="" ShowFooter="false"
                    AllowSorting="true" OnSorting="mGrid_Sorting" AllowCustomPaging="true" AllowPaging="true" PageSize="25" 
                    OnPageIndexChanging="mGrid_PageIndexChanging" PagerSettings-Mode="NumericFirstLast" PagerSettings-Position ="TopAndBottom">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                               <%-- <%# Container.DataItemIndex + 1 %>--%>
                                <asp:Label ID="lblRowNumber" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="ID" HeaderText="ID" ItemStyle-HorizontalAlign="Center" Visible="False" />
                        <asp:HyperLinkField DataTextField="No" HeaderText="Lang.DocumentNumber" DataNavigateUrlFields="ID,ItemID" DataNavigateUrlFormatString="~/list.aspx?table=DocumentAccounting&id={0}&itemid={1}" SortExpression="No" />
                        <asp:BoundField DataField="FactorNo" HeaderText="Lang.FactorNo" SortExpression="FactorNo" />
                       
                        <asp:TemplateField HeaderText="Lang.DateDocument" SortExpression="Date">
                            <ItemTemplate>
                                <asp:Label ID="lblDocumentDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="TreePathName" HeaderText="Lang.Topic" SortExpression="TreePathName" />
                        <asp:BoundField DataField="PersonnelName" HeaderText="Lang.PersonnelName" ItemStyle-HorizontalAlign="Center" SortExpression="PersonnelName" />
                        <%--<asp:BoundField DataField="EquipmentName" HeaderText="Lang.Equipment" ItemStyle-HorizontalAlign="Center" SortExpression="EquipmentName" />--%>
                        <asp:BoundField DataField="WardName" HeaderText="Lang.Project" ItemStyle-HorizontalAlign="Center" SortExpression="WardName" />
                        <%--<asp:BoundField DataField="CostCenterName" HeaderText="Lang.CostCenter" ItemStyle-HorizontalAlign="Center" SortExpression="CostCenterName" />--%>
                        <asp:BoundField DataField="ServiceName" HeaderText="Lang.Service" ItemStyle-HorizontalAlign="Center" SortExpression="ServiceName" />
                        <asp:BoundField DataField="BomName" HeaderText="Lang.BOM" ItemStyle-HorizontalAlign="Center" SortExpression="BomName" />
                        <asp:BoundField DataField="OverheadName" HeaderText="Lang.Overhead" ItemStyle-HorizontalAlign="Center" SortExpression="OverheadName" />
                        <%--<asp:BoundField DataField="DoComments" HeaderText="Lang.Description" />--%>
                        <asp:BoundField DataField="Comments" HeaderText="Lang.Comments" SortExpression="Comments" />
                        <asp:TemplateField HeaderText="Lang.PayMethodOwe" SortExpression="Owe">
                            <ItemTemplate>
                                <asp:Label ID="owe" runat="server" Text='<%#Eval("Owe") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="oweTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.PayMethodDue" SortExpression="Due">
                            <ItemTemplate>
                                <asp:Label ID="due" runat="server" Text='<%#Eval("Due") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="dueTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Remained" SortExpression="Remain">
                            <ItemTemplate>
                                <asp:Label ID="remaining" runat="server" Text='<%#Eval("Remain") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="remainingTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Diagnosis" ItemStyle-HorizontalAlign="Center">
                            <ItemTemplate>
                                <asp:Label ID="diagnosis" runat="server" Text='<%#Eval("Due") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="finalDiagnosis" runat="server"></asp:Label>
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Branch">
                            <ItemTemplate>
                                <asp:Label ID="lblBranch" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                    <PagerStyle CssClass="pagerrow" />
                </asp:GridView>
                </div>
            </td>
        </tr>
    </table>
    <script>

        var pageNumberClicked = false;
        $(".pagerrow").on("click", function (event) {
            pageNumberClicked = true;
        });

        $(".gridViewFixHead").on("click", function (event) {
            pageNumberClicked = true;
        });
        function excelClicked() {
            pageNumberClicked = true;
            Growl.Warn(Lang.CreatingExcel + '</br>' + Lang.PleaseWait, 10000);
        }
        window.addEventListener("beforeunload", (event) => {
            if (!pageNumberClicked && hasBranch) {
                $.ajax({
                    url: "<%= ResolveClientUrl("~/")%>service.asmx/GetReport?table=" + $("#<%=GeneralTableName.ClientID%>").val() + "_" + _Context.userID + "&qd=deletereportdataofuser",
                    type: 'GET',
                    async: true,
                });
            }
        });

        var hasBranch;

        $(function () {
            $('.sidebar').addClass('collapsed');
           $("#<%=mnotShowDetailByPerson.ClientID %> , #<%=mnotShowDetail.ClientID %> ").click(function () {
                var elem = $(this);
                if (elem.is(":checked")) {
                    $("#<%=mShowInitRemain.ClientID %>").attr('checked', false);
                    $('.showinitremain').hide();
                }
           });
            $("#<%=mShowInitRemain.ClientID %>").click(function () {
                var elem = $(this);
                if (elem.is(":checked")) {
                    $("#<%=mnotShowDetail.ClientID %>").attr('checked', false);
                    $("#<%=mnotShowDetailByPerson.ClientID %>").attr('checked', false);
               }
           });
            $("#<%=mjustDue.ClientID %> , #<%=mjustOwe.ClientID %> , #<%=PWECommentMerge.ClientID %>").click(function () {
                var elem = $(this);
                if (elem.is(":checked")) {
                    $('.showinitremain').show();
                }
            });
            $("#<%=mAmount.ClientID %> , #<%=mPOrM.ClientID %> ").keyup(function (e) {
                if ($(this).val().indexOf('%') >= 0)
                    return;
                var val = toFloat($(this).val(), -1);
                if (val == -1)
                    return;
                if (e.keyCode === 37) // left
                {
                    if (val > 1000) {
                        var parts = $(this).val().toString().replace(/,/g, "").split(".");
                        parts[0] = parseInt(parseInt(parts[0]) / 1000);
                        $(this).val(parts.join("."));
                    }
                }
                else if (e.keyCode === 38) // up
                {
                    $(this).val(val + 1);
                }
                else if (e.keyCode === 39) // right
                {
                    var parts = $(this).val().toString().replace(/,/g, "").split(".");
                    parts[0] = parseInt(parts[0]) * 1000;
                    $(this).val(parts.join("."));
                }
                else if (e.keyCode === 40) // up
                {
                    if (val > 1)
                        $(this).val(val - 1);
                }
                $(this).val(numberWithCommasAllowDP(stripCommas($(this).val())));
            });
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                var title = Lang.Report1;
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
                if ($('#<%=mPersons.ClientID %>').val() != '') {
                    title += '/' + Lang.Person + ': ' + $('#<%=mPersons.ClientID %> option:selected').text();
                }
                if ($('#<%=mProjects.ClientID %>').val() != '') {
                    title += '/' + Lang.Project + ': ' + $('#<%=mProjects.ClientID %> option:selected').text();
                }
<%--                if ($('#<%=mEquipments.ClientID %>').val() != '') {
                    title += '/' + Lang.Equipment + ': ' + $('#<%=mEquipments.ClientID %> option:selected').text();
                }--%>
                if ($('#<%=mCostCenters.ClientID %>').val() != '') {
                    title += '/' + Lang.CostCenter + ': ' + $('#<%=mCostCenters.ClientID %> option:selected').text();
                }
                printTable('.ScrollPanelCartable', '../../', title);
            });

            $("#bar").prepend(breadcrumb({
                title: Lang.Report1,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();
            dateSelect('.dateselect');

            $(".choosBranchLabel").text(Lang.SelectBranch);
            hasBranch = getAllBranch("<%= ResolveClientUrl("~/") %>");
            var selectedBranches;
            if ($("#<%=BID.ClientID%>").val())
                selectedBranches = $("#<%=BID.ClientID%>").val().split(',').map(Number);
            else
                selectedBranches = new Array();
            $('#branches').val(selectedBranches).trigger('change');

        });

        function setBranchID() {
            $("#<%=BID.ClientID%>").val($("#BranchID").val());
            $("#<%=HasBranch.ClientID%>").val(hasBranch);
        }
    </script>
</asp:Content>

