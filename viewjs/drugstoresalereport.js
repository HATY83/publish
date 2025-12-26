
var drugStoreSaleReport;
var fromDate, toDate;
var documentHeight;
var langUrl;
var hasBranch;
var branchIDs;

//this.pdfMake.fonts = {
//    Roboto: {
//        normal: 'Roboto-Regular.ttf',
//        bold: 'Roboto-Regular.ttf',
//        italics: 'Roboto-Regular.ttf',
//        bolditalics: 'Roboto-Regular.ttf'
//    },
//    IRANSansWeb: {
//        normal: "http://192.168.1.150/test/fontsIRANSansWeb.ttf"
//    }
//};

function view_drugstoresalereport() {
    document.title = Lang.CommoditySaleReport + ' ' + Lang.DrugStore;
    $("#bar").prepend(breadcrumb({
        title: Lang.CommoditySaleReport + ' ' + Lang.DrugStore,
        parent: {
            title: Lang.Reports,
            url: 'menu/reports.aspx'
        }
    }));

    documentHeight = $(document).height() - 400;
    setClassReport();
    hasBranch = getAllBranch();
    if (hasBranch)
        documentHeight -= 100;

    $('#FromTime,#ToTime').timeEntry(); //برای نمایش آیکون مربوط به ساعت

    $('#DrugStoreSaleReport').hide();
    $('#LoadReviewReport').click(function () {
        if (drugStoreSaleReport != null) {
            drugStoreSaleReport.destroy();
            drugStoreSaleReport = null;
        }
        branchIDs = $("#BranchID").val();
        $("#BranchError").css("opacity", "0");
        runInit();
    });

    var startOfMonth = _Context.today;
    startOfMonth = startOfMonth.split('/');
    if ($("#fromDate").val() == '') {
        $("#fromDate").val(_Context.today);
        //if (_options.dateType == 'fa') {
        //    startOfMonth[startOfMonth.length - 1] = '01';
        //}
        //else {
        //    startOfMonth[0] = '01';
        //}
        //$("#fromDate").val(startOfMonth.join("/"));
    }

    if ($("#toDate").val() == '') {
        $("#toDate").val(_Context.today);
    }
    dateSelect('.dateSelect');

    switch (_options.lang) {
        case 'fa':
            langUrl = 'js/lang/datatable_fa.json';
            break;
        case 'ku':
            langUrl = 'js/lang/datatable_ku.json';
            break;
        case 'en':
            langUrl = 'js/lang/datatable_en.json';
            break;
        case 'ar':
            langUrl = 'js/lang/datatable_ar.json';
            break;
        default:
            langUrl = 'js/lang/datatable_fa.json';
            break;
    }

    //$('#SaleOfSeller').text(Lang.SaleOfSeller);
    //$('#SaleOfCity').text(Lang.SaleOfCity);
    //$('#SaleOfCustomer').text(Lang.SaleOfCustomer);
    //$('#StoreDrafts').text(Lang.StoreDrafts);
    //$('#CommodityDetail').text(Lang.CommodityDetail);
    //$('.SellerName').text(Lang.SellerName + ": ");
    //$('.SellerCode').text(Lang.SellerCode + ": ");
    //$('.CityName').text(Lang.CityName + ": ");
    //$('.CustomerName').text(Lang.CustomerName + ": ");
    //$('.CustomerCode').text(Lang.CustomerCode + ": ");
    //$('.FactorNo').text(Lang.FactorNo + ": ");

    // runInit();

}

function runInit() {
    // $(".loader-gif").show();
    fromDate = $("#fromDate").val();
    toDate = $("#toDate").val();
    loadDrugStoreSaleReports();
    //$('#DrugStoreSaleReport thead').prepend($('#DrugStoreSaleReport tfoot tr'));
}

