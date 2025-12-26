<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="CloseTopics, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div id="bar">
    </div>
    <div class="row margin-5" id="Tabs">
        <ul class="nav nav-tabs">
            <li class="active" id="CloseAllTopicsTab"><a data-toggle="tab" href="#CloseAllTopics">
                <asp:Label runat="server">Lang.CloseAllTopics</asp:Label></a></li>
            <li id="CloseATopicTab"><a data-toggle="tab" href="#CloseATopic">
                <asp:Label ID="Label10" runat="server">Lang.CloseATopic</asp:Label></a></li>
        </ul>
        <div class="tab-content">
            <div id="CloseAllTopics" class="tab-pane fade in active">
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container margin-10-top">
                    <div class="form-group">
                        <label class="control-label col-xs-12 col-sm-4">&nbsp;</label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:Label runat="server" ID="msg" CssClass="alert block" Visible="False" EnableViewState="False" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.TheTotalValueOfStock</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TheTotalValueOfStock" CssClass="TheTotalValueOfStock form-control input-sm"></asp:TextBox>
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ChooseProfit</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="mProfitName" CssClass="ProfitName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mProfitID" class="ProfitID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ChooseCapital</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="mCapitalName" CssClass="CapitalName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mCapitalID" class="CapitalID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container" id="mOpeningBalanceNameDiv" runat="server" visible="False">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ChooseOpeningBalance</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="mOpeningBalanceName" CssClass="OpeningBalanceName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mOpeningBalanceID" class="OpeningBalanceID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ChooseClosingBalance</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="mClosingBalanceName" CssClass="ClosingBalanceName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mClosingBalanceID" class="ClosingBalanceID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container" id="mNewFinanceYearNameDiv" runat="server" visible="False">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ChooseYear</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:DropDownList runat="server" ID="mNewFinanceYearName" CssClass="mNewFinanceYearName chosen-select chosen-rtl"></asp:DropDownList>
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container margin-10-top">
                    <div class="form-group">
                        <label class="control-label col-xs-12 col-sm-4">&nbsp;</label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:Button runat="server" ID="doStart" Text="Lang.DoStart" Visible="false" OnClick="doStart_Click" CssClass="btn btn-primary btn-sm" />
                        </div>
                    </div>
                </div>
            </div>
            <div id="CloseATopic" class="tab-pane fade">
                 <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container margin-10-top">
                    <div class="form-group">
                        <label class="control-label col-xs-12 col-sm-4">&nbsp;</label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:Label runat="server" ID="msg2" CssClass="alert block massge2" Visible="False" EnableViewState="False" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.SourceTopic</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox2" CssClass="SourceTopicName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mSourceTopicID" class="SourceTopicID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Person</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox4" CssClass="PersonnelName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mPersonnelID" class="PersonnelID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Project</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox1" CssClass="WardName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mWardID" class="WardID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Equipment</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox5" CssClass="EquipmentName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mEquipmentID" class="EquipmentID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container hidden">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.Asset</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox6" CssClass="AssetName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mAssetID" class="AssetID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container hidden">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.CostCenter</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox7" CssClass="CostCenterName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mCostCenterID" class="CostCenterID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.DestinationTopic</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="TextBox3" CssClass="DestinationTopicName form-control input-sm"></asp:TextBox>
                            <input type='hidden' runat="server" id="mDestinationTopicID" class="DestinationTopicID" />
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.DesiredDocNo</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:TextBox runat="server" ID="mDesiredDocNo" CssClass="DesiredDocNo form-control input-sm"></asp:TextBox>
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-6 col-md-offset-2 form-group-container">
                    <div class="form-group">
                        <asp:Label runat="server" AssociatedControlID="mInsertLableInDestination" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.InsertLableInDestination</asp:Label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:CheckBox runat="server" ID="mInsertLableInDestination"></asp:CheckBox>
                        </div>
                    </div>
                </div>
                <div class="col-xs-12 col-sm-10 col-md-8 col-md-offset-1 form-group-container margin-10-top">
                    <div class="form-group">
                        <label class="control-label col-xs-12 col-sm-4">&nbsp;</label>
                        <div class="col-xs-12 col-sm-8">
                            <asp:Button runat="server" ID="DoStartCloseTopic" Text="Lang.DoStart"  OnClick="doStartCloseTopic_Click" CssClass="btn btn-primary btn-sm" />                            
                            <asp:Button runat="server" ID="CheckTopicAndService" Text="Lang.DoStart" OnClick="checkTopicAndService_Click" CssClass="hidden checktopicandservice btn-primary btn-sm" />
                            <input runat="server" value="1" type="hidden" ID="CheckTopicAndServiceFlag" class="checktopicandserviceflag" />
                        </div>
                    </div>
                </div>
             </div>
        </div>
    </div>
    <script type="text/javascript">
        $(document).ready(function () {
            if (toInt($('.checktopicandserviceflag').val(), 0) == 1) {
                Growl.Warn(Lang.CheckTopicAndServiceMsg1, 30000);
                $('.checktopicandservice').click();
            }
            if ($('.massge2').text().length > 0) {
                $('#CloseAllTopicsTab').removeClass('active');
                $('#CloseAllTopics').removeClass('active in');
                $('#CloseATopicTab').addClass('active');
                $('#CloseATopic').addClass('active in');
            }
            setClassManager();
            //autoComplete('FinanceYear', 'enumauto1', '.NewFinanceYearName', '.NewFinanceYearID', null, null, null);
            autoComplete('Trees', 'treesauto', '.OpeningBalanceName', '.OpeningBalanceID', null);
            autoComplete('Trees', 'treesauto', '.ProfitName', '.ProfitID', null);
            autoComplete('Trees', 'treesauto', '.CapitalName', '.CapitalID', null);
            autoComplete('Trees', 'treesauto', '.ClosingBalanceName', '.ClosingBalanceID', null);
            autoComplete('Trees', 'treesallauto', '.SourceTopicName', '.SourceTopicID', null);
            autoComplete('Trees', 'treesallauto', '.DestinationTopicName', '.DestinationTopicID', null);
            autoCompleteNew({
                table: 'Personnel', qd: 'personnelselectauto', textInput: ".PersonnelName", hiddenInput: ".PersonnelID"
               , formatItem: function (data, i, n, value) {
                   $('#PersonnelID').val('');
                   return formatPersonnelItem(data);
               }, allowNull: false, above: false
            });
            autoComplete('Ward', 'wardchildsauto', '.WardName', '.WardID', null, null
            , function (data, value) {
                return data[1]; //3
            }, null, null, null, false);
            autoComplete('Equipment', 'equipmentchildsauto', '.EquipmentName', '.EquipmentID', null, null
                , function (data, value) {
                    return data[1]; // 3
                }, null, null, null, false);
            autoComplete('Asset', 'assetauto', '.AssetName', '.AssetID', null, null
            , function (data, value) {
                return data[1]; // 3
            }, null, null, null, false);
            autoComplete('CostCenter', 'costcenterchildsauto', '.CostCenterName', '.CostCenterID', null, null
                , function (data, value) {
                    return data[1]; // 3
                }, null, null, null, false);

            $('#<%= TheTotalValueOfStock.ClientID %>').keyup(function () {
                $('#<%= TheTotalValueOfStock.ClientID %>').val(numberWithCommasAllowDP(stripCommas($('#<%= TheTotalValueOfStock.ClientID %>').val())));
            });

            $('#<%= doStart.ClientID %>').click(function () {
                $('#<%= TheTotalValueOfStock.ClientID %>').val($('#<%= TheTotalValueOfStock.ClientID %>').val().replace(/\,/g, ''));
                return confirm(Lang.ConfirmCloseTopics);
            });

            $("#bar").prepend(breadcrumb({
                title: Lang.CloseTopics,
                parent: {
                    title: Lang.MManagement,
                    url: "menu/admin.aspx"
                }
            }));
        });
    </script>
</asp:Content>

