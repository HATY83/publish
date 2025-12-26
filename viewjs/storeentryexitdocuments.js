
var storeDocuments, salcOnFirstPeriod;;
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

function view_storeentryexitdocuments() {
    document.title = Lang.StoreEntryExitDocuments;
    $("#bar").prepend(breadcrumb({
        title: Lang.StoreEntryExitDocuments,
        parent: {
            title: Lang.Reports,
            url: 'menu/reports.aspx'
        }
    }));

    documentHeight = $(document).height() - 500;
    setClassReport();
    hasBranch = getAllBranch();
    if (hasBranch)
        documentHeight -= 100;

    $('#StoreDocuments').hide();
    $('#LoadReviewReport').click(function () {
        if (storeDocuments != null) {
            storeDocuments.destroy();
            storeDocuments = null;
        }
        branchIDs = $("#BranchID").val();
        $("#BranchError").css("opacity", "0");
        runInit();
    });

    autoCompleteFree('ServicePrice', 'servicepriceauto', "#ServiceName", "#ServicePriceID"
        , null
        , function (data, i, n, value) {
            return formatServicePrice(data, null, null);
        }, null, null, null);

    autoCompleteFree('Personnel', 'personnelselectauto', '#PersonName', '#PersonID', null
        , function (data, i, n, value) {
            return formatPersonnelItem(data);
        });

    var startOfMonth = _Context.today;
    startOfMonth = startOfMonth.split('/');
    if ($("#fromDate").val() == '') {
        if (_options.dateType == 'fa') {
            startOfMonth[startOfMonth.length - 1] = '01';
        }
        else {
            startOfMonth[0] = '01';
        }
        $("#fromDate").val(startOfMonth.join("/"));
    }

    if ($("#toDate").val() == '') {
        $("#toDate").val(_Context.today);
    }
    dateSelect('.dateSelect');

    searchOnFactorDate = 0;
    $('#SearchOnFactorDate').click(function () {
        if ($(this).attr('checked') == 'checked') {
            searchOnFactorDate = 1;
        }
        else {
            searchOnFactorDate = 0;
        }
    });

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
    loadStoreDocuments();
    //$('#StoreDocuments thead').prepend($('#StoreDocuments tfoot tr'));
    
}

