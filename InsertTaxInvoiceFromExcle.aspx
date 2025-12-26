<%@ page language="C#" autoeventwireup="true" masterpagefile="~/MasterPage.master" inherits="InsertTaxInvoiceFromExcle, accounting" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="cnt" runat="Server">

    <div class="container">
        <h3 class="text-primary h3title"></h3>
<ul class="wizard-angled rtl">
    <li class="liwizard active"><span class="step"></span></li>
    <li class="liwizard"><span class="step"></span></li>
    <li class="liwizard"><span class="step"></span></li>
    <li class="liwizard"><span class="step"></span></li>
</ul>


        <hr />

        <!-- Download template button -->
        <asp:Button ID="btnDownloadTemplate" runat="server" CssClass="btn btn-success"
            Text="Lang.Download Lang.File Lang.Pattern" OnClick="btnDownloadTemplate_Click" />

        <br />
        <br />

        <!-- File Upload -->
        <div class="form-group">
            <label class="btn btn-info cursor-pointer">
                <span class="chooseexcel"></span>
                <input id="fileInput" type="file" accept=".xls,.xlsx" style="display: none" />
            </label>
            <button id="btnUploadAjax" class="btn btn-primary uploadbtn" type="button"></button>
            <span id="uploadStatus" class="text-muted" style="margin-left: 10px"></span>
        </div>

        <!-- Preview Table -->
        <div id="previewContainer" style="display: none">
            <h4 class="datapreview"></h4>

            <!-- Scrollable container -->
            <div class="table-responsive" style="max-height:400px; overflow:auto; overflow-x:auto;">
                <table id="previewTable" class="table table-bordered table-striped table-preview"></table>
            </div>

            <button id="btnValidate" class="btn btn-warning validatedata" type="button" style="margin-top: 10px; display: none">
            </button>
            <button id="btnInsert" class="btn btn-primary insertbtn" type="button" style="margin-top: 10px; display: none">
            </button>
        </div>

        <!-- Alerts / Errors -->
        <div id="alerts" style="margin-top: 15px"></div>

        <!-- Hidden Field -->
        <asp:HiddenField ID="hfLastFileId" runat="server" />
    </div>

    <!-- ===================== -->
    <!-- JavaScript / jQuery -->
    <!-- ===================== -->

    <script>
        var currentFileId = null;
        var currentRows = [];
        var currentColumns = [];

        $('.h3title').text(Lang.Create + " " + Lang.Book + " " + Lang.From + " " + Lang.GBExcel);
        $('.liwizard:nth-child(1) span').text("1." + Lang.Download + " " + Lang.File + " " + Lang.Pattern);
        $('.liwizard:nth-child(2) span').text("2." + Lang.UploadFile + " & " + Lang.Preview);
        $('.liwizard:nth-child(3) span').text("3." + Lang.Validate);
        $('.liwizard:nth-child(4) span').text("4." + Lang.Insert + " " + Lang.In + " " + Lang.DataBase);
        $('.chooseexcel').text(Lang.Select + " " + Lang.File + " " + Lang.GBExcel)
        $('.uploadbtn').text(Lang.UploadFile);
        $('.datapreview').text(Lang.Preview + " " + Lang.Data);
        $('.validatedata').text(Lang.Validate + " " + Lang.Data);
        $('.insertbtn').text(Lang.Insert +" "+ Lang.In + " " + Lang.DataBase);

        // File select label
        $('#fileInput').on('change', function () {
            var name = this.files && this.files.length ? this.files[0].name : '';
            $('#uploadStatus').text(name);
        });

        // AJAX upload
        $('#btnUploadAjax').on('click', function () {
            var input = document.getElementById('fileInput');
            if (!input.files || input.files.length === 0) {
                showAlert(Lang.Please + " " + Lang.One + " " + Lang.File + " " + Lang.GBExcel + " " + Lang.Select, 'danger');
                return;
            }

            var file = input.files[0];
            var fd = new FormData();
            fd.append('excelFile', file);

            $('#uploadStatus').text(Lang.Uploading);
            $('#previewContainer').hide();
            $('#alerts').html('');

            $.ajax({
                url: 'ExcelUploadHandler.ashx',
                type: 'POST',
                data: fd,
                contentType: false,
                processData: false,
                success: function (res) {
                    if (!res || !res.success) {
                        showAlert(res && res.error ? res.error : Lang.error + " " + Lang.In + " " + Lang.UploadFile, 'danger');
                        $('#uploadStatus').text('');
                        return;
                    }

                    currentFileId = res.fileId;
                    currentColumns = res.columns;
                    currentRows = res.rows;

                    renderPreviewTable(currentColumns, currentRows);
                    $('#uploadStatus').text(Lang.UploadFile + " " + Lang.Completed + ": " + file.name);
                    $('#previewContainer').show();
                    $('#btnValidate').show();
                    $('#btnInsert').hide();
                    showAlert('<strong>' + Lang.Preview + ' ' + Lang.Success + '.</strong>', 'info');
                    setWizardStep(2);
                },
                error: function (xhr, status, err) {
                    showAlert(Lang.error + " " + Lang.In + " " + Lang.UploadFile + ': ' + err, 'danger');
                    $('#uploadStatus').text('');
                }
            });
        });

        // Render preview table
        function renderPreviewTable(cols, rows) {
            var $t = $('#previewTable');
            $t.empty();

            var thead = '<thead><tr>';
            for (var c = 0; c < cols.length; c++) {
                thead += '<th>' + escapeHtml(Lang[cols[c]]) + '</th>';
            }
            thead += '</tr></thead>';
            $t.append(thead);

            var tbody = '<tbody>';
            for (var r = 0; r < rows.length; r++) {
                tbody += '<tr data-row="' + r + '">';
                for (var c = 0; c < cols.length; c++) {
                    var val = rows[r][c] !== null ? rows[r][c] : '';
                    tbody += '<td>' + escapeHtml(val) + '</td>';
                }
                tbody += '</tr>';
            }
            tbody += '</tbody>';
            $t.append(tbody);
        }

        // Validate button
        $('#btnValidate').on('click', function () {
            if (!currentRows || currentRows.length === 0) {
                showAlert(Lang.File + " " + Lang.Empty + " " + Lang.Empty, 'danger');
                return;
            }

            $('#alerts').html('');
            $.ajax({
                url: 'ExcelValidateHandler.ashx',
                type: 'POST',
                contentType: 'application/json; charset=utf-8',
                data: JSON.stringify({ fileId: currentFileId, columns: currentColumns, rows: currentRows }),
                success: function (res) {
                    if (!res) {
                        showAlert(Lang.Answer + " " + Lang.Invalid, 'danger');
                        return;
                    }

                    if (res.errors && res.errors.length > 0) {
                        var html = '<div class="alert alert-danger"><strong>خطاها:</strong><ul>';
                        for (var i = 0; i < res.errors.length; i++) {
                            html += '<li>' + escapeHtml(res.errors[i]) + '</li>';
                        }
                        html += '</ul></div>';
                        $('#alerts').html(html);

                        $('#previewTable tbody tr').removeClass('row-error');
                        if (res.errorRows && res.errorRows.length > 0) {
                            for (var j = 0; j < res.errorRows.length; j++) {
                                var idx = res.errorRows[j];
                                $('#previewTable tbody tr[data-row="' + idx + '"]').addClass('row-error');
                            }
                        }

                        $('#btnInsert').hide();
                        setWizardStep(3);
                    } else {
                        $('#alerts').html('<div class="alert alert-success">همه داده‌ها معتبر هستند.</div>');
                        $('#previewTable tbody tr').removeClass('row-error');
                        $('#btnInsert').show();
                        setWizardStep(3);
                    }
                },
                error: function (xhr) {
                    showAlert(Lang.Error + " " + Lang.In + " " + Lang.Validate + ": " + xhr.statusText, 'danger');
                }
            });
        });

        // Insert button
        $('#btnInsert').on('click', function () {
            $('#alerts').html('');
            $.ajax({
                url: 'ExcelInsertHandler.ashx',
                type: 'POST',
                contentType: 'application/json; charset=utf-8',
                data: JSON.stringify({ fileId: currentFileId, columns: currentColumns, rows: currentRows }),
                success: function (res) {
                    if (!res) {
                        showAlert(Lang.Answer + " " + Lang.Invalid, 'danger');
                        return;
                    }

                    if (res.success) {
                        $('#alerts').html('<div class="alert alert-success">🎉 داده‌ها با موفقیت درج شدند.</div>');
                        $('#btnInsert').hide();
                        $('#btnValidate').hide();
                        setWizardStep(4);
                    } else {
                        showAlert(res.error || Lang.Error + " " + Lang.In + " " + Lang.Insert, 'danger');
                    }
                },
                error: function (xhr) {
                    showAlert(Lang.Error + ' ' + Lang.In + ' ' + Lang.Insert + ': ' + xhr.statusText, 'danger');
                }
            });
        });

        function showAlert(message, type) {
            var html = '<div class="alert alert-' + type + '">' + message + '</div>';
            $('#alerts').html(html);
        }

        function escapeHtml(text) {
            if (text === null || typeof text === 'undefined') return '';
            return $('<div/>').text(String(text)).html();
        }
        function setWizardStep(stepNumber) {
            $('.liwizard').removeClass('active');
            $('.liwizard:nth-child(' + stepNumber + ')').addClass('active');
        }
    </script>

    <style>
        body {
            direction: rtl;
        }

        .table-preview td, .table-preview th {
            vertical-align: middle;
        }

        tr.row-error td {
            background-color: #f2dede !important;
        }

        .cursor-pointer {
            cursor: pointer;
        }

        /*.wizard-step {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 4px;
            margin-left: 6px;
        }

            .wizard-step.active {
                background: #337ab7;
                color: white;
            }*/

         /* Scrollable table preview */
        .table-preview {
            border-collapse: separate;
            border-spacing: 0;
        }
        .table-preview thead th {
            position: sticky;
            top: 0;
            background: #f5f5f5;
            z-index: 10;
        }
        .cursor-pointer { cursor: pointer; }
        .wizard-step { display:inline-block; padding:6px 12px; border-radius:4px; margin-left:6px;}
        .wizard-step.active { background:#337ab7; color:white; }

        /* Optional: set container height */
        .table-responsive {
            max-height: 400px;
            overflow: auto;
        }
/* RTL layout */
.rtl {
    direction: rtl;
}

/* Wizard container */
.wizard-angled {
    list-style: none;
    padding: 0;
    margin: 20px 0;
    overflow: hidden;
    font-family: Tahoma;
}

/* Each step */
.wizard-angled li {
    float: right;
    position: relative;
    margin-left: 15px; /* spacing */
}

/* Step box (lower height) */
.wizard-angled .step {
    display: block;
    padding: 8px 28px 8px 40px; /* reduced height */
    background: linear-gradient(#f4f4f4, #d9d9d9);
    border: 1px solid #c4c4c4;
    color: #444;
    font-weight: bold;
    font-size: 13px; /* smaller text matches reduced height */
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.12);
    position: relative;
}

/* Arrow (smaller height) */
.wizard-angled li .step:after {
    content: "";
    position: absolute;
    top: 0;
    right: -18px;
    width: 0;
    height: 0;
    border-top: 17px solid transparent;
    border-bottom: 17px solid transparent;
    border-right: 18px solid #d9d9d9;
}

/* Inner arrow for 3D border illusion */
.wizard-angled li .step:before {
    content: "";
    position: absolute;
    top: 1px;
    right: -18px;
    width: 0;
    height: 0;
    border-top: 16px solid transparent;
    border-bottom: 16px solid transparent;
    border-right: 16px solid #f4f4f4;
    z-index: 2;
}

/* NEW ACTIVE COLOR (Teal / Cyan) */
.wizard-angled li.active .step {
    background: linear-gradient(#17a2b8, #138496);
    border-color: #0f6674;
    color: #fff;
    box-shadow: 0 3px 6px rgba(0,0,0,0.25);
}

/* Active arrow color */
.wizard-angled li.active .step:after {
    border-right-color: #138496;
}
.wizard-angled li.active .step:before {
    border-right-color: #17a2b8;
}

/* ----------------------------- */
/* RESPONSIVE DESIGN (Bootstrap 3) */
/* ----------------------------- */

@media (max-width: 768px) {

    .wizard-angled li {
        float: none;
        margin: 10px 0;  /* space between stacked items */
    }

    .wizard-angled li .step {
        padding: 10px 20px;
        display: block;
        text-align: center;
        border-radius: 5px;
    }

    /* Remove arrow on mobile for clean layout */
    .wizard-angled li .step:after,
    .wizard-angled li .step:before {
        display: none;
    }
}

    </style>

</asp:Content>
