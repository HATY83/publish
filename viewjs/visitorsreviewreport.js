
var sellerstable, citiestable, customerstable, storedraftstable, returnstable, storedraftitemstable;
var fromDate, toDate;
var documentHeight;
var langUrl;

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

function view_visitorsreviewreport() {
    document.title = Lang.SellerReviewReport;

    $("#bar").prepend(breadcrumb({
        title: Lang.SellerReviewReport,
        parent: {
            title: Lang.Reports,
            url: 'menu/reports.aspx'
        }
    }));

    documentHeight = $(document).height() - 450;
    setClassReport();

    $("#t1").on("click", function () {
        if (storedraftitemstable != null) {
            storedraftitemstable.destroy();
            storedraftitemstable = null;
        }
        if (storedraftstable != null) {
            storedraftstable.destroy();
            storedraftstable = null;
        }
        if (returnstable != null) {
            returnstable.destroy();
            returnstable = null;
        }
        if (customerstable != null) {
            customerstable.destroy();
            customerstable = null;
        }
        if (citiestable != null) {
            citiestable.destroy();
            citiestable = null;
        }
        $("#t2").addClass("disableclick");
        $("#t3").addClass("disableclick");
        $("#t4").addClass("disableclick");
        $("#t5").addClass("disableclick");
    });

    $("#t2").on("click", function () {
        if (storedraftitemstable != null) {
            storedraftitemstable.destroy();
            storedraftitemstable = null;
        }
        if (storedraftstable != null) {
            storedraftstable.destroy();
            storedraftstable = null;
        }
        if (returnstable != null) {
            returnstable.destroy();
            returnstable = null;
        }
        if (customerstable != null) {
            customerstable.destroy();
            customerstable = null;
        }
        $("#t3").addClass("disableclick");
        $("#t4").addClass("disableclick");
        $("#t5").addClass("disableclick");
    });

    $("#t3").on("click", function () {
        if (storedraftitemstable != null) {
            storedraftitemstable.destroy();
            storedraftitemstable = null;
        }
        if (storedraftstable != null) {
            storedraftstable.destroy();
            storedraftstable = null;
        }
        if (returnstable != null) {
            returnstable.destroy();
            returnstable = null;
        }
        $("#t4").addClass("disableclick");
        $("#t5").addClass("disableclick");
    });

    $("#t4").on("click", function () {
        if (storedraftitemstable != null) {
            storedraftitemstable.destroy();
            storedraftitemstable = null;
        }
        $("#t5").addClass("disableclick");
    });

    $('#LoadReviewReport').click(function () {
        if (storedraftitemstable != null) {
            storedraftitemstable.destroy();
            storedraftitemstable = null;
        }
        if (storedraftstable != null) {
            storedraftstable.destroy();
            storedraftstable = null;
        }
        if (returnstable != null) {
            returnstable.destroy();
            returnstable = null;
        }
        if (customerstable != null) {
            customerstable.destroy();
            customerstable = null;
        }
        if (citiestable != null) {
            citiestable.destroy();
            citiestable = null;
        }
        if (sellerstable != null) {
            sellerstable.destroy();
            sellerstable = null;
        }
        $("#t2").addClass("disableclick");
        $("#t3").addClass("disableclick");
        $("#t4").addClass("disableclick");
        $("#t5").addClass("disableclick");
        $("#t2").removeClass("active");
        $("#t3").removeClass("active");
        $("#t4").removeClass("active");
        $("#t5").removeClass("active");
        $("#tab2").removeClass("active in");
        $("#tab3").removeClass("active in");
        $("#tab4").removeClass("active in");
        $("#tab5").removeClass("active in");

        $("#t1").addClass("active");
        $("#tab1").addClass("active in");
        runInit();
    });

    if ($("#fromDate").val() == '') {
        var startOfMonth = _Context.today;
        startOfMonth = startOfMonth.split('/');
        if (_options.dateType == 'fa')
            startOfMonth[startOfMonth.length - 1] = '01';
        else
            startOfMonth[0] = '01';
        $("#fromDate").val(startOfMonth.join("/"));
    }
    if ($("#toDate").val() == '')
        $("#toDate").val(_Context.today);
    dateSelect('.dateSelect');

    //$("#fromDate").val("1402/03/01");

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

    $('#SaleOfSeller').text(Lang.SaleOfSeller);
    $('#SaleOfCity').text(Lang.SaleOfCity);
    $('#SaleOfCustomer').text(Lang.SaleOfCustomer);
    $('#StoreDrafts').text(Lang.StoreDrafts);
    $('#CommodityDetail').text(Lang.CommodityDetail);
    $('.SellerName').text(Lang.SellerName + ": ");
    $('.SellerCode').text(Lang.SellerCode + ": ");
    $('.CityName').text(Lang.CityName + ": ");
    $('.CustomerName').text(Lang.CustomerName + ": ");
    $('.CustomerCode').text(Lang.CustomerCode + ": ");
    $('.FactorNo').text(Lang.FactorNo + ": ");

    runInit();

}

