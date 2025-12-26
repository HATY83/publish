<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="reports_accounting_PersonBook2, accounting" %>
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
                        <asp:CheckBox ID="mShowInitRemain" runat="server" Text="Lang.InitRemain" />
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
    
    <div class="row align-center text-center">
        <div class="align-center width-80-percent col-lg-offset-4" id="Total">

        </div>
    </div>

    <asp:Panel ID="gridPanel" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.PersonBook2" ID="mGridTitle" />
        <div class="row">
            <div class="col-xs-12" id="grid-view-container">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra personbook2table"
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
                        <asp:BoundField DataField="No" HeaderText="Lang.No" ItemStyle-HorizontalAlign="Center" SortExpression="No" />
                        <asp:TemplateField HeaderText="Lang.Date" SortExpression="Date">
                            <ItemTemplate>
                                <asp:Label ID="lblGridDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="Comment" HeaderText="Lang.Comments" ItemStyle-CssClass="tl align-center" SortExpression="Comment" />
                        <asp:BoundField DataField="Amount" HeaderText="Lang.Num" ItemStyle-CssClass="tl align-center" SortExpression="Amount" />
                        <asp:BoundField DataField="Price" HeaderText="Lang.Worth" ItemStyle-CssClass="tl align-center" SortExpression="Price" />
                        <asp:TemplateField HeaderText="Lang.Owe" SortExpression="Owe">
                            <ItemTemplate>
                                <asp:Label ID="Owe" runat="server" Text='<%#Eval("Owe") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalOwe" runat="server" Text="Lang.Owe" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Due" SortExpression="Due">
                            <ItemTemplate>
                                <asp:Label ID="Due" runat="server" Text='<%#Eval("Due") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalDue" runat="server" Text="Lang.Due" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Remained">
                            <ItemTemplate>
                                <asp:Label ID="Remain" runat="server" Text='<%#Eval("Due") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalRemain" runat="server" Text="Lang.Remain" />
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
                    </Columns>
                    <HeaderStyle CssClass="gridViewFixHead" />
                    <RowStyle CssClass="GridRow" />
                    <SelectedRowStyle CssClass="GridRowSelected" />
                </asp:GridView>
            </div>
        </div>
    </asp:Panel>
    <script>
        $(function () {

            $('#print').attr('value', Lang.Print);
            $('#print').click(function () {
                var head = Lang.Bill;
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

            var totalFee = 0;
            var totalNum = 0;
            var totalOwe = 0;
            var totalDue = 0;
            var selectedRowCount = 0;

            $('.personbook2table tr').click(function () {
                $("#Total").empty();

                var currentTr = $(this);

                var fee = toFloat($('.fee', currentTr).html().replace(/\,/g, ''), 0);
                var num = toFloat($('.num', currentTr).html().replace(/\,/g, ''), 0);
                var owe = toFloat($('.owe', currentTr).html().replace(/\,/g, ''), 0);
                var due = toFloat($('.due', currentTr).html().replace(/\,/g, ''), 0);

                if (currentTr.hasClass('selected')) {
                    totalFee = totalFee - (fee * num);
                    totalNum = totalNum - num;
                    totalOwe = totalOwe - owe;
                    totalDue = totalDue - due;
                    selectedRowCount = selectedRowCount - 1;
                } else
                {
                    totalFee = totalFee + (fee * num);
                    totalNum = totalNum + num;
                    totalOwe = totalOwe + owe;
                    totalDue = totalDue + due;
                    selectedRowCount = selectedRowCount + 1;
                }

                var remian = totalOwe - totalDue;
                var diagnosis = "بد";
                if (remian < 0) {
                    remian = -1 * remian;
                    diagnosis = "بس";
                }

                $("#Total").html('<br /><div class="alert alertinfo alert-dismissible personbookalert"><a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a><br/>'
                    + '<table class="ScrollPanelCartable Grid table table-bordered table-condensed zebra"><tbody><tr>'

                    + '<th>' + Lang.NumItems + '</th>'
                    + '<th>' + Lang.Num + '</th>'
                    + '<th>' + Lang.Num + ' * ' + Lang.Worth + '</th>'
                    + '<th>' + Lang.Owe + '</th>'
                    + '<th>' + Lang.Due + '</th>'
                    + '<th>' + Lang.Remained + '</th>'
                    + '<th>' + Lang.Diagnosis + '</th>'

                    + '<tr/><tr>'

                    + '<td>' + numberWithCommas(selectedRowCount) + '</td>'
                    + '<td>' + numberWithCommas(totalNum) + '</td>'
                    + '<td>' + numberWithCommas(totalFee) + '</td>'
                    + '<td>' + numberWithCommas(totalOwe) + '</td>'
                    + '<td>' + numberWithCommas(totalDue) + '</td>'
                    + '<td>' + numberWithCommas(remian) + '</td>'
                    + '<td>' + diagnosis + '</td>'

                    + '</tbody></table></tr></div>');
            });

            $('.GridRow,.GridAltRow').click(function () {
                $(this).toggleClass('selected');
            });
            dateSelect('.dateselect');
            $("#bar").prepend(breadcrumb({
                title: Lang.PersonBook2,
                parent: {
                    title: Lang.Reports,
                    url: 'menu/reports.aspx'
                }
            }));
            setClassReports();
            $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
                makeChosen();
            });

        });
    </script>
</asp:Content>

