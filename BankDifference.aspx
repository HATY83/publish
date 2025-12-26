<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="BankDifference, accounting" %>

<%@ Register Src="controls/ReportSetting.ascx" TagName="ReportSetting" TagPrefix="uc2" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>

    <asp:Label runat="server" ID="mMsg" CssClass="alert block" Visible="False" EnableViewState="False"></asp:Label><br />
    <asp:Label runat="server" Text="Lang.ChooseFile" CssClass="dashed-bottom padding-10-bottom margin-10-bottom yekan-family block"></asp:Label>
    <asp:FileUpload runat="server" ID="mFileUpload" CssClass="fileupload" /><asp:Label runat="server" ID="mFileName"></asp:Label><br />
    <asp:Button runat="server" ID="doUpload" Text="Lang.Upload" OnClick="doUpload_Click" CssClass="btn btn-sm btn-primary" />
    <br />
    <asp:Panel runat="server" ID="mDetail" Visible="false">
        <div class="SettingRow">
            <uc2:ReportSetting ID="mReportSetting" runat="server" />
        </div>
        <asp:Label runat="server" ID="mHeaders" Visible="false"></asp:Label>
        <asp:Label runat="server" Text="Lang.Preview"></asp:Label>:
        <asp:Label runat="server" ID="mPreview"></asp:Label><br />
        <asp:CheckBox runat="server" ID="mHeaderRow1" Text="Lang.HeaderRow1" Checked="true" /><br />
        <asp:CheckBox runat="server" ID="mReverseRows" Text="Lang.ReverseRows" Checked="true" /><br />
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="control-label col-xs-12 col-sm-2 col-md-1" Text="Lang.BankTopic"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mBankTopicName" CssClass="BankTopicName form-control input-sm" />
                    <asp:HiddenField runat="server" ID="mBankTopicCode" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="control-label col-xs-12 col-sm-2 col-md-1" Text="Lang.RemainCol"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mRemainIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="control-label col-xs-12 col-sm-2 col-md-1" Text="Lang.DateCol"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mDateIndex" CssClass="form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="control-label col-xs-12 col-sm-2 col-md-1" Text="Lang.StartDate"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mStartDate" CssClass="dateSelect form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12 form-group-container col-without-padding">
            <div class="form-group">
                <asp:Label runat="server" class="control-label col-xs-12 col-sm-2 col-md-1" Text="Lang.EndDate"></asp:Label>
                <div class="col-xs-12 col-sm-4 col-md-2 form-col-without-padding">
                    <asp:TextBox runat="server" ID="mEndDate" CssClass="dateSelect form-control input-sm" />
                </div>
            </div>
        </div>
        <div class="col-xs-12">
            <asp:Button runat="server" ID="doCompare" Text="Lang.StartProcess" OnClick="doCompare_Click" CssClass="btn btn-success"/>
        </div>
        <asp:PlaceHolder runat="server" ID="mResult"></asp:PlaceHolder>
    </asp:Panel>
    <script>
        $(function () {
            checkLevel(2);
            setClassBank();
            dateSelect('.dateSelect');

            autoComplete('Trees', 'treesauto', '.BankTopicName', '#mBankTopicCode', function (event, data, formatted, textInput, hiddenInput) {
                if (data) {
                    // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, TopicTitle
                    var hasChild = data[5] != '' && data[5]!="False";
                    if (hasChild) {
                        $(event.target).next().val('');
                        alert(Lang.HasChild);
                    }
                    else {
                        $(event.target).next().val(data[0]);
                    }
                }
            }, formatTreePath, function (data) { return data[8]; });

            $("#bar").prepend(breadcrumb({
                title: Lang.BankDifference,
                parent: {
                    title: Lang.BankAndCheck,
                    url: 'menu/bank.aspx'
                }
            }));
        });
    </script>
</asp:Content>