function runInit() {
    $(".loader-gif").show();
    fromDate = $("#fromDate").val();
    //fromDate = "1402/03/01";
    toDate = $("#toDate").val();
    SaleBySeller();
}

function SaleBySeller() {
    sellerstable = $('#sellers').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=Personnel&qd=getvisitorsalesummary&fromDate=" + fromDate + "&toDate=" + toDate,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false
            },
            { data: 'Code' },
            {
                data: 'VisitorName',
                render: function (data, type, row) {
                    return row.RawVolumetricSaleMonth > 0 || row.VolumetricReturnMonth > 0 ? '<a href="javascript:SaleByCity(' + row.ID + ', \'' + data + '\', \'' + row.Code + '\')">' + data + '</a>' : data;
                }
            },
            {
                data: 'RawVolumetricSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RawVolumetricSaleMonth));
                }
            },
            {
                data: 'VolumetricReturnMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.VolumetricReturnMonth));
                }
            },
            {
                data: 'RealVolumetricSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RealVolumetricSaleMonth));
                }
            },
            {
                data: 'RawSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RawSaleMonth));
                }
            },
            {
                data: 'ReturnMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.ReturnMonth));
                }
            },
            {
                data: 'RealSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RealSaleMonth));
                }
            },
            {
                data: null,
                orderable: false
            },
            {
                data: null,
                orderable: false
            }
        ],
        order: [[6, 'desc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
        },
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var ravs = 0, vr = 0, revs = 0, ras = 0, r = 0, res = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawVolumetricSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                ravs += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ravs)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'VolumetricReturnMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                vr += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(vr)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RealVolumetricSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                revs += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(revs)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                ras += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ras)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                r += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(r)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RealSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                res += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(res)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawSaleMonth';
            });
            var salePercent = 0;
            api.column(9).nodes().each(function (cell, index) {
                salePercent = api.column(columnIdx).data()[index] / (ras != 0 ? ras : 1) * 100;
                cell.innerHTML = salePercent.toFixed(2) + '% ' + '<progress value="' + salePercent + '" max="100"></progress>';
            });

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnMonth';
            });
            var returnPercent = 0;
            api.column(10).nodes().each(function (cell, index) {
                returnPercent = api.column(columnIdx).data()[index] / (r != 0 ? r : 1) * 100;
                cell.innerHTML = returnPercent.toFixed(2) + '% ' + '<progress value="' + returnPercent + '" max="100"></progress>';
            });
        },
        dom: 'Bf<"seller_filter">rtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
                title: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: ' ',
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.SellerReviewReport,
                messageTop: Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
        initComplete: function () {
            $(".loader-gif").hide();
            this.api().columns([2]).every(function () {
                var title = "select_seller";
                var column = this
                var selecteee = $('<select id="' + title + '"></select>')
                    .appendTo('.seller_filter')
                    .on('change', function () {
                        var data = $.map($(this).select2('data'), function (value, key) {
                            return value.text ? '^' + $.fn.dataTable.util.escapeRegex(value.text) + '$' : null;
                        });
                        if (data.length === 0) {
                            data = [""];
                        }
                        var val = data.join('|');
                        column
                            .search(val ? val : '', true, false)
                            .draw();
                    });
                column.data().unique().sort().each(function (d, j) {
                    selecteee.append('<option value="' + d + '">' + d + '</option>');
                });
                $('#' + title).select2({
                    multiple: true,
                    closeOnSelect: false,
                    placeholder: Lang.Select + " " + Lang.Seller,
                    allowClear: true,
                    scrollAfterSelect:false
                });

                $('#' + title).val(null).trigger('change');
            });
        }
    });
}

