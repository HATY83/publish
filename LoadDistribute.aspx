<%@ page title="" language="C#" masterpagefile="~/MasterPage.master" autoeventwireup="true" inherits="LoadDistribute, accounting" %>

<%@ Register Src="controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <asp:Panel ID="panelDBs" Visible="False" runat="server" CssClass="well callout padding-5">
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
    <div class="well callout">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" runat="server" id="FromDateDiv">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm hidingcreaterootstoredraft"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" runat="server" id="ToDateDiv">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm hidingcreaterootstoredraft"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" runat="server" id="VisitorDiv">
                <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-2">Lang.Visitor</asp:Label>
                <div class="col-xs-12 col-sm-10 form-col-without-padding">
                    <asp:DropDownList ID="mVisitors" runat="server" CssClass="chosen-select chosen-rtl hidingcreaterootstoredraft" />
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-3 col-lg-3 form-group-container" runat="server" id="ShowDiv">
                <div class="form-group">
                    <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-2">Lang.Status</asp:Label>
                    <div class="col-xs-12 col-sm-6 form-col-without-padding">
                        <asp:DropDownList ID="mStoredaraftTasks" runat="server" CssClass="chosen-select chosen-rtl hidingcreaterootstoredraft" />
                    </div>
                    <div class="col-xs-12 col-sm-4">
                        <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container hidden">
                <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Person</asp:Label>
                <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                    <asp:DropDownList ID="mPersons" runat="server" CssClass="chosen-select chosen-rtl" />
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container hidden">
                <div class="form-group">
                    <div class="col-xs-12 col-sm-4">&nbsp;</div>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:CheckBox runat="server" ID="mShowServices" Text="Lang.ShowServicesTotal" Checked="True" CssClass="mShowServices" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container" runat="server" id="AgentsDiv">
                <div class="form-group">
                    <asp:Label ID="Label4" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-2">Lang.DistAgent</asp:Label>
                    <div class="col-xs-12 col-sm-4 form-col-without-padding">
                        <asp:DropDownList ID="mDistAgents" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                    <asp:Label ID="Label6" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-2">Lang.Driver</asp:Label>
                    <div class="col-xs-12 col-sm-4 form-col-without-padding">
                        <asp:DropDownList ID="mDrivers" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container" runat="server" id="CreateDateDiv" visible="False">
                <div class="form-group">
                    <asp:Label ID="Label7" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-3">Lang.CreationDate</asp:Label>
                    <div runat="server" class="col-xs-12 col-sm-9 form-col-without-padding">
                        <asp:TextBox ID="CreateDate" runat="server" CssClass="form-control input-sm createdate"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container" runat="server" id="TitleDiv">
                <div class="form-group">
                    <asp:Label ID="ReportTitleLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-3">Lang.ReportTitle</asp:Label>
                    <div runat="server" class="col-xs-12 col-sm-9 form-col-without-padding">
                        <asp:TextBox ID="ReportTitle" runat="server" CssClass="form-control input-sm distreporttitle"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-md-3" Visible="False" runat="server" id="CreateRootStoreDraftDiv">
                <asp:Button ID="Button1" runat="server" Text="Lang.CreateRootStoreDraft" CssClass="btn btn-xs btn-primary createrootstoredraft" OnClick="CreateRootStoreDraft_Click" />
            </div>
            <div class="col-xs-12 col-sm-12 col-md-12 col-lg-12 form-group-container padding-20-top" runat="server" id="PrintDiv" visible="False">
                <div class="col-md-6 col-md-offset-3">
                    <div class="btn-group" role="group">
                        <asp:Button ID="ExcelDistReport" runat="server" Text="Lang.ExcelDistReport" CssClass="btn btn-primary" OnClick="doExcel_Click" />
                        <input type="button" id="PrintDistReport" style="height: 30px" class="btn btn-primary" />
                    </div>
                    <div class="btn-group" role="group">
                        <asp:Button ID="ExcelRootStoreDraft" runat="server" Text="Lang.ExcelRootStoreDraft" CssClass="btn btn-primary" OnClick="doExcelServices_Click" />
                        <input type="button" id="PrintRootStoreDraft" style="height: 30px" class="btn btn-primary" />
                    </div>
                    <div class="btn-group" role="group">
                        <input type="button" id="CreateNewRootStoreDraft" style="height: 30px" class="btn btn-primary" />
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="well callout padding-5" runat="server" id="GroupingDive">
        <input type="hidden" runat="server" id="mQueryBuilder" class="mQueryBuilder" />
        <input type="hidden" runat="server" id="mQueryBuilderSql" class="mQueryBuilderSql" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mPersonsDummy" CssClass="mPersonsDummy"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mCatsDummy" CssClass="mCatsDummy"></asp:DropDownList>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.PersonsGroupLable</asp:Label>
                </h5>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <div class="ltr builder">
                    <div id="builder"></div>
                </div>
            </div>
        </div>
    </div>

    <asp:Panel ID="gridPanel" runat="server" Visible="false">
        <div>
            <a class="btn btn-xs btn-primary" id="FactorsSelectAll">
                <i class="fa fa-check"></i>
                <asp:Label runat="server" Text="Lang.SelectAll"></asp:Label>
            </a>
            <a class="btn btn-xs btn-primary" id="FactorsSelectNone">
                <i class="fa fa-remove"></i>
                <asp:Label runat="server" Text="Lang.SelectNone"></asp:Label>
            </a>
            <a class="btn btn-xs btn-primary" ID="FactorsPrint" runat="server" Visible="False">
                <i class="fa fa-print"></i>
                <asp:Label runat="server" Text="Lang.PrintFactors"></asp:Label>
            </a>
            <a class="btn btn-xs btn-primary" ID="FactorsDeleteSel" runat="server">
                <i class="glyphicon glyphicon-remove-circle"></i>
                <asp:Label runat="server" Text="Lang.RemoveSelected"></asp:Label>
            </a>
            <a class="btn btn-xs btn-primary" ID="FactorsDeleteUndo" runat="server">
                <i class="glyphicon glyphicon-ok-circle"></i>
                <asp:Label runat="server" Text="Lang.Reshow"></asp:Label>
            </a>
        </div>
        <JP:MiniHeader runat="server" Text="Lang.DistReportTitle" ID="mGridTitle" />
        <div class="row">
            <div class="col-xs-12">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable MainGrid Grid table table-bordered table-condensed"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="mGrid_Sorting">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Print">
                            <ItemTemplate>
                                <asp:CheckBox ID="chkPrintID" runat="server" />
                            </ItemTemplate>
                            <ItemStyle CssClass="align-center"></ItemStyle>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:HyperLinkField DataNavigateUrlFields="ID" DataNavigateUrlFormatString="list.aspx?table=StoreDraft&id={0}&menu=accountinga" DataTextField="NOSerial" HeaderText="Lang.No" ItemStyle-HorizontalAlign="Center" SortExpression="NOSerial" />
                        <asp:BoundField DataField="TaskName" HeaderText="Lang.Status" SortExpression="TaskName" />
                        <asp:BoundField DataField="BuyerName" HeaderText="Lang.Buyer" SortExpression="BuyerName" />
                        <asp:BoundField DataField="BuyerAddress" HeaderText="Lang.Address" SortExpression="BuyerAddress" />
                        <asp:TemplateField HeaderText="Lang.FactorDate" SortExpression="FactorDate">
                            <ItemTemplate>
                                <asp:Label ID="lblGridDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.FinalPrice" SortExpression="FinalPrice">
                            <ItemTemplate>
                                <asp:Label ID="totalPrice" runat="server" Text='<%#Eval("FinalPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.CommissionAmount" SortExpression="Pursant" Visible="false">
                            <ItemTemplate>
                                <asp:Label ID="pursant" runat="server" Text='<%#Eval("Pursant") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="pursantTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.PayMethodCash" SortExpression="CashPrice">
                            <ItemTemplate>
                                <asp:Label ID="cashPrice" runat="server" Text='<%#Eval("CashPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="cashPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Check" SortExpression="CheckPrice">
                            <ItemTemplate>
                                <asp:Label ID="checkPrice" runat="server" Text='<%#Eval("CheckPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="checkPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.PayMethodOwe" SortExpression="OwedPrice">
                            <ItemTemplate>
                                <asp:Label ID="owedPrice" runat="server" Text='<%#Eval("OwedPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="owedPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Remained" SortExpression="Remain">
                            <ItemTemplate>
                                <asp:Label ID="remain" runat="server" Text='<%#Eval("Remain") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="remainTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.TotalRemained" SortExpression="TotalRemain">
                            <ItemTemplate>
                                <asp:Label ID="totalRemain" runat="server" Text='<%#Eval("TotalRemain") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalRemainTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.NumFactors" SortExpression="NumFactors" Visible="false">
                            <ItemTemplate>
                                <asp:Label ID="NumFactors" runat="server" />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalNumFactors" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.NumOfPaidFactors" SortExpression="NumOfPaidFactors" Visible="false">
                            <ItemTemplate>
                                <asp:Label ID="NumOfPaidFactors" runat="server" />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalNumOfPaidFactors" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.NumOfNotPaidFactors" SortExpression="NumOfNotPaidFactors" Visible="false">
                            <ItemTemplate>
                                <asp:Label ID="NumOfNotPaidFactors" runat="server" />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalNumOfNotPaidFactors" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="Paid" HeaderText="Lang.PayStatus" ItemStyle-HorizontalAlign="Center" SortExpression="Paid" />
                    </Columns>
                    <HeaderStyle CssClass="GridHeader" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <asp:Panel ID="serviceGridPanel" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.RootStoreDraftTitle" ID="mServiceTitle" />
        <div class="row">
            <div class="col-xs-12">
                <asp:GridView ID="serviceGrid" AutoGenerateColumns="False" CssClass="ServicesGrid Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="serviceGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="serviceGrid_Sorting">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                         <asp:BoundField DataField="Code" HeaderText="Lang.Code" SortExpression="Code" />
                        <asp:HyperLinkField DataNavigateUrlFields="StoreID,StoreServiceDefID" DataNavigateUrlFormatString="../../list.aspx?table=StoreServiceDef&id={0}&ssid={1}" DataTextField="ServiceTitle" HeaderText="Lang.Service" ItemStyle-HorizontalAlign="Center" SortExpression="ServiceTitle" />
                       <%--  <asp:BoundField DataField="UnitTitle" HeaderText="Lang.Units" SortExpression="UnitTitle" />--%>
                         <asp:BoundField DataField="GreaterUnitAmount" HeaderText="Lang.Catrton" SortExpression="GreaterUnitAmount" />
                         <asp:BoundField DataField="LittleUnitAmount" HeaderText="Lang.Portion" SortExpression="LittleUnitAmount" />
                         <asp:BoundField DataField="SumNum" HeaderText="Lang.NumOrValue" SortExpression="SumNum" />
                        <asp:TemplateField HeaderText="Lang.Price" SortExpression="SumPrice" ItemStyle-CssClass="tl" FooterStyle-CssClass="tl">
                            <ItemTemplate>
                                <asp:Label ID="SumPrice" runat="server" Text='<%#Eval("SumPrice") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="SumPriceTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Weight" SortExpression="SumWeight" ItemStyle-CssClass="tl" FooterStyle-CssClass="tl">
                            <ItemTemplate>
                                <asp:Label ID="SumWeight" runat="server" Text='<%#Eval("SumWeight") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="SumWeightTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Volume" SortExpression="SumVolume" ItemStyle-CssClass="tl" FooterStyle-CssClass="tl">
                            <ItemTemplate>
                                <asp:Label ID="SumVolume" runat="server" Text='<%#Eval("SumVolume") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="SumVolumeTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.CommissionAmount" SortExpression="SumPursant" ItemStyle-CssClass="tl" FooterStyle-CssClass="tl">
                            <ItemTemplate>
                                <asp:Label ID="SumPursant" runat="server" Text='<%#Eval("SumPursant") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="SumPursantTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="StoreName" HeaderText="Lang.Store" SortExpression="StoreName" />
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <input type="hidden" runat="server" id="removeIDs" class="removeIDs" />
    <script>
        $(function () {
            $('.createrootstoredraft').click(function () {
                if (!$('.distreporttitle').val() || $("#<%=mDistAgents.ClientID %>").val() == '' || $("#<%=mDrivers.ClientID %>").val() == '')
                    alert(Lang.LoadDistributeMsg);
            });
            $('#CreateNewRootStoreDraft').attr('value', Lang.CreateNewRootStoreDraft);
            $('#CreateNewRootStoreDraft').click(function () {
                window.location.href = "LoadDistribute.aspx";
            });

            $('#PrintDistReport').attr('value', Lang.PrintDistReport);
            $('#PrintDistReport').click(function () {
                var title = $("#<%=ReportTitle.ClientID %>").val();
                window.open(rootPath + Router.Generate("print-distreport", { params: { id: $.urlParam('RID'), title: title }, query: { print: "true" } }));

            });
            $('#PrintRootStoreDraft').attr('value', Lang.PrintRootStoreDraft);
            $('#PrintRootStoreDraft').click(function () {
                var head = Lang.PrintRootStoreDraft + ' ' + $("#<%=ReportTitle.ClientID %>").val() + ' تاریخ: ' + $('.createdate').val();
                printTable('.ServicesGrid', '', head);
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            });
            dateSelect('.dateselect');
            $('.monetary').keyup(function () {
                $(this).val(numberWithCommas(stripCommas($(this).val())));
            });
            $("#bar").prepend(breadcrumb({
                title: Lang.LoadDistribute,
                parent: {
                    title: Lang.MDistribution,
                    url: 'menu/distribution.aspx'
                }
            }));
            setClassDistribution();

            if ($('#builder').length) {
                var cats = {};
                $('.mPersonsDummy option').each(function () {
                    cats[$(this).attr('value')] = $(this).text();
                });
                var pcats = {};
                $('.mCatsDummy option').each(function () {
                    pcats[$(this).attr('value')] = $(this).text();
                });
                $jQuery1_8('#builder').queryBuilder({
                    filters: [
                        {
                            id: 'category',
                            label: Lang.PersonsGroupLable,
                            type: 'integer',
                            input: 'select',
                            values: cats,
                            operators: ['equal', 'not_equal']
                        },
                        {
                            id: 'pcat',
                            label: Lang.PersonnelGroup,
                            type: 'integer',
                            input: 'select',
                            values: pcats,
                            operators: ['equal', 'not_equal']
                        }
                    ]
                });

                // save rules before post back
                $('.doShow').click(function () {
                    var rules = $jQuery1_8('#builder').queryBuilder('getRules');
                    var rulesStr = JSON.stringify(rules);
                    // alert(rulesStr);
                    $('.mQueryBuilder').val(rulesStr);
                    $('.mQueryBuilderSql').val($jQuery1_8('#builder').queryBuilder('getSQL', false, false).sql);
                });
                //reload saved rules
                $jQuery1_8('#builder').queryBuilder('reset');
                var ruleStr = $('.mQueryBuilder').val();
                if (ruleStr !== '{}' && ruleStr != '') {
                    var rule = eval("(" + ruleStr + ")");
                    try {
                        $jQuery1_8('#builder').queryBuilder('setRules', rule);
                    } catch (e) {
                    }
                }
                $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
                    makeChosen();
                });
            }
            $('.hidingcreaterootstoredraft')
                .change(function () {
                    $('.createrootstoredraft').addClass('hidden');
                });
            $('.hidingcreaterootstoredraft, .query-builder')
            .click(function () {
                $('.createrootstoredraft').addClass('hidden');
            });
            $(document).ready(function () {
                $("#FactorsSelectAll").click(function () {
                    $(".data-print input").attr("checked", "checked");
                });

                $("#FactorsSelectNone").click(function () {
                    $(".data-print input").attr("checked", false);
                });

                // Handle printing
                $("#<%=FactorsPrint.ClientID %>").click(function () {
                    var checkedFactors = $(".data-print input:checked"),
                        ids = [],
                        printUrl = '',
                        baseURlLength = 100,
                        totalIds,
                        indexOfPipe = 0;
                    if (checkedFactors.length == 0) {
                        alert(Lang.PleaseCheckAtLeastOneFactor);
                        return;
                    }

                    $.each(checkedFactors, function () {
                        ids.push($(this).attr("data-id"));
                    });
                    printUrl = rootPath + Router.Generate("print-storedraft", { params: { ids: ids.join('|'), title: 'SalesInvoice' }, query: { report: 'simple', print: "false" } });

                    totalIds = ids.join('|');
                    while (indexOfPipe >= 0) {
                        indexOfPipe = totalIds.indexOf('|', 190);
                        if (indexOfPipe >= 0) {
                            window.open(rootPath + Router.Generate("print-storedraft", { params: { ids: totalIds.substr(0, indexOfPipe), title: 'SalesInvoice' }, query: { report: 'simple', print: "false" } }));
                            totalIds = totalIds.substr(indexOfPipe + 1);
                        }

                        
                    }
                    window.open(rootPath + Router.Generate("print-storedraft", { params: { ids: totalIds, title: 'SalesInvoice' }, query: { report: 'simple', print: "false" } }));
                });

                $("#<%=FactorsDeleteUndo.ClientID %>").click(function () {
                    $('.removeIDs').val('');
                    $('.doShow').click();
                });
                $("#<%=FactorsDeleteSel.ClientID %>").click(function () {
                    var ids = [];
                    $(".data-print input:checked").each(function () {
                        ids.push($(this).attr("data-id"));
                    });
                    if (ids.length == 0)
                        return;
                    var newIDs = ids.join('|');
                    var oldIDs = $('.removeIDs').val();
                    if (oldIDs)
                        $('.removeIDs').val(newIDs + '|' + oldIDs);
                    else
                        $('.removeIDs').val(newIDs);
                    $('.doShow').click();
                    /*
                    function handleCol(i) {
                        var s = 0;
                        $(".data-print input:checked").closest('tr').each(function () {
                            var me = $(this);
                            var htm = $("td:nth-child(" + i + ") span", me).html();
                            var _s = parseFloat(htm.replace(/\,/g, ''));
                            if (htm.indexOf(Lang.Li) > 0)
                                _s *= -1;
                            s += _s;
                        });

                        var lastHtm = $(".MainGrid tr:last td:nth-child(" + i + ") span").html();
                        var last = parseFloat(lastHtm.replace(/\,/g, ''));
                        if (lastHtm.indexOf(Lang.Li) > 0)
                            last *= -1;
                        last -= s;
                        lastHtm = numberWithCommas(last);
                        if (i > 7)
                            if (last < 0) {
                                last *= -1;
                                lastHtm = numberWithCommas(last) + ' ' + Lang.Li;
                            }
                            else
                                lastHtm += ' ' + Lang.Cr;
                        $('.MainGrid tr:last td:nth-child(' + i + ')').html('<span>' + lastHtm + '</span>');
                    }
                    handleCol(4);
                    handleCol(5);
                    handleCol(6);
                    handleCol(7);
                    handleCol(8);
                    handleCol(9);


                    $(".data-print input:checked").closest('tr').remove();
                    // fill Index = RADIF
                    var index = 0;
                    $('.MainGrid tr').each(function () {
                        if (index == 0) {
                            index++;
                            return;
                        }
                        var me = $(this);
                        $("td:nth-child(2)", me).html(index);
                        index++;
                    });
                    */
                    return false;
                });
            });

        });
    </script>
</asp:Content>
