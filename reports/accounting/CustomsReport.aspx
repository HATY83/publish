<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="reports_accounting_CustomsReport, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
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
                    <asp:Label ID="SampleLable" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.SampleName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mSamples" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="ProducingCountryLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.ProducingCountry</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mProducingCountries" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="DriverNameLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.DriverName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mDrivers" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="PilevarNameLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.PilevarName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mPilevars" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="CompanyNameLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.CompanyName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mCompanies" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="DistinationNameLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.DistinationName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mDistinations" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="SamplesNoLabel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.SamplesNo</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:TextBox ID="SamplesNo" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="SamplesNameManualLable" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.SampleName</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:TextBox ID="SamplesNameManual" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>            
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="GroupNameLable" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Group</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                       <asp:DropDownList ID="mGroupName" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label5" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.ManafestNo</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:TextBox ID="ManafestNo" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-20-top">
            <div class="col-md-8 col-lg-4 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doShow" runat="server" Style="height: 25px" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:Button ID="doExcel" runat="server" Style="height: 25px" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print" style="height: 25px" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>
                <div class="col-xs-12 col-sm-3">
                    <input type="button" id="print2" style="height: 25px" class="btn btn-xs btn-dark-blue btn-block" value="" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <asp:Panel ID="gridPanel" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.CustomsReport" ID="mGridTitle" />
        <div>
            <div class="col-xs-12 gridtablediv">
                <asp:GridView ID="mGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="mGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="mGrid_Sorting">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <asp:Label runat="server" ID="cID" CssClass="customId hidden"></asp:Label>
                                <asp:Label runat="server" ID="RowCounter" CssClass=""></asp:Label>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                        </asp:TemplateField>
                        <asp:BoundField DataField="ConvoyName" HeaderText="Lang.ConvoyName" ItemStyle-CssClass="tl align-center" SortExpression="ConvoyName" />

                        <asp:TemplateField HeaderText="Lang.Date" SortExpression="Date">
                            <ItemTemplate>
                                <asp:Label ID="lblDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>

                        <asp:BoundField DataField="DayOfWeek" HeaderText="Lang.Weekday" ItemStyle-CssClass="tl align-center" SortExpression="DayOfWeek" />
                        <asp:BoundField DataField="LoadNo" HeaderText="Lang.LoadNo" ItemStyle-CssClass="tl align-center" SortExpression="LoadNo" Visible="false" />
                        <asp:BoundField DataField="SampleNo" HeaderText="Lang.SampleNo" ItemStyle-CssClass="tl align-center" SortExpression="SampleNo" />
                        <asp:BoundField DataField="SamplesNo" HeaderText="Lang.SamplesNo" ItemStyle-CssClass="tl align-center" SortExpression="SamplesNo" />
                        <asp:BoundField DataField="SampleName" HeaderText="Lang.SampleName" ItemStyle-CssClass="tl align-center" SortExpression="SampleName" />
                        <asp:TemplateField HeaderText="Lang.ProducingDate" SortExpression="ProducingDate">
                            <ItemTemplate>
                                <asp:Label ID="lblProducingDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.ExpirationDate" SortExpression="ExpirationDate">
                            <ItemTemplate>
                                <asp:Label ID="lblExpirationDate" runat="server"></asp:Label>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="CounterNo" HeaderText="Lang.CounterNo" ItemStyle-CssClass="tl align-center" SortExpression="CounterNo" Visible="false" />
                        <asp:BoundField DataField="ProducingCountry" HeaderText="Lang.ProducingCountry" ItemStyle-CssClass="tl align-center" SortExpression="ProducingCountry" />
                        <asp:BoundField DataField="DriverName" HeaderText="Lang.DriverName" ItemStyle-CssClass="tl align-center drivername" SortExpression="DriverName" />
                        <asp:BoundField DataField="CarNo" HeaderText="Lang.CarNo" ItemStyle-CssClass="tl align-center" SortExpression="CarNo" />
                        <asp:BoundField DataField="PilevarNewName" HeaderText="Lang.PilevarName" ItemStyle-CssClass="tl align-center" SortExpression="PilevarNewName" />
                        <asp:BoundField DataField="CompanyName" HeaderText="Lang.CompanyName" ItemStyle-CssClass="tl align-center" SortExpression="CompanyName" />
                        <asp:BoundField DataField="ExitAgentNew" HeaderText="Lang.ExitAgent" ItemStyle-CssClass="tl align-center" SortExpression="ExitAgentNew" />
                        <asp:BoundField DataField="DistinationName" HeaderText="Lang.DistinationName" ItemStyle-CssClass="tl align-center" SortExpression="DistinationName" />
                        <asp:BoundField DataField="ManafestNo" HeaderText="Lang.ManafestNo" ItemStyle-CssClass="tl align-center" SortExpression="ManafestNo" />
                        <asp:TemplateField HeaderText="Lang.Kilogram" SortExpression="WeightKg">
                            <ItemTemplate>
                                <asp:Label ID="WeightKg" runat="server" Text='<%#Eval("WeightKg") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalWeightKg" runat="server" Text="Lang.Kilogram" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Ton" SortExpression="WeightTon">
                            <ItemTemplate>
                                <asp:Label ID="WeightTon" runat="server" Text='<%#Eval("WeightTon") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="totalWeightTon" runat="server" Text="Lang.Ton" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.Printed">
                            <ItemTemplate>
                                <asp:Label ID="cbPrinted" runat="server"></asp:Label>
                            </ItemTemplate>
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

            if (!$('.sidebar').hasClass('collapsed'))
                $('.sidebar').addClass('collapsed');
            $('#print').attr('value', Lang.Print);
            $('#print2').attr('value', Lang.Print + '2');
            $('#print').click(function () {
                var head = Lang.CustomsReport
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    head += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    head += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                if ($('.ScrollPanelCartable tr').hasClass('selected') > 0)
                    $('.ScrollPanelCartable tr').each(function () {
                        if (!$(this).hasClass('selected') && !$(this).hasClass('gridViewFixHead'))
                            $(this).remove();
                    });
                printTable('.ScrollPanelCartable', '../../', head, null, null, null, null, updateCustomsPrinted);
            });
            $('#print2').click(function () {
                var head = Lang.CustomsReport
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    head += '/' + Lang.FromDate + ': ' + $("#<%=mFromDate.ClientID %>").val();
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    head += '/' + Lang.ToDate + ': ' + $("#<%=mToDate.ClientID %>").val();
                }
                if ($('.ScrollPanelCartable tr').hasClass('selected') > 0)
                    $('.ScrollPanelCartable tr').each(function () {
                        if (!$(this).hasClass('selected') && !$(this).hasClass('gridViewFixHead'))
                            $(this).remove();
                    });
                printTable('.ScrollPanelCartable', '../../', head, null, null, null, null, updateCustomsPrinted
                    , [Lang.Row, Lang.ProducingCountry, Lang.SampleNo, Lang.ConvoyName, Lang.Weekday, Lang.LoadNo, Lang.SamplesNo, Lang.PilevarName, Lang.CompanyName, Lang.DistinationName, Lang.ManafestNo, Lang.Printed]);
            });
            function updateCustomsPrinted() {
                var idsarray = [];
                $('.customId').each(function () {
                    if ($('.ScrollPanelCartable tr').hasClass('selected') > 0) {
                        if ($(this).parent().parent().hasClass('selected'))
                            idsarray.push($(this).html());
                    } else {
                        idsarray.push($(this).html());
                    }
                });
                var ids = idsarray.join(",");
                //runQuery('customsupdateprinted', 'Customs', 'Ids=' + ids);
                var _url = "../../set.aspx?op=RunQuery&qd=customsupdateprinted&table=Customs&Ids=" + ids + appendTime();
                $.ajax({
                    type: "POST",
                    url: _url,
                    async: false,
                    success: function (html) {
                    },
                    error: function () {
                    }
                });
                setTimeout(function () { $("#<%=doShow.ClientID%>").click() }, 5000);
            }
            $('.printconfirmcheckbox').click(function () {
                var id = $(this).attr('dataid');
                if ($(this).attr('checked') == 'checked') {
                    $(this).parent().parent().parent().addClass('printedRow');
                    var _url = "../../set.aspx?op=RunQuery&qd=customsupdateprinted1&table=Customs&Printed=1&ID=" + id + appendTime();
                    $.ajax({
                        type: "POST",
                        url: _url,
                        async: false,
                        success: function (html) {
                        },
                        error: function () {
                        }
                    });
                }
                else {
                    $(this).parent().parent().parent().removeClass('printedRow');
                    var _url = "../../set.aspx?op=RunQuery&qd=customsupdateprinted1&table=Customs&Printed=0&ID=" + id + appendTime();
                    $.ajax({
                        type: "POST",
                        url: _url,
                        async: false,
                        success: function (html) {
                        },
                        error: function () {
                        }
                    });
                }
            });
            $('.GridRow,.GridAltRow,.printedRow').click(function () {
                var customsId = $(this).find('.customId').html();
                if ($(this).hasClass('printedRow')) {
                    //$(this).removeClass('printedRow');
                    //$(this).addClass('printedRowControl');
                    //$(this).addClass('selected');
                    $('.customId').each(function () {
                        if ($(this).html() == customsId) {
                            $(this).parent().parent().removeClass('printedRow');
                            $(this).parent().parent().addClass('selected');
                            $(this).parent().parent().addClass('printedRowControl');
                        }
                    });
                } else if ($(this).hasClass('printedRowControl')) {
                    //$(this).removeClass('printedRowControl');
                    //$(this).removeClass('selected');
                    //$(this).addClass('printedRow');
                    $('.customId').each(function () {
                        if ($(this).html() == customsId) {
                            $(this).parent().parent().removeClass('printedRowControl');
                            $(this).parent().parent().removeClass('selected');
                            $(this).parent().parent().addClass('printedRow');
                        }
                    });
                }
                else {
                    //$(this).toggleClass('selected');
                    $('.customId').each(function () {
                        if ($(this).html() == customsId) {
                            $(this).parent().parent().toggleClass('selected');
                        }
                    });
                }
            });
            dateSelect('.dateselect');
            $("#bar").prepend(breadcrumb({
                title: Lang.CustomsReport,
                parent: {
                    title: Lang.Customs,
                    url: 'list.aspx?table=Customs'
                }
            }));
            setClassSales();
        });
    </script>
</asp:Content>

