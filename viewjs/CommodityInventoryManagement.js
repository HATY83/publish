
var services, calcOnFirstPeriod;
var fromDate, toDate, fromDate2, toDate2;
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

function view_commodityinventorymanagement() {

    document.title = Lang.CommodityInventoryManagement;
    $("#bar").prepend(breadcrumb({
        title: Lang.CommodityInventoryManagement,
        parent: {
            title: Lang.Reports,
            url: 'menu/reports.aspx'
        }
    }));

    documentHeight = $(document).height() - 450;
    setClassReport();

    hasBranch = getAllBranch();
    if (hasBranch)
        documentHeight -= 100;
    //autoCompleteFree('Branch', 'branchselectauto', '#BranchName', '#BranchID', null, function (data, i, n, value) {
    //    return (data[2] == '' ? '' : data[2] + ' - ') + data[1];
    //});


    $('#LoadReviewReport').click(function () {
        if (services != null) {
            services.destroy();
            services = null;
        }
        branchIDs = $("#BranchID").val();
        $("#BranchError").css("opacity", "0");
        runInit();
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
        $("#fromDate2").val(startOfMonth.join("/"));
    }

    if ($("#toDate").val() == '')
    {
        $("#toDate").val(_Context.today);
        $("#toDate2").val(_Context.today);
    }
    dateSelect('.dateSelect');
    calcOnFirstPeriod = 0;
    $('#CalcOnFirstPeriod').click(function () {
        if ($(this).attr('checked') == 'checked') {
            $('#RequiredAmount').html(Lang.ExcessOrDeficit + ' ' + Lang.Ratio + ' ' + Lang.To2 + ' ' + Lang.FirstPeriod)
            $('#Deterioration').html(Lang.ExcessOrDeficit + ' ' + Lang.Ratio + ' ' + Lang.To2 + ' ' + Lang.FirstPeriod)
            calcOnFirstPeriod = 1;
        }
        else {
            $('#RequiredAmount').html(Lang.ExcessOrDeficit + ' ' + Lang.Ratio + ' ' + Lang.To2 + ' ' + Lang.SecondPeriod)
            $('#Deterioration').html(Lang.ExcessOrDeficit + ' ' + Lang.Ratio + ' ' + Lang.To2 + ' ' + Lang.SecondPeriod)
            calcOnFirstPeriod = 0;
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
    fromDate2 = $("#fromDate2").val();
    toDate2 = $("#toDate2").val();
    loadServices();

    // if use apendTo(), colvis title will disappear
    //$('#Services tfoot tr').appendTo('#Services thead');

    // but the following method, does not affect colvis title
    $('#Services thead').prepend($('#Services tfoot tr'));
}

function loadServices() {

    services = $('#Services').DataTable({
        ajax: {
            url: "service.asmx/GetInfoByBranches?table=Cardex&qd=getservicessummary&fromDate=" + fromDate + "&toDate=" + toDate + "&fromDate2=" + fromDate2
                + "&toDate2=" + toDate2 + '&CalcOnFirstPeriod=' + calcOnFirstPeriod + "&ids=" + branchIDs + "&hasbranch=" + hasBranch,
            dataSrc: 'branchdata',
        },
        columns: [
            {
                data: "id",
                "defaultContent": "",
                orderable: false
            },
            { data: 'Type' },
            { data: 'Code' },
            { data: 'GenericCode' },
            { data: 'Title' },
            { data: 'FirstPeriod' },
            { data: 'SecondPeriod' },
            { data: 'RemainAmount' },
            { data: 'RequiredAmount' },
            { data: 'Deterioration' },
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
                    return "<div class='text-wrap width-30'>" + data + "</div>";
                },
                targets: [0, 1]
            }, {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-80'>" + data + "</div>";
                },
                targets: [3, 7]
            },
            {
                targets: 4,
                className: "truncate"
            },
            {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-100'>" + data + "</div>";
                },
                targets: [5, 6]
            },
            {
                render: function (data, type, full, meta) {
                    return "<div class='text-wrap width-200'>" + data + "</div>";
                },
                targets: [8, 9]
            },
            {
                targets: 10,
                className: "truncate"
            }
        ],
        createdRow: function (row) {
            $(row).find(".truncate").each(function () {
                $(this).attr("title", $(this).html());
            });
        },
        //order: [[1, 'asc']],
        paging: true,
        //scrollCollapse: false,
        pageLength: 100,
        scrollY: documentHeight,
        scrollX: true,
        processing: true,
        deferRender: true,
        //drawCallback: function () {
        //    var api = this.api();
        //    var startIndex = api.page.info().start;
        //    api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
        //        cell.innerHTML = index + 1 + startIndex;
        //    });
        //},
        //footerCallback: function (row, data, start, end, display) {
        //    var api = this.api();
        //    var ravs = 0, vr = 0, revs = 0, ras = 0, r = 0, res = 0;

        //    var columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'RawVolumetricSaleMonth';
        //    });
        //    api.column(columnIdx, { page: 'current' }).data().each(function (value) {
        //        ravs += parseFloat(value);
        //    });
        //    $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ravs)));


        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'VolumetricReturnMonth';
        //    });
        //    api.column(columnIdx, { page: 'current' }).data().each(function (value) {
        //        vr += parseFloat(value);
        //    });
        //    $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(vr)));


        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'RealVolumetricSaleMonth';
        //    });
        //    api.column(columnIdx, { page: 'current' }).data().each(function (value) {
        //        revs += parseFloat(value);
        //    });
        //    $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(revs)));


        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'RawSaleMonth';
        //    });
        //    api.column(columnIdx, { page: 'current' }).data().each(function (value) {
        //        ras += parseFloat(value);
        //    });
        //    $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ras)));


        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'ReturnMonth';
        //    });
        //    api.column(columnIdx, { page: 'current' }).data().each(function (value) {
        //        r += parseFloat(value);
        //    });
        //    $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(r)));


        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'RealSaleMonth';
        //    });
        //    api.column(columnIdx, { page: 'current' }).data().each(function (value) {
        //        res += parseFloat(value);
        //    });
        //    $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(res)));


        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'RawSaleMonth';
        //    });
        //    var salePercent = 0;
        //    api.column(9).nodes().each(function (cell, index) {
        //        salePercent = api.column(columnIdx).data()[index] / (ras != 0 ? ras : 1) * 100;
        //        cell.innerHTML = salePercent.toFixed(2) + '% ' + '<progress value="' + salePercent + '" max="100"></progress>';
        //    });

        //    columnIdx = api.columns().header().toArray().findIndex(function (th) {
        //        return api.column(th).dataSrc() === 'ReturnMonth';
        //    });
        //    var returnPercent = 0;
        //    api.column(10).nodes().each(function (cell, index) {
        //        returnPercent = api.column(columnIdx).data()[index] / (r != 0 ? r : 1) * 100;
        //        cell.innerHTML = returnPercent.toFixed(2) + '% ' + '<progress value="' + returnPercent + '" max="100"></progress>';
        //    });
        //},
        dom: 'Bfrtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                messageTop: Lang.CommodityInventoryManagement + ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) , ( ' + Lang.FromDate + ' ' + fromDate2 + ' ' + Lang.ToDate + ' ' + toDate2 + ' ) ',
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
                title: Lang.CommodityInventoryManagement + ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) , ( ' + Lang.FromDate + ' ' + fromDate2 + ' ' + Lang.ToDate + ' ' + toDate2 + ' ) ',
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
                title: Lang.CommodityInventoryManagement,
                messageTop: ' ( ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate + ' ) , ( ' + Lang.FromDate + ' ' + fromDate2 + ' ' + Lang.ToDate + ' ' + toDate2 + ' ) ',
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
            this.api()
                .columns()
                .every(function () {
                    var column = this;
                    //var title = column.footer().textContent;

                    // Create input element and add event listener
                    $('<input type="text" />')
                        .css('width', '100%')
                        .appendTo($(column.footer()).empty())
                        .on('keyup change clear', function () {
                            if (column.search() !== this.value) {
                                column.search(this.value).draw();
                            }
                        });
                });
            if (json.missingdata.length > 0) {
                $("#BranchError").show();
                $("#BranchError").css("opacity","1");
                $("#BranchError").empty();
                $("#BranchError").append(Lang.ErrorInReceivingBranchInformation).append(': ');
                for (var i = 0; i < json.missingdata.length; i++) {
                    $("#BranchError").append(json.missingdata[i].BranchCode + '-' + json.missingdata[i].BranchName);
                    if (i < json.missingdata.length - 1)
                        $("#BranchError").append(' # ');
                }
                //json.missingdata.forEach(element => {
                //    $("#BranchError").append(element.BranchName + ' - ');
                //});
            }
            if (!hasBranch)
                services.column(10).visible(false);

        }

    });

    services.on('order.dt search.dt', function () {
        services.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
            var data = this.data();
            data.id = rowLoop + 1;
            this.data(data);
        });
    }).draw();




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