function loadDrugStoreSaleReports() {
    drugStoreSaleReport = $('#DrugStoreSaleReport').DataTable({
        ajax: {
            url: "service.asmx/GetInfoByBranches?table=Storedraft&qd=getdrugstoresalereport&fromDate=" + fromDate + "&toDate=" + toDate + "&FromTime=" + $("#FromTime").val() + "&ToTime=" + $("#ToTime").val() + ':59:998' 
                + "&ids=" + branchIDs + "&hasbranch=" + hasBranch,
            dataSrc: 'branchdata'
        },
        columns: [
            {
                data: 'PreScriptionsType',
                render: function (data, type, row) {
                    var pSTypeName = Lang.PreScription + ' ' + Lang.Insurance;
                    if (row.PreScriptionsType == 2)
                        pSTypeName = Lang.Sale + ' ' + Lang.Manual
                    if (row.PreScriptionsType == 3)
                        pSTypeName = Lang.PreScription + ' ' + Lang.FreeInsurance
                    if (row.PreScriptionsType == 4)
                        pSTypeName = Lang.Sum
                        return '<div class="text-wrap width-90">' + pSTypeName + '</div>';
                }
            },
            { data: 'PreScriptionsNum' },
            { data: 'DrugNum' },
            { data: 'SanitaryNum' },
            {
                data: 'DrugSale',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.DrugSale)) + '</div>';
                }
            },
            {
                data: 'SanitarySale',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-150">' + numberWithCommasOrNull(toMonetary(row.SanitarySale)) + '</div>';
                }
            },
            {
                data: 'InsuranceContribution',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.InsuranceContribution)) + '</div>';
                }
            },
            {
                data: 'SecondInsuranceContribution',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.SecondInsuranceContribution)) + '</div>';
                }
            },
            {
                data: 'PatientPay',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.PatientPay)) + '</div>';
                }
            },
            {
                data: 'PatientContribution',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.PatientContribution)) + '</div>';
                }
            },
            {
                data: 'NonInsuredItems',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.NonInsuredItems)) + '</div>';
                }
            },
            {
                data: 'Difference',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.Difference)) + '</div>';
                }
            },
            {
                data: 'PharmacyDue',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.PharmacyDue)) + '</div>';
                }
            },
            {
                data: 'Discount',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommasOrNull(toMonetary(row.Discount)) + '</div>';
                }
            },
            {
                data: 'TaxAndVAT',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-150">' + numberWithCommasOrNull(toMonetary(row.TaxAndVAT)) + '</div>';
                }
            },
            {
                data: 'ReturnSum',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-150">' + numberWithCommasOrNull(toMonetary(row.ReturnSum)) + '</div>';
                }
            },
            {
                data: 'PatientPayAfterReturn',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-150">' + numberWithCommasOrNull(toMonetary(row.PatientPayAfterReturn)) + '</div>';
                }
            },
            {
                data: 'BranchName',
                render: function (data, type, row) {
                    return (row.BranchCode == '' ? '' : row.BranchCode + ' - ') + row.BranchName;
                }
            },

        ],
        columnDefs: [
            {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-90'>" + data + "</div>";
                },
                targets: [1, 2]
            },
            {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-150'>" + data + "</div>";
                },
                targets: 3
            },
            {
                targets: 17,
                className: "truncate"
            }
        ],
        createdRow: function (row) {
            $(row).find(".truncate").each(function () {
                $(this).attr("title", $(this).html());
            });
        },
        ordering: false,
        paging: false,
        scrollCollapse: true,
        //pageLength: 100,
        scrollY: documentHeight,
        scrollX: true,
        processing: true,
        scroller: true,
        deferRender: true,
        filter: false,
        //drawCallback: function () {
        //    var api = this.api();
        //    var startIndex = api.page.info().start;
        //    api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
        //        cell.innerHTML = index + 1 + startIndex;
        //    });
        //},
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var sum = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'PreScriptionsNum';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'DrugNum';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SanitaryNum';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SanitaryNum';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'DrugSale';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SanitarySale';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'InsuranceContribution';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SecondInsuranceContribution';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'PatientPay';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'PatientContribution';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'NonInsuredItems';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'Difference';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'PharmacyDue';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'Discount';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TaxAndVAT';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnSum';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));

            sum = 0;
            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'PatientPayAfterReturn';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sum += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommasOrNull(toMonetary(sum)));


        },
        dom: 'Bfrtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                messageTop: Lang.CommoditySaleReport + ' ' + Lang.DrugStore + ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) ',
                exportOptions: {
                    //format: {
                    //    body: function (inner, rowidx, colidx, node) {
                    //        return node.innerText;
                    //    }
                    //},
                    columns: ':visible'
                }
            },
            //{
            //    extend: 'pdf',
            //    footer: true,
            //    charset: "utf-8",
            //    messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
            //    exportOptions: {
            //        format: {
            //            body: function (inner, rowidx, colidx, node) {
            //                return node.innerText.split(' ').reverse().join(' ');
            //            },
            //            header: function (data, row, column, node) {
            //                const arabic = /[\u0600-\u06FF]/;
            //                if (arabic.test(data)) {
            //                    return data.split(' ').reverse().join(' ');
            //                }
            //                return data;
            //            }
            //        },
            //        columns: ':visible'
            //    },
            //    orientation: 'landscape',
            //    customize: function (doc) {
            //        doc.defaultStyle.alignment = 'center'
            //        doc.styles.message.alignment = 'center';
            //        doc.styles.tableHeader.fontSize = 10
            //        doc.styles.tableFooter.fontSize = 10
            //        doc.defaultStyle.fontSize = 10;
            //        doc.defaultStyle.font = 'Roboto';
            //    }
            //},
            {
                extend: 'excel',
                footer: true,
                title: Lang.CommoditySaleReport + ' ' + Lang.DrugStore + ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) ',
                messageTop: ' ',
                exportOptions: {
                    //format: {
                    //    body: function (inner, rowidx, colidx, node) {
                    //        return node.innerText;
                    //    }
                    //},
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.CommoditySaleReport + ' ' + Lang.DrugStore,
                messageTop: ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) ',
                exportOptions: {
                    //format: {
                    //    body: function (inner, rowidx, colidx, node) {
                    //        return node.innerText;
                    //    }
                    //},
                    columns: ':visible'
                },
                customize: function (win) {
                    $(win.document.body)
                        .css('text-align', 'center');
                    $(win.document.body).find('table')
                        .css('text-align', 'center');
                    $(win.document.body).find('table thead tr th')
                        .css('text-align', 'center');
                    $(win.document.body).find('table tfoot tr th')
                        .css('text-align', 'center');
                }
            },
            {
                extend: 'colvis',
            }
        ],
        language: {

            url: langUrl,
            //buttons: {
            //    copyTitle: Lang.CopyToClipboard,
            //    copySuccess: {
            //        _: Lang.RowNumbersCopiedToClipboard + ': %d ' + Lang.Line
            //    }
            //},
            //search: '',
            //searchPlaceholder: Lang.FFilter,
            //processing: "DataTables is currently busy"
        },
        initComplete: function (settings, json) {
            if (json.missingdata.length > 0) {
                $("#BranchError").show();
                $("#BranchError").css("opacity", "1");
                $("#BranchError").empty();
                $("#BranchError").append(Lang.ErrorInReceivingBranchInformation).append(': ');
                for (var i = 0; i < json.missingdata.length; i++) {
                    $("#BranchError").append(json.missingdata[i].BranchCode + '-' + json.missingdata[i].BranchName);
                    if (i < json.missingdata.length - 1)
                        $("#BranchError").append(' # ');
                }
            }
            if (!hasBranch)
                drugStoreSaleReport.column(17).visible(false);
        //    this.api()
        //        .columns()
        //        .every(function () {
        //            var column = this;
        //            //var title = column.footer().textContent;

        //            // Create input element and add event listener
        //            $('<input type="text" />')
        //                .css('width', '100%')
        //                .appendTo($(column.footer()).empty())
        //                .on('keyup change clear', function () {
        //                    if (column.search() !== this.value) {
        //                        column.search(this.value).draw();
        //                    }
        //                });
        //        });
        }

    });

    //drugStoreSaleReport.on('order.dt search.dt', function () {
    //    drugStoreSaleReport.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
    //        var data = this.data();
    //        data.id = rowLoop + 1;
    //        this.data(data);
    //    });
    //}).draw();
    $('#DrugStoreSaleReport').show();
    //services.columns().every(function () {

    //    var that = this;

    //    $('input', this.footer()).on('keyup change', function () {

    //        if (that.search() !== this.value) {
    //            // alert(this.value);         
    //            that
    //                .search(this.value)
    //                .draw();
    //        }
    //    });
    //});
}