function SaleByCity(id, visitorname, visitorcode) {
    $(".loader-gif").show();
    $(".visitorname").text(visitorname);
    $(".visitorcode").text(visitorcode);
    $("#visitorID").text(id);

    citiestable = $('#cities').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=City&qd=getvisitorsalesummarybycity&visitorID=" + id + "&fromDate=" + fromDate + "&toDate=" + toDate,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false
            },
            {
                data: 'CityName',
                render: function (data, type, row) {
                    return '<a href="javascript:SaleByCustomer(' + row.ID + ', \'' + row.CityName + '\')">' + data + '</a>';
                }
            },
            {
                data: 'RawVolumetricSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RawVolumetricSaleMonth));
                }
            },
            {
                data: 'VolumetricReturnMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.VolumetricReturnMonth));
                }
            },
            {
                data: 'RealVolumetricSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RealVolumetricSaleMonth));
                }
            },
            {
                data: 'RawSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RawSaleMonth));
                }
            },
            {
                data: 'ReturnMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.ReturnMonth));
                }
            },
            {
                data: 'RealSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RealSaleMonth));
                }
            },
            {
                data: null,
                orderable: false
            },
            {
                data: null,
                orderable: false
            }
        ],
        order: [[5, 'desc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
        },
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var ravs = 0, vr = 0, revs = 0, ras = 0, r = 0, res = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawVolumetricSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                ravs += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ravs)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'VolumetricReturnMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                vr += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(vr)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RealVolumetricSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                revs += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(revs)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                ras += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ras)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                r += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(r)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RealSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                res += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(res)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawSaleMonth';
            });
            var salePercent = 0;
            api.column(8).nodes().each(function (cell, index) {
                salePercent = api.column(columnIdx).data()[index] / (ras != 0 ? ras : 1) * 100;
                cell.innerHTML = salePercent.toFixed(2) + '% ' + '<progress value="' + salePercent + '" max="100"></progress>';
            });


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnMonth';
            });
            var returnPercent = 0;
            api.column(9).nodes().each(function (cell, index) {
                returnPercent = api.column(columnIdx).data()[index] / (r != 0 ? r : 1) * 100;
                cell.innerHTML = returnPercent.toFixed(2) + '% ' + '<progress value="' + returnPercent + '" max="100"></progress>';
            });
        },
        dom: 'Bf<"city_filter">rtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                title: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text(),
                messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                   exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'excel',
                footer: true,
                title: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.SellerReviewReport,
                messageTop: Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate +
                    '</br>' + '<b>' + Lang.SellerName + ':</b> ' + $(".visitorname:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.SellerCode + ':</b> ' + $(".visitorcode:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
        },
        initComplete: function () {
            $("#t1").removeClass("active");
            $("#t2").addClass("active");
            $("#tab1").removeClass("active in");
            $("#tab2").addClass("active in");
            $("#t2").removeClass("disableclick");
            $(".loader-gif").hide();


            count = 0;
            this.api().columns([1]).every(function () {
                var title = "select_city";
                var column = this;
                var selecteee = $('<select id="' + title + '"></select>')
                    .appendTo('.city_filter')
                    .on('change', function () {
                        var data = $.map($(this).select2('data'), function (value, key) {
                            return value.text ? '^' + $.fn.dataTable.util.escapeRegex(value.text) + '$' : null;
                        });

                        if (data.length === 0) {
                            data = [""];
                        }

                        var val = data.join('|');

                        column
                            .search(val ? val : '', true, false)
                            .draw();
                    });

                column.data().unique().sort().each(function (d, j) {
                    selecteee.append('<option value="' + d + '">' + d + '</option>');
                });

                $('#' + title).select2({
                    multiple: true,
                    closeOnSelect: false,
                    placeholder: Lang.Select + " " + Lang.City,
                    allowClear: true,
                    scrollAfterSelect: false
                });

                $('#' + title).val(null).trigger('change');
            });

        }
    });
}

