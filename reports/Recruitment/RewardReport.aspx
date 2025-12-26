<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="reports_Recruitment_RewardReport, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    <div id="bar">
    </div>

    <div class="row">
        <div class="col-xs-12 col-sm-6 col-md-4 col-md-offset-3 form-group-container">
            <div class="form-group">
                <asp:Label runat="server" Text="Lang.Year" CssClass="left-aligned-label control-label col-xs-12 col-sm-4"></asp:Label>
                <div class="col-xs-12 col-sm-8">
                    <asp:DropDownList ID="ddlYear" runat="server" PlaceHolder="YYYY" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-md-offset-3 form-group-container">
            <div class="form-group">
                <asp:Label runat="server" Text="Lang.Personnel" CssClass="left-aligned-label control-label col-xs-12 col-sm-4"></asp:Label>
                <div class="col-xs-12 col-sm-8">
                    <asp:DropDownList runat="server" ID="ddlPersonnel" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-md-offset-3 form-group-container">
            <div class="form-group">
                <div class="col-xs-12 col-sm-4">&nbsp;</div>
                <div class="col-xs-12 col-sm-8">
                    <div class="col-xs-12 col-without-padding">
                        <input type="button" id="PrintReward" name="PrintReward" value="PrintReward" class="btn btn-primary btn-sm btn-block" />
                    </div>
                </div>
            </div>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-4 col-md-offset-3 form-group-container">
            <asp:Label ID="mMessage" runat="server" Text="" Visible="false"></asp:Label>
        </div>
    </div>
    <script type="text/javascript">
        document.title = Lang.RewardReport;
        dateSelect('.dateSelect');
        $("#PrintReward").click(function () {
            var year = $("#<%=ddlYear.ClientID%>").val();
            var personnel = $("#<%=ddlPersonnel.ClientID%>").val();
            popup(rootPath+Router.Generate("print-reward", { query: { year: year, personnel: personnel, print: "true" } }));
            return false;
        });
        $(document).ready(function() {
            $("#bar").prepend(breadcrumb({
                title: Lang.RewardReport, grandParent: {
                    title: Lang.MSalary,
                    url: 'menu/salary.aspx'
                },
                parent: {
                    title: Lang.SalaryReports,
                    url: 'menu/salaryreports.aspx'
                }
            }));
            setClassSalary();
            $("#PrintReward").attr('value', Lang[$('#PrintReward').val()]);
        });
    </script>
</asp:Content>

