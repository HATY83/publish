<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="reports_accounting_InsuranceReport, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<%@ Register Src="~/controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc1" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <div class="well callout padding-5">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" AssociatedControlID="mFromDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-4 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mex" runat="server" TargetControlID="mFromDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                    <div class="col-xs-12 col-sm-2 form-col-without-padding">
                        <asp:TextBox ID="FromTime" Text="00:00" runat="server" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label3" runat="server" AssociatedControlID="mToDate" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-4 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateselect form-control input-sm"></asp:TextBox>
                        <cc1:MaskedEditExtender ID="mee1" runat="server" TargetControlID="mToDate" Mask="9999/99/99"
                            MessageValidatorTip="true" OnFocusCssClass="MaskedEditFocus" OnInvalidCssClass="MaskedEditError"
                            MaskType="None" ClearMaskOnLostFocus="false" DisplayMoney="None" AcceptNegative="None" ErrorTooltipEnabled="True" />
                    </div>
                    <div class="col-xs-12 col-sm-2 form-col-without-padding">
                        <asp:TextBox ID="ToTime" runat="server" Text="23:59" CssClass="form-control input-sm"></asp:TextBox>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label8" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Insurance</asp:Label>
                    <div class="col-xs-12 col-sm-6 form-col-without-padding">
                        <asp:DropDownList ID="mInsurance" runat="server" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.SecondInsuranceTypeName</asp:Label>
                    <div class="col-xs-12 col-sm-6 form-col-without-padding">
                        <asp:DropDownList ID="mSecondInsurance" runat="server" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
        </div>
        <div class="row margin-5-top">
            <div class="col-md-8 col-lg-2 visible-md visible-lg">&nbsp;</div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-10 form-group-container form-col-without-padding">
                <div class="col-xs-12 col-sm-2">
                    <asp:Button ID="doShow" runat="server" Text="Lang.Show" CssClass="btn btn-xs btn-primary btn-block doShow" OnClick="doShow_Click" />
                </div>
                <div class="col-xs-12 col-sm-2">
                    <asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-xs btn-primary btn-block" OnClick="doExcel_Click" Enabled="false" />
                </div>
                <div class="col-xs-12 col-sm-2">
                    <input type="button" id="print" class="btn btn-xs btn-dark-blue btn-block" style="height: 30px" value="" />
                </div>
                <div class="col-xs-12 col-sm-2">
                    <asp:Button ID="doCreateNOS" runat="server" Text="Lang.CreateNOSFile" CssClass="btn btn-xs btn-info btn-block" OnClick="doCreateNOS_Click" />
                </div>
                <div class="col-xs-12 col-sm-2">
                    <input type="button" id="RequsetPaymentFromInsurance" style="height: 30px" class="btn btn-primary" />
                </div>
                <div class="col-xs-12 col-sm-2">
                    <input type="button" id="DrugstoreReceipt" style="height: 30px" class="btn btn-primary" />
                </div>
            </div>
        </div>
    </div>
    <div class="col-xs-12">
        <asp:Label runat="server" ID="msg" CssClass="label-30 alert alert-danger block padding-0 padding-5-right" EnableViewState="False" Visible="False" />
    </div>
    <asp:Panel ID="InsurancePanel" runat="server" Visible="false">
        <JP:MiniHeader runat="server" Text="Lang.InsuranceReport" ID="InsuranceGridTitle" />
        <div class="row">
            <div class="col-xs-12" id="grid-view-container">
                <asp:GridView ID="InsuranceGrid" AutoGenerateColumns="False" CssClass="ScrollPanelCartable Grid table table-bordered table-condensed zebra"
                    Scrolling="Vertical" runat="server" ShowFooter="true" BorderStyle="None" OnRowDataBound="InsuranceGrid_RowDataBound" GridLines="Both" EmptyDataText=""
                    AllowSorting="true" OnSorting="InsuranceGrid_Sorting">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.Row">
                            <ItemTemplate>
                                <%# Container.DataItemIndex + 1 %>
                            </ItemTemplate>
                            <ItemStyle CssClass="row-cell"></ItemStyle>
                            <HeaderStyle CssClass="row-cell"></HeaderStyle>
                            <FooterTemplate>
                                <asp:Label ID="TotalPrescriptionNumber" CssClass="totalprescriptionnumber hidden" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="InsuranceName" HeaderText="Lang.InsuranceName" ItemStyle-HorizontalAlign="Center" SortExpression="InsuranceName" />
                        <asp:BoundField DataField="NoSerial" HeaderText="Lang.Code Lang.PreScription" ItemStyle-HorizontalAlign="Center" SortExpression="NoSerial" />
                        <asp:BoundField DataField="FactorDate" HeaderText="Lang.Date Lang.PreScription" ItemStyle-CssClass="tl align-center" SortExpression="FactorDate" />
                        <asp:BoundField DataField="BookletSerial" HeaderText="Lang.BookletSerial" ItemStyle-CssClass="tl align-center" SortExpression="BookletSerial" />
                        <asp:BoundField DataField="DoctorNo" HeaderText="Lang.DoctorNo" ItemStyle-CssClass="tl align-center" SortExpression="DoctorNo" />
                        <asp:BoundField DataField="DoctorName" HeaderText="Lang.DoctorName" ItemStyle-CssClass="tl align-center" SortExpression="DoctorName" />
                        <asp:TemplateField HeaderText="Lang.InsuranceContribution" SortExpression="InsuranceContribution">
                            <ItemTemplate>
                                <asp:Label ID="InsuranceContribution" runat="server" Text='<%#Eval("InsuranceContribution") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalInsuranceContribution" CssClass="totalinsurancecontribution" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.SecondInsuranceTypeName" SortExpression="SecondInsuranceContribution">
                            <ItemTemplate>
                                <asp:Label ID="SecondInsuranceContribution" runat="server" Text='<%#Eval("SecondInsuranceContribution") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalSecondInsuranceContribution" CssClass="totalsecondinsurancecontribution" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.PatientContribution" SortExpression="PatientContribution">
                            <ItemTemplate>
                                <asp:Label ID="PatientContribution" runat="server" Text='<%#Eval("PatientContribution") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalPatientContribution" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:TemplateField HeaderText="Lang.TotalS" SortExpression="Total">
                            <ItemTemplate>
                                <asp:Label ID="Total" runat="server" Text='<%#Eval("Total") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalTotal" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <asp:BoundField DataField="PatientName" HeaderText="Lang.PatientName" ItemStyle-CssClass="tl align-center" SortExpression="PatientName" />
                        <asp:BoundField DataField="PatientNationalCode" HeaderText="Lang.NationalCode" ItemStyle-CssClass="tl align-center" SortExpression="PatientNationalCode" />
                        <asp:BoundField DataField="DoctorSpecialty" HeaderText="Lang.Specialty" ItemStyle-CssClass="tl align-center" SortExpression="DoctorSpecialty" />
                        <asp:TemplateField HeaderText="Lang.PharmacyDue Lang.Insurance" SortExpression="TechnicalRightInsurance">
                            <ItemTemplate>
                                <asp:Label ID="TechnicalRightInsurance" runat="server" Text='<%#Eval("TechnicalRightInsurance") %>' />
                            </ItemTemplate>
                            <FooterTemplate>
                                <asp:Label ID="TotalTechnicalRightInsurance" runat="server" Text="Lang.Sum" />
                            </FooterTemplate>
                        </asp:TemplateField>
                        <%--                        <asp:TemplateField>
                            <ItemTemplate>
                                <asp:LinkButton ID="lnkdelete" runat="server" CommandName="Delete">Delete</asp:LinkButton>
                            </ItemTemplate>
                        </asp:TemplateField>--%>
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
                var head = Lang.InsuranceReport;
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
            //$('.monetary').keyup(function () {
            //    $(this).val(numberWithCommas(stripCommas($(this).val())));
            //});

            $('#RequsetPaymentFromInsurance').attr('value', Lang.RequsetPaymentFromInsurance);
            $('#RequsetPaymentFromInsurance').click(function () {
                var insuranceName = '';
                var fromDate = '';
                debugger;
                var insuranceID = parseInt($('#<%=mInsurance.ClientID %>').val()) || -1;
                var secondInsuranceID = parseInt($('#<%=mSecondInsurance.ClientID %>').val()) || -1;
                var totalInsuranceContribution;
                var totalPrescriptionNumber;
                if (insuranceID <= 0 && secondInsuranceID <= 0) {
                    Growl.Warn(Lang.SelectAtleastOneInsurance, 2500);
                    return;
                }
                if (secondInsuranceID > 0) {
                    insuranceName = $('#<%=mSecondInsurance.ClientID %> option:selected').text();
                    insuranceName = insuranceName.substr(insuranceName.indexOf(' ') + 1);
                } else {
                    insuranceName = $('#<%=mInsurance.ClientID %> option:selected').text();
                    insuranceName = insuranceName.substr(insuranceName.indexOf(' ') + 1);
                }
                try {
                    if (secondInsuranceID > 0)
                        totalInsuranceContribution = $('.totalsecondinsurancecontribution').html().replace(/\,/g, "");
                    else
                        totalInsuranceContribution = $('.totalinsurancecontribution').html().replace(/\,/g, "");
                    totalPrescriptionNumber = $('.totalprescriptionnumber').html();
                } catch (err) {
                    Growl.Warn(Lang.ListIsEmpty, 2500);
                    return;
                }
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    fromDate = $("#<%=mFromDate.ClientID %>").val().replace(/\//g, "");
                }
                window.open(rootPath + Router.Generate("print-insurancereport", {
                    params: {
                        insurancename: insuranceName, fromdate: fromDate, totalinsurancecontribution: totalInsuranceContribution
                        , totalprescriptionnumber: totalPrescriptionNumber
                    }, query: { print: "true", report: "requsetpaymentfrominsurance" }
                }));
                //window.open(rootPath + Router.Generate("print-distreport", { params: { id: 2, title: "sda" }, query: { print: "true" } }));


            });

            $('#DrugstoreReceipt').attr('value', Lang.DrugStoreReceipt);
            $('#DrugstoreReceipt').click(function () {
                var insuranceName = '';
                var startDate = '';
                var endDate = '';
                var fromTime = '';
                var toTime = '';
                var insuranceID = parseInt($('#<%=mInsurance.ClientID %>').val()) || -1;
                var secondInsuranceID = parseInt($('#<%=mSecondInsurance.ClientID %>').val()) || -1;
                if (insuranceID <= 0 && secondInsuranceID <= 0) {
                    Growl.Warn(Lang.SelectAtleastOneInsurance, 2500);
                    return;
                }
                try {
                    var totalInsuranceContribution = $('.totalinsurancecontribution').html().replace(/\,/g, "");
                    var totalPrescriptionNumber = $('.totalprescriptionnumber').html();
                } catch (err) {
                    Growl.Warn(Lang.ListIsEmpty, 2500);
                    return;
                }
                if (insuranceID > 0) {
                    insuranceName = $('#<%=mInsurance.ClientID %> option:selected').text();
                    insuranceName = insuranceName.substr(insuranceName.indexOf(' ') + 1);
                } else {
                    insuranceName = $('#<%=mSecondInsurance.ClientID %> option:selected').text();
                    insuranceName = insuranceName.substr(insuranceName.indexOf(' ') + 1);
                }
                if ($("#<%=mFromDate.ClientID %>").val() != '') {
                    startDate = $("#<%=mFromDate.ClientID %>").val().replace(/\//g, "");
                }
                if ($("#<%=mToDate.ClientID %>").val() != '') {
                    endDate = $("#<%=mToDate.ClientID %>").val().replace(/\//g, "");
                }
                if ($("#<%=FromTime.ClientID %>").val() != '') {
                    fromTime = $("#<%=FromTime.ClientID %>").val().replace(":","_");
                }
                if ($("#<%=ToTime.ClientID %>").val() != '') {
                    toTime = $("#<%=ToTime.ClientID %>").val().replace(":", "_");
                }
                window.open(rootPath + Router.Generate("print-drugstorereceipt", {
                    params: {
                        startdate: startDate, enddate: endDate, fromtime: fromTime, totime: toTime, insuranceid: insuranceID
                        , secondinsuranceid: secondInsuranceID, insurancename: insuranceName
                    }, query: { print: "true", report: "drugstorereceipt" }
                }));
                //window.open(rootPath + Router.Generate("print-distreport", { params: { id: 2, title: "sda" }, query: { print: "true" } }));


            });

            $("#bar").prepend(breadcrumb({
                title: Lang.InsuranceReport,
                parent: {
                    title: Lang.DrugStore,
                    url: 'menu/drug.aspx'
                }
            }));
            setClassReports();
            $('#<%=ToTime.ClientID %>, #<%=FromTime.ClientID %>').timeEntry(
                { spinnerImage: '', spinnerSize: [20, 20, 0] }); //برای نمایش آیکون مربوط به ساعت
        });
    </script>
</asp:Content>