function SaleByCustomer(id, cityname) {
    $(".loader-gif").show();
    $("#cityID").text(id);
    $(".cityname").text(cityname);

    customerstable = $('#customers').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=Personnel&qd=getvisitorsalesummarybycustomer&visitorID=" + $("#visitorID").text() + "&cityID=" + id + "&fromDate=" + fromDate + "&toDate=" + toDate,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false
            },
            { data: 'Code' },
            {
                data: 'CustomerName',
                render: function (data, type, row) {
                    return '<a href="javascript:SaleByStoredraft(' + row.ID + ', \'' + row.CustomerName + '\', \'' + row.Code + '\', ' + row.VolumetricReturnMonth + ')">' + data + '</a>';
                }
            },
            {
                data: 'RawVolumetricSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RawVolumetricSaleMonth));
                }
            },
            {
                data: 'VolumetricReturnMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.VolumetricReturnMonth));
                }
            },
            {
                data: 'RealVolumetricSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RealVolumetricSaleMonth));
                }
            },
            {
                data: 'RawSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RawSaleMonth));
                }
            },
            {
                data: 'ReturnMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.ReturnMonth));
                }
            },
            {
                data: 'RealSaleMonth',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.RealSaleMonth));
                }
            },
            {
                data: null,
                orderable: false
            },
            {
                data: null,
                orderable: false
            }
        ],
        order: [[6, 'desc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
        },
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var ravs = 0, vr = 0, revs = 0, ras = 0, r = 0, res = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawVolumetricSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                ravs += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ravs)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'VolumetricReturnMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                vr += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(vr)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RealVolumetricSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                revs += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(revs)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                ras += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(ras)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                r += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(r)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RealSaleMonth';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                res += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(res)));


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'RawSaleMonth';
            });
            var salePercent = 0;
            api.column(9).nodes().each(function (cell, index) {
                salePercent = api.column(columnIdx).data()[index] / (ras != 0 ? ras : 1) * 100;
                cell.innerHTML = salePercent.toFixed(2) + '% ' + '<progress value="' + salePercent + '" max="100"></progress>';
            });


            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ReturnMonth';
            });
            var returnPercent = 0;
            api.column(10).nodes().each(function (cell, index) {
                returnPercent = api.column(columnIdx).data()[index] / (r != 0 ? r : 1) * 100;
                cell.innerHTML = returnPercent.toFixed(2) + '% ' + '<progress value="' + returnPercent + '" max="100"></progress>';
            });
        },
        dom: 'Bf<"customer_filter">rtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                title: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text(),
                messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'excel',
                footer: true,
                title: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.SellerReviewReport,
                messageTop: Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate +
                    '</br>' + '<b>' + Lang.SellerName + ':</b> ' + $(".visitorname:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.SellerCode + ':</b> ' + $(".visitorcode:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CityName + ':</b> ' + $(".cityname:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
        },
        initComplete: function () {
            $("#t2").removeClass("active");
            $("#t3").addClass("active");
            $("#tab2").removeClass("active in");
            $("#tab3").addClass("active in");
            $("#t3").removeClass("disableclick");
            $(".loader-gif").hide();

            count = 0;
            this.api().columns([2]).every(function () {
                var title = "select_customer";
                var column = this;
                var selecteee = $('<select id="' + title + '"></select>')
                    .appendTo('.customer_filter')
                    .on('change', function () {
                        var data = $.map($(this).select2('data'), function (value, key) {
                            return value.text ? '^' + $.fn.dataTable.util.escapeRegex(value.text) + '$' : null;
                        });

                        if (data.length === 0) {
                            data = [""];
                        }

                        var val = data.join('|');

                        column
                            .search(val ? val : '', true, false)
                            .draw();
                    });

                column.data().unique().sort().each(function (d, j) {
                    selecteee.append('<option value="' + d + '">' + d + '</option>');
                });

                $('#' + title).select2({
                    multiple: true,
                    closeOnSelect: false,
                    placeholder: Lang.Select + " " + Lang.Customer,
                    allowClear: true,
                    scrollAfterSelect: false
                });

                $('#' + title).val(null).trigger('change');
            });
        }
    });
}

