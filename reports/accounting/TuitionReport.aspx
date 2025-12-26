<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="reports_accounting_TuitionReport, accounting" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div id="bar">
    </div>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="personLable" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Person</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mPersons" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-20-top">
            <div class="col-md-8 col-lg-4 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doShow" runat="server" style="height: 25px" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doExcel" runat="server" style="height: 25px" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print" style="height: 25px" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
        <asp:Panel ID="panelDropDowns" runat="server" CssClass="well callout padding-5">
        <input type="hidden" runat="server" id="mQueryBuilder" class="mQueryBuilder" />
        <input type="hidden" runat="server" id="mQueryBuilderSql" class="mQueryBuilderSql" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mPersonGroupDummy" CssClass="mPersonGroupDummy"></asp:DropDownList>
        </div>
<%--        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.PersonnelGroup</asp:Label>
                </h5>
            </div>
        </div>--%>
        <div class="row">
            <div class="col-xs-12">
                <div class="ltr builder">
                    <div id="builder"></div>
                </div>
            </div>
        </div>
    </asp:Panel>
    
    <asp:Panel ID="panelDiscountType" runat="server" CssClass="well callout padding-5">
        <input type="hidden" runat="server" id="mQueryBuilderDiscountType" class="mQueryBuilderDiscountType" />
        <input type="hidden" runat="server" id="mQueryBuilderSqlDiscountType" class="mQueryBuilderSqlDiscountType" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mDiscountTypeDummy" CssClass="mDiscountTypeDummy"></asp:DropDownList>
        </div>