function loadStoreDocuments() {
    storeDocuments = $('#StoreDocuments').DataTable({
        ajax: {
            url: "service.asmx/GetInfoByBranches?table=Purchase&qd=getstoreentryexitdocuments&fromDate=" + fromDate + "&toDate=" + toDate + "&PersonId=" + toInt($("#PersonID").val(), -1) + "&ServicePriceId=" + toInt($("#ServicePriceID").val(), -1) + '&SearchOnFactorDate=' + searchOnFactorDate
                + "&ids=" + branchIDs + "&hasbranch=" + hasBranch,
            dataSrc: 'branchdata'
        },
        columns: [
            {
                data: "id",
                "defaultContent": "",
                orderable: false
            },
            { data: 'Date' },
            { data: 'TheNameOfStoreParty' },
            { data: 'TypeName' },
            { data: 'OriginStore' },
            { data: 'DestinationStore' },
            {
                data: 'NoSerial',
                render: function (data, type, row) {
                    var res = row.NoSerial;
                    if (row.Type == 1)
                        res = '<div class="text-wrap width-100"><a target="blank" href="' + _Context.baseUrl + 'list.aspx?table=Purchase&id=' + row.OtherID + '">' + row.NoSerial + '</a></div>';
                    if (row.Type == 2)
                        res = '<div class="text-wrap width-100"><a target="blank" href="' + _Context.baseUrl + 'list.aspx?table=Refuse&id=' + row.OtherID + '">' + row.NoSerial + '</a></div>';
                    if (row.Type == 3)
                        res = '<div class="text-wrap width-100"><a target="blank" href="' + _Context.baseUrl + 'list.aspx?table=Transfer&id=' + row.OtherID + '">' + row.NoSerial + '</a></div>';
                    if (row.Type == 4)
                        res = '<div class="text-wrap width-100"><a target="blank" href="' + _Context.baseUrl + 'list.aspx?table=StoreDraft&view=drugstorestoredrafts&tbd_Out=1&id=' + row.OtherID + '">' + row.NoSerial + '</a></div>';
                    return res
                }
            },
            { data: 'FactorDate' },
            {
                data: 'PayPrice',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-120">' + numberWithCommas(toMonetary(row.PayPrice)) + '</div>';
                }
            },
            {
                data: 'TotalTaxAndVAT',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-130">' + numberWithCommas(toMonetary(row.TotalTaxAndVAT)) + '</div>';
                }
            },
            {
                data: 'Discount',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-90">' + numberWithCommas(toMonetary(row.Discount)) + '</div>';
                }
            },
            {
                data: 'SalePriceWithTax',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-250">' + numberWithCommas(toMonetary(row.SalePriceWithTax)) + '</div>';
                }
            },
            {
                data: 'SalePrice',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-200">' + numberWithCommas(toMonetary(row.SalePrice)) + '</div>';
                }
            },
            {
                data: 'FactorProfit',
                render: function (data, type, row) {
                    return '<div class="text-wrap width-100">' + numberWithCommas(toMonetary(row.FactorProfit)) + '</div>';
                }
            },
            { data: 'FactorProfitPercentWithTax' },
            { data: 'FactorProfitPercent' },
            { data: 'PayDate' },
            { data: 'Comments' },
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
                    return "<div class='text-wrap width-50'>" + data + "</div>";
                },
                targets: 0
            }, {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-170 truncate'>" + data + "</div>";
                },
                targets: [2, 3]
            },
            {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-80'>" + data + "</div>";
                },
                targets: [1, 4, 5, 7]
            }, {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-250'>" + data + "</div>";
                },
                targets: [14]
            }
            , {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-130'>" + data + "</div>";
                },
                targets: [15,16]
            },
            {
                targets: [17, 18],
                className: "truncate"
            }
        ],
        createdRow: function (row) {
            $(row).find(".truncate").each(function () {
                $(this).attr("title", $(this).html());
            });
        },
        //order: [[6, 'desc']],
        paging: true,
        //scrollCollapse: false,
        pageLength: 100,
        scrollY: documentHeight,
        scrollX: true,
        processing: true,
        scroller: true,
        deferRender: true,
        //drawCallback: function () {
        //    var api = this.api();
        //    var startIndex = api.page.info().start;
        //    api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
        //        cell.innerHTML = index + 1 + startIndex;
        //    });
        //},
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var pageSum = 0, pageAggregate = 0, total = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'PayPrice';
            });
            api.column(columnIdx, { page: 'current', search: 'applied'}).data().each(function (value) {
                pageSum += parseFloat(value);
            });
            api.column(columnIdx, { page: 'all', search: 'applied' }).data().each(function (value, index) {
                if (index < api.page.info().end) {
                    pageAggregate += parseFloat(value);
                }
            });
            api.column(columnIdx, { search: 'applied' }).data().each(function (value) {
                total += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(pageSum)) + '<br/>' + numberWithCommas(toMonetary(pageAggregate)) + '<br/>' + numberWithCommas(toMonetary(total)));

            pageSum = 0;
            pageAggregate = 0;
            total = 0;
            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalTaxAndVAT';
            });
            api.column(columnIdx, { page: 'current', search: 'applied' }).data().each(function (value) {
                pageSum += parseFloat(value);
            });
            api.column(columnIdx, { page: 'all', search: 'applied' }).data().each(function (value, index) {
                if (index < api.page.info().end) {
                    pageAggregate += parseFloat(value);
                }
            });
            api.column(columnIdx, { search: 'applied' }).data().each(function (value) {
                total += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(pageSum)) + '<br/>' + numberWithCommas(toMonetary(pageAggregate)) + '<br/>' + numberWithCommas(toMonetary(total)));


            pageSum = 0;
            pageAggregate = 0;
            total = 0;
            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'Discount';
            });
            api.column(columnIdx, { page: 'current', search: 'applied' }).data().each(function (value) {
                pageSum += parseFloat(value);
            });
            api.column(columnIdx, { page: 'all', search: 'applied' }).data().each(function (value, index) {
                if (index < api.page.info().end) {
                    pageAggregate += parseFloat(value);
                }
            });
            api.column(columnIdx, { search: 'applied' }).data().each(function (value) {
                total += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(pageSum)) + '<br/>' + numberWithCommas(toMonetary(pageAggregate)) + '<br/>' + numberWithCommas(toMonetary(total)));

            pageSum = 0;
            pageAggregate = 0;
            total = 0;
            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SalePriceWithTax';
            });
            api.column(columnIdx, { page: 'current', search: 'applied' }).data().each(function (value) {
                pageSum += parseFloat(value);
            });
            api.column(columnIdx, { page: 'all', search: 'applied' }).data().each(function (value, index) {
                if (index < api.page.info().end) {
                    pageAggregate += parseFloat(value);
                }
            });
            api.column(columnIdx, { search: 'applied' }).data().each(function (value) {
                total += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(pageSum)) + '<br/>' + numberWithCommas(toMonetary(pageAggregate)) + '<br/>' + numberWithCommas(toMonetary(total)));

            pageSum = 0;
            pageAggregate = 0;
            total = 0;
            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SalePrice';
            });
            api.column(columnIdx, { page: 'current', search: 'applied' }).data().each(function (value) {
                pageSum += parseFloat(value);
            });
            api.column(columnIdx, { page: 'all', search: 'applied' }).data().each(function (value, index) {
                if (index < api.page.info().end) {
                    pageAggregate += parseFloat(value);
                }
            });
            api.column(columnIdx, { search: 'applied' }).data().each(function (value) {
                total += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(pageSum)) + '<br/>' + numberWithCommas(toMonetary(pageAggregate)) + '<br/>' + numberWithCommas(toMonetary(total)));

            pageSum = 0;
            pageAggregate = 0;
            total = 0;
            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'FactorProfit';
            });
            api.column(columnIdx, { page: 'current', search: 'applied' }).data().each(function (value) {
                pageSum += parseFloat(value);
            });
            api.column(columnIdx, { page: 'all', search: 'applied' }).data().each(function (value, index) {
                if (index < api.page.info().end) {
                    pageAggregate += parseFloat(value);
                }
            });
            api.column(columnIdx, { search: 'applied' }).data().each(function (value) {
                total += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(pageSum)) + '<br/>' + numberWithCommas(toMonetary(pageAggregate)) + '<br/>' + numberWithCommas(toMonetary(total)));

        },

        dom: 'Bfrtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                messageTop: Lang.StoreEntryExitDocuments + ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) ',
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
                title: Lang.StoreEntryExitDocuments + ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) ',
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
                title: Lang.StoreEntryExitDocuments,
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
            //this.api()
            //    .columns()
            //    .every(function () {
            //        var column = this;
            //        $('<input type="text" />')
            //            .css('width', '100%')
            //            .appendTo($(column.header()).empty())
            //            .on('keyup change clear', function () {
            //                if (column.search() !== this.value) {
            //                    column.search(this.value).draw();
            //                }
            //            });
            //    });

            var headerRow = $(this.api().table().header()).find('tr:first');
            headerRow.find('th').each(function (index) {
                var column = this;
                $('<input type="text" />')
                    .css('width', '100%')
                    .appendTo($(column).empty())
                    .on('keyup change clear', function () {
                        var dataTable = $(settings.nTable).DataTable();
                        if (dataTable.column(index).search() !== this.value) {
                            dataTable.column(index).search(this.value).draw();
                        }
                    });
            });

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
                storeDocuments.column(18).visible(false);
        }

    });

    storeDocuments.on('order.dt search.dt', function () {
        storeDocuments.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
            var data = this.data();
            data.id = rowLoop + 1;
            this.data(data);
        });
    }).draw();
    $('#StoreDocuments').show();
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