function SaleByStoredraft(id, customername, customercode, num_returns) {
    $(".loader-gif").show();
    $("#customerID").text(id);
    $(".customername").text(customername);
    $(".customercode").text(customercode);

    storedraftstable = $('#storedrafts').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=StoreDraft&qd=getvisitorsalesummarybystoredraft&visitorID=" + $("#visitorID").text() + "&cityID=" + $("#cityID").text() + "&customerID=" + id + "&fromDate=" + fromDate + "&toDate=" + toDate,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false
            },
            {
                data: 'NOSerial',
                render: function (data, type, row) {
                    return '<a href="javascript:SaleByStoredraftItems(' + row.ID + ', \'' + row.NOSerial + '\', false)">' + data + '</a>';
                }
            },
            {
                data: 'FactorDate',
            },
            {
                data: 'TotalDiscount',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalDiscount));
                }
            },
            {
                data: 'TotalTax',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalTax));
                }
            },
            {
                data: 'VAT',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.VAT));
                }
            },
            {
                data: 'ShipmentPrice',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.ShipmentPrice));
                }
            },
            {
                data: 'SumProfit',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.SumProfit));
                }
            },
            {
                data: 'TotalPrice',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalPrice));
                }
            }
        ],
        order: [[2, 'desc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
        },
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var totalDiscount = 0, totalTax = 0, vat = 0, shipmentPrice = 0, sumProfit = 0, totalPrice = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalDiscount';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalDiscount += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalDiscount)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalTax';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalTax += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalTax)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'VAT';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                vat += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(vat)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ShipmentPrice';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                shipmentPrice += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(shipmentPrice)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'SumProfit';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                sumProfit += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(sumProfit)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalPrice';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalPrice += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalPrice)));
        },
        dom: 'Bf<"storedraft_filter">rtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                title: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text() +
                    '   ' + Lang.CustomerName + ': ' + $(".customername:first").text() + '   ' + Lang.CustomerCode + ': ' + $(".customercode:first").text(),
                messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'excel',
                footer: true,
                title: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text() + 
                    '   ' + Lang.CustomerName + ': ' + $(".customername:first").text() + '   ' + Lang.CustomerCode + ': ' + $(".customercode:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.SellerReviewReport,
                messageTop: Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate +
                    '</br>' + '<b>' + Lang.SellerName + ':</b> ' + $(".visitorname:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.SellerCode + ':</b> ' + $(".visitorcode:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CityName + ':</b> ' + $(".cityname:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CustomerName + ':</b> ' + $(".customername:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.CustomerCode + ':</b> ' + $(".customercode:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
        },
        initComplete: function () {
            $("#t3").removeClass("active");
            $("#t4").addClass("active");
            $("#tab3").removeClass("active in");
            $("#tab4").addClass("active in");
            $("#t4").removeClass("disableclick");
            $(".loader-gif").hide();

            count = 0;
            this.api().columns([1]).every(function () {
                var title = "select_storedraft";
                var column = this;
                var selecteee = $('<select id="' + title + '"></select>')
                    .appendTo('.storedraft_filter')
                    .on('change', function () {
                        var data = $.map($(this).select2('data'), function (value, key) {
                            return value.text ? '^' + $.fn.dataTable.util.escapeRegex(value.text) + '$' : null;
                        });

                        if (data.length === 0) {
                            data = [""];
                        }

                        var val = data.join('|');

                        column
                            .search(val ? val : '', true, false)
                            .draw();
                    });

                column.data().unique().sort().each(function (d, j) {
                    selecteee.append('<option value="' + d + '">' + d + '</option>');
                });

                $('#' + title).select2({
                    multiple: true,
                    closeOnSelect: false,
                    placeholder: Lang.Select + " " + Lang.Factors,
                    allowClear: true,
                    scrollAfterSelect: false
                });

                $('#' + title).val(null).trigger('change');
            });

            if (num_returns > 0) {
                $("#returnsDiv").show();
                returned_factor(id);
            } else {
                $("#returnsDiv").hide();
            }

        }
    });
    
}

