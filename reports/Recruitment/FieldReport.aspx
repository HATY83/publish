<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="reports_Recruitment_FieldReport, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <div class="container">
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" Text="Lang.Year" CssClass="left-aligned-label control-label col-xs-12 col-sm-4"></asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="ddlYear" runat="server" PlaceHolder="YYYY" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" Text="Lang.Month" PlaceHolder="MM" CssClass="left-aligned-label control-label col-xs-12 col-sm-4"></asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList ID="ddlMonth" runat="server" CssClass="chosen-select chosen-rtl">
                            <asp:ListItem Value="01">Lang.Farvardin</asp:ListItem>
                            <asp:ListItem Value="02">Lang.Ordibehesht</asp:ListItem>
                            <asp:ListItem Value="03">Lang.Khordad</asp:ListItem>
                            <asp:ListItem Value="04">Lang.Tir</asp:ListItem>
                            <asp:ListItem Value="05">Lang.Mordad</asp:ListItem>
                            <asp:ListItem Value="06">Lang.Shahrivar</asp:ListItem>
                            <asp:ListItem Value="07">Lang.Mehr</asp:ListItem>
                            <asp:ListItem Value="08">Lang.Aban</asp:ListItem>
                            <asp:ListItem Value="09">Lang.Azar</asp:ListItem>
                            <asp:ListItem Value="10">Lang.Dey</asp:ListItem>
                            <asp:ListItem Value="11">Lang.Bahman</asp:ListItem>
                            <asp:ListItem Value="12">Lang.Esfand</asp:ListItem>
                        </asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label Text="Lang.Personnel" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4" />
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList runat="server" ID="ddlPersonnel" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
            <%--<div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <div class="col-sm-4">&nbsp;</div>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <label class="pull-left-sm pull-left-md pull-left-lg">
                            <asp:Label runat="server" CssClass="control-label left-aligned-label padding-0-left padding-0-right" Text="Lang.SelectAll"></asp:Label>
                            <input type="checkbox" id="SelectAll" name="SelectAll" v="@SelectAll" class="ios-switch" />
                            <div class="switch"></div>
                        </label>
                    </div>
                </div>
            </div>--%>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label Text="Lang.FishDefs" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4" />
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList runat="server" ID="ddlFishDef" CssClass="chosen-select chosen-rtl" OnSelectedIndexChanged="ddlFishDef_OnSelectedIndexChanged" AutoPostBack="True"></asp:DropDownList>
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <asp:Label Text="Lang.Ward" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4" />
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:DropDownList runat="server" ID="ddlWard" CssClass="chosen-select chosen-rtl"></asp:DropDownList>
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <asp:PlaceHolder runat="server" ID="MyPlaceHolder"></asp:PlaceHolder>
        </div>
        <div class="row">
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 form-group-container">
                <div class="form-group">
                    <div class="col-xs-12 col-sm-8">
                        <input type="button" id="showReport" class="btn btn-sm btn-primary col-xs-12" value="Display" />
                    </div>
                </div>
            </div>
            <%--<div class="col-xs-12 col-sm-10 col-md-6 col-md-offset-2 form-group-container">
                
            </div>--%>
        </div>
    </div>
    <script type="text/javascript">
        document.title = Lang.FieldReport;
        $(document).ready(function () {
            $("#bar").prepend(breadcrumb({
                title: Lang.FieldReport,
                grandParent: {
                    title: Lang.MSalary,
                    url: 'menu/salary.aspx'
                },
                parent: {
                    title: Lang.SalaryReports,
                    url: 'menu/salaryreports.aspx'
                }
            }));
            setClassSalary();
        });
        $('#SelectAll').click(function () {
            var checked = this.checked;
            if (checked)
                $(this).parentsUntil('.tab_content').find(':checkbox').attr("checked", 'checked');
            else
                $(this).parentsUntil('.tab_content').find(':checkbox').attr("checked", null);
            this.checked = checked;

        });
        $('#AllFunction').click(function () {
            var checked = this.checked;
            if (checked)
                $(this).parentsUntil('.tab_content').find('.function').attr("checked", 'checked');
            else
                $(this).parentsUntil('.tab_content').find('.function').attr("checked", null);
            this.checked = checked;

        });
        $('#AllBenefit').click(function () {
            var checked = this.checked;
            if (checked)
                $(this).parentsUntil('.tab_content').find('.benefit').attr("checked", 'checked');
            else
                $(this).parentsUntil('.tab_content').find('.benefit').attr("checked", null);
            this.checked = checked;

        });
        $('#AllDeduction').click(function () {
            var checked = this.checked;
            if (checked)
                $(this).parentsUntil('.tab_content').find('.deduction').attr("checked", 'checked');
            else
                $(this).parentsUntil('.tab_content').find('.deduction').attr("checked", null);
            this.checked = checked;

        });
        $('#AllTotal').click(function () {
            var checked = this.checked;
            if (checked)
                $(this).parentsUntil('.tab_content').find('.total').attr("checked", 'checked');
            else
                $(this).parentsUntil('.tab_content').find('.total').attr("checked", null);
            this.checked = checked;

        });
        $(".selectall").html(Lang[$('.selectall').html()]);
        $("#showReport").attr('value', Lang[$('#showReport').val()]);
        $("#showReport").click(function () {
            var year = $("#<%=ddlYear.ClientID%>").val();
            var month = $("#<%=ddlMonth.ClientID%>").val();
            var personnel = $("#<%=ddlPersonnel.ClientID%>").val();
            var ward = $("#<%=ddlWard.ClientID%>").val();
            var fishdef = $("#<%=ddlFishDef.ClientID%>").val();
            var checkedFields = $(".ios-switch:checked"),
                fields = [];

            $.each(checkedFields, function () {
                fields.push($(this).attr("name"));
            });

            window.open(rootPath+Router.Generate("print-fieldreport", { params: { year: year, month: month, fishdef:fishdef, fields: fields.join('|') }, query:{personnel:personnel,ward:ward, fields:fields.join('|')} }));
        });
        $("#showReport").attr('value', Lang[$('#showReport').val()]);
    </script>
</asp:Content>