<%--        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.DiscountType</asp:Label>
                </h5>
            </div>
        </div>--%>
        <div class="row">
            <div class="col-xs-12">
                <div class="ltr builder">
                    <div id="builderDiscountType"></div>
                </div>
            </div>
        </div>
    </asp:Panel>
    <asp:Panel ID="gridPanel" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.TuitionReport" ID="mGridTitle" />
        <div>
            <div class="col-xs-12 gridtablediv">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="mGrid_Sorting">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="PersonName" HeaderText="Lang.Name" ItemStyle-CssClass="tl align-center" SortExpression="PersonName" />
                        <asp:TemplateField HeaderText="Lang.StudentNum" SortExpression="StudentNum">
                            <ItemTemplate>
                                <asp:Label ID="StudentNum" runat="server" Text='<%#Eval("StudentNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalStudentNum" runat="server" Text="Lang.StudentNum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.AnnualEstimate" SortExpression="LoanAmount">
                            <ItemTemplate>
                                <asp:Label ID="LoanAmount" runat="server" Text='<%#Eval("LoanAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalLoanAmount" runat="server" Text="Lang.LoanAmount" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.CurrentEstimate" SortExpression="LoanAmountAfterDiscount">
                            <ItemTemplate>
                                <asp:Label ID="LoanAmountAfterDiscount" runat="server" Text='<%#Eval("LoanAmountAfterDiscount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalLoanAmountAfterDiscount" runat="server" Text="Lang.TotalPriceAfterDiscount" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.EstimateAnInstallment" SortExpression="InstallmentAmount">
                            <ItemTemplate>
                                <asp:Label ID="InstallmentAmount" runat="server" Text='<%#Eval("InstallmentAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalInstallmentAmount" runat="server" Text="Lang.InstallmentAmount" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Paid" SortExpression="Paid">
                            <ItemTemplate>
                                <asp:Label ID="Paid" runat="server" Text='<%#Eval("Paid") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalPaid" runat="server" Text="Lang.Paid" />
                            </FooterTemplate>
                        </asp:TemplateField>                        
                        <asp:TemplateField HeaderText="Lang.PayDiscount" SortExpression="PayDiscount">
                            <ItemTemplate>
                                <asp:Label ID="Due" runat="server" Text='<%#Eval("PayDiscount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalPayDiscount" runat="server" Text="Lang.PayDiscount" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.UnreturnedOnes" SortExpression="OtherDiscount">
                            <ItemTemplate>
                                <asp:Label ID="OtherDiscount" runat="server" Text='<%#Eval("OtherDiscount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalOtherDiscount" runat="server" Text="Lang.OtherDiscount" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Remain" SortExpression="Remain">
                            <ItemTemplate>
                                <asp:Label ID="Remain" runat="server" Text='<%#Eval("Remain") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalRemain" runat="server" Text="Lang.Remain" />
                            </FooterTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="GridHeader" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <asp:Panel ID="gridDiscountType" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.OtherDiscount" ID="mGridDiscountTypeTitle" />
        <div class="row">
            <div class="col-xs-12">
                <asp:GridView ID="mGridDiscountType" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGridDiscountType_RowDataBound" GridLines="Both" EmptyDataText="">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="DiscountTypeTitle" HeaderText="Lang.Title" ItemStyle-CssClass="tl align-center" />
                        <asp:TemplateField HeaderText="Lang.StudentNum">
                            <ItemTemplate>
                                <asp:Label ID="DiscountTypeNum" runat="server" Text='<%#Eval("DiscountTypeNum") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalDiscountTypeNum" runat="server" Text="Lang.Num" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Amount">
                            <ItemTemplate>
                                <asp:Label ID="DiscountTypeAmount" runat="server" Text='<%#Eval("DiscountTypeAmount") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalDiscountTypeAmount" runat="server" Text="Lang.Amount" />
                            </FooterTemplate>
                        </asp:TemplateField>
                    </Columns>
                    <HeaderStyle CssClass="GridHeader" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <script>
        $(function () {

            if (!$('.sidebar').hasClass('collapsed'))
                $('.sidebar').addClass('collapsed');
            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                var head = Lang.TuitionReport;
                if ($('#<%=mPersons.ClientID %>').val() != '') {
                    head +=  ': ' + $('#<%=mPersons.ClientID %> option:selected').text();
                }
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    head += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    head += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                printTable('.ScrollPanelCartable', '../../', head);
            });
            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            });
            dateSelect('.dateselect');
            $("#bar").prepend(breadcrumb({
                title: Lang.TuitionReport,
                parent: {
                    title: Lang.Tuition,
                    url: 'list.aspx?table=loan&View=tuitions'
                }
            }));
            setClassBank();
            var pgcats = {};
            $('.mPersonGroupDummy option').each(function () {
                pgcats[$(this).attr('value')] = $(this).text();
            });
            var dtcats = {};
            $('.mDiscountTypeDummy option').each(function () {
                dtcats[$(this).attr('value')] = $(this).text();
            });
            if ($jQuery1_8('#builder').length > 0)
                $jQuery1_8('#builder').queryBuilder({
                    filters: [
                        {
                            id: 'pgcat',
                            label: Lang.PersonnelGroup,
                            input: 'select',
                            values: pgcats,
                            operators: ['equal', 'not_equal']
                        }
                    ]
                });

            if ($jQuery1_8('#builderDiscountType').length > 0)
                $jQuery1_8('#builderDiscountType').queryBuilder({
                    filters: [
                        {
                            id: 'dtcat',
                            label: Lang.DiscountType,
                            input: 'select',
                            values: dtcats,
                            operators: ['equal', 'not_equal']
                        }
                    ]
                });

            // save rules before post back
            $('.doShow').click(function () {
                if ($jQuery1_8('#builder').length > 0) {
                    var rules = $jQuery1_8('#builder').queryBuilder('getRules');
                    var rulesStr = JSON.stringify(rules);
                    // alert(rulesStr);
                    $('.mQueryBuilder').val(rulesStr);
                    $('.mQueryBuilderSql').val($jQuery1_8('#builder').queryBuilder('getSQL', false, false).sql);
                }
                if ($jQuery1_8('#builderDiscountType').length > 0) {
                    var rules = $jQuery1_8('#builderDiscountType').queryBuilder('getRules');
                    var rulesStr = JSON.stringify(rules);
                    // alert(rulesStr);
                    $('.mQueryBuilderDiscountType').val(rulesStr);
                    $('.mQueryBuilderSqlDiscountType').val($jQuery1_8('#builderDiscountType').queryBuilder('getSQL', false, false).sql);
                }
            });
            //reload saved rules
            if ($jQuery1_8('#builder').length > 0) {
                $jQuery1_8('#builder').queryBuilder('reset');
                var ruleStr = $('.mQueryBuilder').val();
                if (ruleStr !== '{}' && ruleStr !== '') {
                    var rule = eval("(" + ruleStr + ")");
                    $jQuery1_8('#builder').queryBuilder('setRules', rule);
                }
            }

            if ($jQuery1_8('#builderDiscountType').length > 0) {
                $jQuery1_8('#builderDiscountType').queryBuilder('reset');
                var ruleStr = $('.mQueryBuilderDiscountType').val();
                if (ruleStr !== '{}' && ruleStr !== '') {
                    var rule = eval("(" + ruleStr + ")");
                    $jQuery1_8('#builderDiscountType').queryBuilder('setRules', rule);
                }
            }
            $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
                makeChosen();
            });


            $jQuery1_8('#builderDiscountType').on('afterCreateRuleInput.queryBuilder', function (rule) {
                makeChosen();
            });

        });
    </script>
</asp:Content>