function returned_factor(id) {

    returnstable = $('#returns').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=Returns&qd=getvisitorreturnedfactor&visitorID=" + $("#visitorID").text() + "&cityID=" + $("#cityID").text() + "&customerID=" + id + "&fromDate=" + fromDate + "&toDate=" + toDate,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false
            },
            {
                data: 'NOSerial',
                render: function (data, type, row) {
                    return '<a href="javascript:SaleByStoredraftItems(' + row.ID + ', \'' + row.NOSerial + '\', true)">' + data + '</a>';
                }
            },
            {
                data: 'FactorDate',
            },
            {
                data: 'TotalDiscount',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalDiscount));
                }
            },
            {
                data: 'TotalTax',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalTax));
                }
            },
            {
                data: 'TotalAwarez',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalAwarez));
                }
            },
            {
                data: 'ShipmentPrice',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.ShipmentPrice));
                }
            },
            {
                data: 'TotalPrice',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalPrice));
                }
            },
            {
                data: 'Comments'
            },
            {
                data: 'StoreDraftID',
                visible: false
            }
        ],
        order: [[2, 'desc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
        },
        footerCallback: function (row, data, start, end, display) {

            var api = this.api();
            var totalDiscount = 0, totalTax = 0, totalAwarez = 0, shipmentPrice = 0, sumProfit = 0, totalPrice = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalDiscount';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalDiscount += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalDiscount)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalTax';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalTax += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalTax)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalAwarez';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalAwarez += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalAwarez)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'ShipmentPrice';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                shipmentPrice += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(shipmentPrice)));

            columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalPrice';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalPrice += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalPrice)));
        },
        dom: 'Bf<"return_filter">rtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                title: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text() +
                    '   ' + Lang.CustomerName + ': ' + $(".customername:first").text() + '   ' + Lang.CustomerCode + ': ' + $(".customercode:first").text(),
                messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'excel',
                footer: true,
                title: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text() +
                    '   ' + Lang.CustomerName + ': ' + $(".customername:first").text() + '   ' + Lang.CustomerCode + ': ' + $(".customercode:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.SellerReviewReport,
                messageTop: Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate +
                    '</br>' + '<b>' + Lang.SellerName + ':</b> ' + $(".visitorname:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.SellerCode + ':</b> ' + $(".visitorcode:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CityName + ':</b> ' + $(".cityname:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CustomerName + ':</b> ' + $(".customername:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.CustomerCode + ':</b> ' + $(".customercode:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
        },
        initComplete: function () {
            debugger;
            count = 0;
            this.api().columns([1]).every(function () {
                var title = "select_return";
                var column = this;
                var selecteee = $('<select id="' + title + '"></select>')
                    .appendTo('.return_filter')
                    .on('change', function () {
                        var data = $.map($(this).select2('data'), function (value, key) {
                            return value.text ? '^' + $.fn.dataTable.util.escapeRegex(value.text) + '$' : null;
                        });

                        if (data.length === 0) {
                            data = [""];
                        }

                        var val = data.join('|');

                        column
                            .search(val ? val : '', true, false)
                            .draw();
                    });

                column.data().unique().sort().each(function (d, j) {
                    selecteee.append('<option value="' + d + '">' + d + '</option>');
                });

                $('#' + title).select2({
                    multiple: true,
                    closeOnSelect: false,
                    placeholder: Lang.Select + " " + Lang.Returns,
                    allowClear: true,
                    scrollAfterSelect: false
                });

                $('#' + title).val(null).trigger('change');
            });

            //this.api().columns([9]).every(function () {
            //    var column = this;
            //    column.data().unique().each(function (d, j) {

            //        //alert(d);
            //    });
            //});


            //// Find indexes of rows which have `Yes` in the second column
            //var indexes = storedraftstable.rows().eq(0).filter(function (rowIdx) {
            //    return storedraftstable.cell(rowIdx, 1).data() === '013271' ? true : false;
            //});


            //var row = storedraftstable.row(0);
            //alert(row);

            //// Get the cell object for the cell in column 2 of the row
            //var cell = row.cell(1);
            //alert(cell)

            //// Get the current data in the cell
            //var data = cell.data();
            //alert(data);

            //// Append "Hello" to the end of the data
            //data += "Hello";

            //// Update the data in the cell
            //cell.data(data);

            //// Redraw the table
            //storedraftstable.draw();

        }
    });

}

