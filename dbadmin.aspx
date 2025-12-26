<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="dbadmin, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
    <style>
        .dbadmin-page {
            max-width: 1200px;
            margin: 0 auto;
            padding: 16px 12px 32px;
        }
        .dbadmin-section {
            background: linear-gradient(135deg, #1d1f2b 0%, #131521 60%, #0f111a 100%);
            border: 1px solid rgba(255, 215, 128, 0.25);
            border-radius: 18px;
            padding: 18px 18px 12px;
            margin-bottom: 18px;
            position: relative;
            overflow: hidden;
        }
        .dbadmin-section::after {
            content: "";
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at 90% 10%, rgba(255, 201, 91, 0.16), transparent 35%),
                        radial-gradient(circle at 10% 90%, rgba(255, 255, 255, 0.05), transparent 32%);
            pointer-events: none;
        }
        .dbadmin-section .section-title {
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 800;
            color: #f4d06f;
            margin-bottom: 12px;
            letter-spacing: -0.3px;
        }
        .dbadmin-section .section-title .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: linear-gradient(135deg, #f6d365, #fda085);
            box-shadow: 0 0 0 6px rgba(255, 205, 120, 0.2);
        }
        .admin-actions .btn,
        .upload-actions .btn,
        .backup-actions .btn {
            border: none;
            border-radius: 12px;
            font-weight: 700;
            padding: 10px 14px;
            margin-bottom: 10px;
            transition: transform 0.12s ease, box-shadow 0.15s ease, filter 0.2s ease;
        }
        .admin-actions .btn i,
        .upload-actions .btn i,
        .backup-actions .btn i {
            margin-left: 6px;
        }
        .admin-actions .btn.btn-primary,
        .upload-actions .btn.btn-primary,
        .backup-actions .btn.btn-primary {
            background: linear-gradient(135deg, #c89225, #f6d585);
            color: #1d1a13;
        }
        .admin-actions .btn.btn-success,
        .upload-actions .btn.btn-success {
            background: linear-gradient(135deg, #1fbe8c, #6ef0c2);
            color: #0b1c17;
        }
        .admin-actions .btn:hover,
        .upload-actions .btn:hover,
        .backup-actions .btn:hover {
            transform: translateY(-2px);
            filter: brightness(1.03);
        }
        .admin-actions .btn:active,
        .upload-actions .btn:active,
        .backup-actions .btn:active {
            transform: translateY(0);
        }
        .upload-row .fileupload {
            width: 100%;
            border: 1px dashed rgba(244, 208, 111, 0.6);
            background: rgba(255, 255, 255, 0.04);
            color: #f8f7f4;
            padding: 10px;
            border-radius: 10px;
        }
        .upload-row label {
            color: #d9d9e6;
            font-weight: 600;
        }
        .status-label {
            border-radius: 10px;
            border: 1px solid rgba(255, 215, 128, 0.35);
            background: rgba(255, 215, 128, 0.08);
            color: #f6e6c2;
        }
        .db-grid .table {
            background: rgba(17, 19, 28, 0.7);
            color: #f7f7fb;
            border-radius: 12px;
            overflow: hidden;
        }
        .db-grid .table > tbody > tr > th,
        .db-grid .table > thead > tr > th {
            background: linear-gradient(135deg, #2c2f3c, #232634);
            color: #f7d486;
            border-color: rgba(255, 215, 128, 0.25);
        }
        .db-grid .table > tbody > tr:nth-child(even) {
            background: rgba(255, 255, 255, 0.02);
        }
        .db-grid .table > tbody > tr:hover {
            background: rgba(255, 215, 128, 0.08);
        }
        .backup-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 6px 0 12px;
        }
        .loader-gif {
            position: fixed;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(13, 13, 19, 0.65);
            z-index: 9;
        }
        .loader-gif img {
            width: 72px;
            height: 72px;
        }
        @media (max-width: 767px) {
            .dbadmin-section { padding: 16px 12px; }
            .admin-actions .btn,
            .upload-actions .btn,
            .backup-actions .btn { width: 100%; }
            .upload-row label { margin-bottom: 6px; display: inline-block; }
        }
        /* ۱. اصلاح ظاهر اینپوت‌های شرح و متن‌های سفید */
/* این کد باعث می‌شود متن داخل اینپوت‌ها و توضیحاتشان کاملاً خوانا شود */
.dbadmin-section input[type="text"], 
.dbadmin-section input[type="password"],
.dbadmin-section textarea {
    background-color: rgba(255, 255, 255, 0.1) !important; /* پس‌زمینه نیمه‌شفاف تیره */
    color: #fff !important; /* رنگ متن سفید */
    border: 1px solid rgba(255, 215, 128, 0.4) !important; /* لبه‌های طلایی ملایم */
    padding: 8px;
    border-radius: 8px;
}

/* اصلاح رنگ لیبل‌ها و توضیحات کنار اینپوت‌ها */
.dbadmin-section label, 
.dbadmin-section .description-text { 
    color: #ffd780 !important; /* رنگ طلایی برای خوانایی در تم تاریک */
    margin-bottom: 5px;
    display: inline-block;
}

/* ۲. محدود کردن ارتفاع لیست فایل‌های پشتیبان و ایجاد اسکرول */
/* این قسمت باعث می‌شود اگر بیشتر از ۴ یا ۵ آیتم داشتید، جدول بیرون نزند */
.backups-list-container {
    max-height: 280px; /* ارتفاع تقریبی برای ۴ تا ۵ ردیف */
    overflow-y: auto; /* فعال کردن اسکرول عمودی */
    overflow-x: hidden;
    padding-right: 5px;
    margin-top: 15px;
    border: 1px solid rgba(255, 215, 128, 0.2);
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.2);
}

/* زیباسازی اسکرول‌بار (Scrollbar) برای اینکه با تم تاریک شما همخوانی داشته باشد */
.backups-list-container::-webkit-scrollbar {
    width: 6px;
}
.backups-list-container::-webkit-scrollbar-thumb {
    background: #ffd780; 
    border-radius: 10px;
}
.backups-list-container::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
}
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <div class="loader-gif position-relative">
        <img src="img/spinner.gif" />
    </div>
    <div class="dbadmin-page">
        <div class="row">
            <div class="col-xs-12">
                <JP:PageHeader runat="server" Text="Lang.BackupPage" />
            </div>
        </div>

        <div class="dbadmin-section">
            <div class="section-title">
                <span class="dot"></span>
                <asp:Label runat="server">Lang.DBAdministration</asp:Label>
            </div>
            <div class="row admin-actions">
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doBackup" Text='Lang.DoBackup' OnClick="doBackup_Click" CssClass="btn btn-sm btn-primary btn-block">
                        <i class="fa fa-floppy-o"></i>
                        <asp:Label runat="server">Lang.DoBackup</asp:Label>
                    </asp:LinkButton>
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doReloadStructure" OnClick="doReloadStructure_Click" CssClass="btn btn-sm btn-primary btn-block">
                        <i class="fa fa-bullhorn"></i>
                        <asp:Label runat="server">Lang.DoReloadStructure</asp:Label>
                    </asp:LinkButton>
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doUpdateDB" OnClick="doUpdateDB_Click" CssClass="btn btn-sm btn-primary btn-block update-db-button">
                        <i class="fa fa-database"></i>
                        <asp:Label runat="server">Lang.DoUpdateDB</asp:Label>
                    </asp:LinkButton>
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doFixYK" OnClick="doFixYK_Click" CssClass="btn btn-sm btn-primary btn-block">
                        <i class="fa fa-database"></i>
                        <asp:Label runat="server">Lang.FixYK</asp:Label>
                    </asp:LinkButton>
                </div>
            </div>
        </div>

        <div class="dbadmin-section">
            <div class="section-title">
                <span class="dot"></span>
                <asp:Label runat="server">Lang.AppAdministration</asp:Label>
            </div>
            <div class="row admin-actions">
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doUpdateSoftware" Text='Lang.DoUpdateSoftware' OnClick="doUpdateSoftware_Click" CssClass="btn btn-sm btn-success btn-block update-software-button">
                        <i class="fa fa-refresh"></i>
                        <asp:Label runat="server">Lang.DoUpdateSoftware</asp:Label>
                    </asp:LinkButton>
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doUpdateDatabseAutomatic" Text='' OnClick="doUpdateDatabseAutomatic_Click" CssClass="btn btn-sm btn-success btn-block hidden">
                        <asp:HiddenField ID="UnupdatedDatabases" runat="server" />
                    </asp:LinkButton>
                </div>
                <div class="col-xs-12 col-sm-3">
                    <asp:LinkButton runat="server" ID="doUpdateSoftwareAutomatic" Text='' OnClick="doUpdateSoftwareAutomatic_Click" CssClass="btn btn-sm btn-success btn-block hidden">
                    </asp:LinkButton>
                </div>
            </div>
        </div>

        <div class="dbadmin-section">
            <div class="section-title">
                <span class="dot"></span>
                <asp:Label runat="server">Lang.UploadBackup</asp:Label>
            </div>
            <div class="row upload-row">
                <asp:Label runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-2 label-30 padding-0-left">
                    Lang.ChooseBackupFile
                </asp:Label>
                <div class="col-xs-12 col-lg-4 padding-0-left">
                    <asp:FileUpload runat="server" ID="mFile" CssClass="fileupload" />
                </div>
                <div class="col-xs-12 col-lg-2 upload-actions">
                    <asp:LinkButton runat="server" ID="doUpload" OnClick="doUpload_Click" CssClass="btn btn-sm btn-primary btn-block">
                        <i class="fa fa-upload"></i>
                        <asp:Label runat="server">Lang.DoUpload</asp:Label>
                    </asp:LinkButton>
                </div>
                <div class="col-xs-12 col-lg-4">
                    <asp:Label runat="server" ID="lblUploadMessage" CssClass="label-30 alert block padding-0 padding-5-right status-label" EnableViewState="False">
                    </asp:Label>
                </div>
            </div>
            <div class="col-xs-12 margin-10-top">
                <asp:Label runat="server" ID="msg" CssClass="label-30 alert block padding-0 padding-5-right status-label" EnableViewState="False" Visible="False" />
            </div>
        </div>

        <div class="dbadmin-section">
            <div class="section-title">
                <span class="dot"></span>
                <asp:Label CssClass="yekan-family" runat="server">Lang.AvBackupFiles</asp:Label>
            </div>
            <div class="backup-actions">
                <a class="btn btn-xs btn-primary" id="BackupsSelectAll">
                    <i class="fa fa-check"></i>
                    <asp:Label runat="server" Text="Lang.SelectAll"></asp:Label>
                </a>
                <a class="btn btn-xs btn-primary" id="BackupsSelectNone">
                    <i class="fa fa-remove"></i>
                    <asp:Label runat="server" Text="Lang.SelectNone"></asp:Label>
                </a>
                <a class="btn btn-xs btn-primary" id="BackupsDelete" runat="server">
                    <i class="fa fa-minus"></i>
                    <asp:Label runat="server" Text="Lang.DeleteBackups"></asp:Label>
                </a>
            </div>
            <div class="db-grid">
                <asp:GridView runat="server" ID="mBackups" AutoGenerateColumns="False"
                    OnRowDataBound="mBackups_RowDataBound" CssClass="table table-bordered table-condensed zebra"
                    OnSelectedIndexChanged="mBackups_SelectedIndexChanged" OnRowCommand="save_Comment"
                    OnRowDeleted="mBackups_RowDeleted" OnRowDeleting="mBackups_RowDeleting" OnRowEditing="mBackups_RowEditing">
                    <Columns>
                        <asp:TemplateField HeaderText="Lang.ColDel" ItemStyle-Width="50px">
                            <ItemTemplate>
                                <asp:CheckBox ID="chkDeleteID" runat="server" />
                            </ItemTemplate>
                            <ItemStyle CssClass="align-center"></ItemStyle>
                        </asp:TemplateField>
                        <asp:BoundField HeaderText="Lang.FileName" ItemStyle-Width="200px" ItemStyle-CssClass="dbname" />
                        <asp:BoundField HeaderText="Lang.BackupDate" ItemStyle-Width="100px" />
                        <asp:BoundField HeaderText="Lang.Download" Visible="false" />
                        <asp:TemplateField HeaderText="Lang.Comments">
                            <ItemTemplate>
                                <asp:TextBox ID="Comments" runat="server" Height="30px" Width="90%"></asp:TextBox>
                                <asp:Button ID="TextBox1" runat="server" Text="Lang.Save" BorderStyle="None" CommandName="AddComments" CommandArgument="<%# ((GridViewRow) Container).RowIndex %>"></asp:Button>
                            </ItemTemplate>
                        </asp:TemplateField>
                        <asp:CommandField EditText="Lang.Download" HeaderText="Lang.Download" ShowEditButton="True" ItemStyle-Width="80px" />
                        <asp:CommandField SelectText="Lang.Restore" HeaderText="Lang.Restore" ShowSelectButton="True" ItemStyle-Width="80px" />
                        <asp:CommandField DeleteText="Lang.ColDel" HeaderText="Lang.ColDel" ShowDeleteButton="true" ItemStyle-Width="80px" />
                    </Columns>
                </asp:GridView>
                <asp:Label runat="server" ID="lblNoBackups" Visible="False" EnableViewState="False" CssClass="alert alert-info block">
                    Lang.NoBackup
                </asp:Label>
            </div>
            <asp:HiddenField runat="server" ID="BackupsName"></asp:HiddenField>
            <asp:Button runat="server" ID="doDelete" OnClick="doDelete_OnClick" CssClass="hidden" />
        </div>
    </div>
    <script type="text/javascript">
        $(function () {
            setClassManager();
        });
        $(document).ready(function () {
            $(".loader-gif").hide();
            $("#BackupsSelectAll").click(function () {
                $(".data-delete input").attr("checked", "checked");
            });

            $("#BackupsSelectNone").click(function () {
                $(".data-delete input").attr("checked", false);
            });
            $('.update-db-button').click(function () {
                $(".loader-gif").show();
                Growl.Warn(Lang.DatabaseIsUpdating + '</br>' + Lang.PleaseWait, 1800000);
            });
            $('.update-software-button').click(function () {
                $(".loader-gif").show();
                Growl.Notice(Lang.UpdatingSoftware + '</br></br>' + Lang.AfterUpdatingSoftwareUpdatingDatabaseWillStart + '</br></br>' + Lang.PleaseWait, 1800000);
            });
            // Handle printing
            $("#<%=BackupsDelete.ClientID %>").click(function () {
                doConfirmDel(function () {
                    var checkedBackups = $(".data-delete input:checked"),
                        ids = [];
                    if (checkedBackups.length === 0) {
                        alert(Lang.PleaseSelectBackupForDelete);
                        return;
                    }

                    $.each(checkedBackups, function () {
                        ids.push($(this).attr("data-id"));
                    });
                    $("#<%=BackupsName.ClientID%>").val(ids);
                        $("#<%=doDelete.ClientID%>").click();
                    }, Lang.AreYouSureDeleteSelectedBackups);
            });
            let searchParams = new URLSearchParams(window.location.search)
            let param = searchParams.get('update_db')
            if (param !== null && param !== undefined) {
                var notPostBack = '<%= Page.IsPostBack%>' == 'False';
                if (notPostBack) {
                    $("#<%=UnupdatedDatabases.ClientID%>").val(param);
                    $(".loader-gif").show();
                    Growl.Warn(Lang.DatabaseIsUpdating + '</br>' + Lang.PleaseWait, 1800000);
                    document.getElementById('<%= doUpdateDatabseAutomatic.ClientID %>').click();
                }
            }
            param = searchParams.get('update_software')
            if (param === 'yes') {
                var notPostBack = '<%= Page.IsPostBack%>' == 'False';
                if (notPostBack) {
                    $(".loader-gif").show();
                    Growl.Notice(Lang.UpdatingSoftware + '</br></br>' + Lang.AfterUpdatingSoftwareUpdatingDatabaseWillStart + '</br></br>' + Lang.PleaseWait, 1800000);
                    document.getElementById('<%= doUpdateSoftwareAutomatic.ClientID %>').click();
                }
            }
        });

    </script>
    <script type="text/javascript">
        $(document).ready(function () {
            // ۱. پیدا کردن جدول لیست فایل‌ها و قرار دادن آن در کادر اسکرول‌دار
            // این کد به صورت خودکار جدولی که دکمه‌های حذف و بازیابی دارد را پیدا می‌کند
            var backupTable = $('table').filter(function () {
                return $(this).text().indexOf('بازیابی') > -1 || $(this).text().indexOf('حذف') > -1;
            });

            if (backupTable.length > 0) {
                backupTable.wrap('<div class="backups-list-scroll-container"></div>');
            }
        });
    </script>
    
    <style>
        /* ۲. ایجاد اسکرول بعد از ۴ یا ۵ ردیف */
        .backups-list-scroll-container {
            max-height: 320px !important; /* ارتفاع کنترل شده */
            overflow-y: auto !important;
            overflow-x: hidden;
            border: 1px solid rgba(255, 215, 128, 0.3);
            border-radius: 12px;
            background: rgba(0, 0, 0, 0.2);
            margin: 15px 0;
            padding: 5px;
        }
    
    
        /* زیباسازی اسکرول‌بار */
        .backups-list-scroll-container::-webkit-scrollbar {
            width: 7px;
        }
        .backups-list-scroll-container::-webkit-scrollbar-thumb {
            background: #ffd780;
            border-radius: 10px;
        }
    </style>
</asp:Content>
