<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="InsertPersonnelGroupMemberFromExcle, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">
    <br />
    <br />
    <div class="row">
        <asp:Panel ID="panel4" CssClass="col-xs-12 col-sm-6 form-group-container" runat="server">
            <div class="form-group">
                <asp:Label ID="Label4" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Prototype</asp:Label>
                <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                    <table class="table table-bordered">
                        <tbody>
                            <tr>
                                <th>Name</th>
                                <th>LastName</th>
                                <th>Mobile</th>
                                <th>Tel</th>
                                <th>Address</th>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </asp:Panel>
    </div>
    <br />
    <br />
    <div class="row">
        <asp:Panel ID="panelPersons" CssClass="col-xs-12 col-sm-6 form-group-container" runat="server">
            <div class="form-group">
                <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.PersonnelGroup</asp:Label>
                <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                    <asp:DropDownList ID="mPersonGroups" runat="server" CssClass="chosen-select chosen-rtl" />
                </div>
            </div>
        </asp:Panel>
    </div>
    <br />
    <div class="row">
        <asp:Panel ID="panel1" CssClass="col-xs-12 col-sm-6 form-group-container" runat="server">
            <div class="form-group">
                <asp:Label ID="Label2" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.DoUpload</asp:Label>
                <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                    <asp:FileUpload ID="FileUpload1" runat="server" />
                </div>
            </div>
        </asp:Panel>
    </div>
    <br />
    <div class="row">
        <asp:Panel ID="panel2" CssClass="col-xs-12 col-sm-6 form-group-container" runat="server">
            <div class="form-group">
                <asp:Label ID="Label1" runat="server" CssClass="control-label col-xs-12 col-one-sixth-aligned"></asp:Label>
                <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                    <asp:Button ID="btnUpload" runat="server" OnClick="btnUpload_Click" Text="Lang.Upload" />
                </div>
            </div>
        </asp:Panel>
    </div>
    <br />
    <div class="row">
        <asp:Panel ID="panel3" CssClass="col-xs-12 col-sm-6 form-group-container" runat="server">
            <div class="form-group">
                <asp:Label ID="Label3" runat="server" CssClass="control-label col-xs-12 col-one-sixth-aligned"></asp:Label>
                <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                    <asp:Label ID="Msg" runat="server" CssClass="control-label col-xs-12"></asp:Label>
                </div>
            </div>
        </asp:Panel>
    </div>
    <script>
        $(function () {
            $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
                makeChosen();
            });
        });
    </script>
</asp:Content>