function SaleByStoredraftItems(id, storedraftserial, is_returned) {
    $(".loader-gif").show();
    $("#storedraftID").text(id);
    $(".storedraftserial").text(storedraftserial);
    var factor_type = "";

    var _url = "";
    if (is_returned) {
        _url = "service.asmx/GetReport?table=ReturnItem&qd=getvisitorreturneditems&returnID=" + id;
        factor_type = Lang.ReturnedFactorNo + ": ";
    } else {
        _url = "service.asmx/GetReport?table=StoreDraftItems&qd=getvisitorsalesummarybystoredraftitems&storedraftID=" + id;
        factor_type = Lang.FactorNo + ": ";
    }
    $('.FactorNo').text(factor_type);

    storedraftitemstable = $('#storedraftitems').DataTable({
        ajax: {
            url: _url,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false
            },
            {
                data: 'Title',
            },
            {
                data: 'DeliveredAmount',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.DeliveredAmount));
                }
            },
            {
                data: 'Price',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.Price));
                }
            },
            {
                data: 'TotalPrice',
                render: function (data, type, row) {
                    return numberWithCommas(toMonetary(row.TotalPrice));
                }
            }
        ],
        order: [[4, 'desc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
        },
        footerCallback: function (row, data, start, end, display) {
            var api = this.api();
            var deliveredAmount = 0, price = 0, totalprice = 0;

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'DeliveredAmount';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                deliveredAmount += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(deliveredAmount)));

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'Price';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                price += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(price)));

            var columnIdx = api.columns().header().toArray().findIndex(function (th) {
                return api.column(th).dataSrc() === 'TotalPrice';
            });
            api.column(columnIdx, { page: 'current' }).data().each(function (value) {
                totalprice += parseFloat(value);
            });
            $(api.column(columnIdx).footer()).html(numberWithCommas(toMonetary(totalprice)));
        },
        dom: 'Bf<"storedraftitems_filter">rtip',
        buttons: [
            {
                extend: 'copy',
                footer: true,
                title: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text() +
                    '   ' + Lang.CustomerName + ': ' + $(".customername:first").text() + '   ' + Lang.CustomerCode + ': ' + $(".customercode:first").text() +
                    '   ' + factor_type + ': ' + $(".storedraftserial:first").text(),
                messageTop: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'excel',
                footer: true,
                title: Lang.SellerReviewReport + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: Lang.SellerName + ': ' + $(".visitorname:first").text() + '   ' + Lang.SellerCode + ': ' + $(".visitorcode:first").text() +
                    '   ' + Lang.CityName + ': ' + $(".cityname:first").text() +
                    '   ' + Lang.CustomerName + ': ' + $(".customername:first").text() + '   ' + Lang.CustomerCode + ': ' + $(".customercode:first").text() +
                    '   ' + factor_type + ': ' + $(".storedraftserial:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
                    columns: ':visible'
                }
            },
            {
                extend: 'print',
                footer: true,
                title: Lang.SellerReviewReport,
                messageTop: Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate +
                    '</br>' + '<b>' + Lang.SellerName + ':</b> ' + $(".visitorname:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.SellerCode + ':</b> ' + $(".visitorcode:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CityName + ':</b> ' + $(".cityname:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + Lang.CustomerName + ':</b> ' + $(".customername:first").text() + '&nbsp&nbsp&nbsp<b>' + Lang.CustomerCode + ':</b> ' + $(".customercode:first").text() +
                    '&nbsp&nbsp&nbsp<b>' + factor_type + ':</b> ' + $(".storedraftserial:first").text(),
                exportOptions: {
                    format: {
                        body: function (inner, rowidx, colidx, node) {
                            return node.innerText;
                        }
                    },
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
        },
        initComplete: function () {
            $("#t4").removeClass("active");
            $("#t5").addClass("active");
            $("#tab4").removeClass("active in");
            $("#tab5").addClass("active in");
            $("#t5").removeClass("disableclick");
            $(".loader-gif").hide();

            count = 0;
            this.api().columns([1]).every(function () {
                var title = "select_commodity";
                var column = this;
                var selecteee = $('<select id="' + title + '"></select>')
                    .appendTo('.storedraftitems_filter')
                    .on('change', function () {
                        var data = $.map($(this).select2('data'), function (value, key) {
                            return value.text ? '^' + $.fn.dataTable.util.escapeRegex(value.text) + '$' : null;
                        });

                        if (data.length === 0) {
                            data = [""];
                        }

                        var val = data.join('|');

                        column
                            .search(val ? val : '', true, false)
                            .draw();
                    });

                column.data().unique().sort().each(function (d, j) {
                    selecteee.append('<option value="' + d + '">' + d + '</option>');
                });

                $('#' + title).select2({
                    multiple: true,
                    closeOnSelect: false,
                    placeholder: Lang.Select + " " + Lang.Commodity,
                    allowClear: true,
                    scrollAfterSelect: false
                });

                $('#' + title).val(null).trigger('change');
            });
        }
    });
}