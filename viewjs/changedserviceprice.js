var changedPriceLogTable;
var langUrl;
var documentHeight;
var fromDate, toDate;
var serviceName = '';

function view_changedserviceprice() {

    $("#bar").prepend(breadcrumb({
        title: Lang.ChangedServicePriceReport,
        parent: {
            title: Lang.DrugStore,
            url: 'menu/drug.aspx'
        }
    }));
    documentHeight = $(document).height() - 450;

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

    autoCompleteFree('Service', 'serviceauto', "#ServiceName", "#ServiceID"
        , null
        , null, null, null, null);


    fromDate = $("#fromDate").val();
    toDate = $("#toDate").val();

    $(".loader-gif").show();
    serviceName = toInt($("#ServiceID").val()) > 0 ? Lang.FilteredByService + $("#ServiceName").val() : '';
    ShowChangedPriceLog();
    $('#changedpricelog thead').prepend($('#changedpricelog tfoot tr'));

    $('#LoadChangedDrugPrice').click(function () {
        //if (changedPriceLogTable != null) {
        //    changedPriceLogTable.destroy();
        //    changedPriceLogTable = null;
        //}

        fromDate = $("#fromDate").val();
        toDate = $("#toDate").val();

        //$(".loader-gif").show();
        serviceName = toInt($("#ServiceID").val()) > 0 ? Lang.FilteredByService + $("#ServiceName").val() : '';
        $('#changedpricelog').DataTable().ajax.url("service.asmx/GetReport?table=ChangedDrugPriceLog&qd=getservicechangedprice&fromDate=" + fromDate + "&toDate=" + toDate + "&ServiceID=" + toInt($("#ServiceID").val(), -1)).load();
        //ShowChangedPriceLog();
        //$('#changedpricelog thead').prepend($('#changedpricelog tfoot tr'));
    });
}


function ShowChangedPriceLog() {
    var column_width = 90;
    changedPriceLogTable = $('#changedpricelog').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=ChangedDrugPriceLog&qd=getservicechangedprice&fromDate=" + fromDate + "&toDate=" + toDate + "&ServiceID=" + toInt($("#ServiceID").val(), -1),
            async: true,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false,
                width: 30
            },
            { data: 'ServicePriceID', visible: false },
            { data: 'ServiceName' },
            {
                data: 'GenericCode',
                width: column_width
            },
            {
                data: 'IRCCode',
                width: 110
            },
            {
                data: '',
                render: function (data, type, row) {
                    if (row.BuyPricingType == 4)
                        return '<span title="' + Lang.PreviousBuyPrice + ':\n' + numberWithCommasOrNull(toMonetary(row.OldTheLPBP)) + '">' + numberWithCommasOrNull(toMonetary(row.NewTheLPBP)) + '</span>';
                    else
                        return '<span title="' + Lang.PreviousBuyPrice + ':\n' + numberWithCommasOrNull(toMonetary(row.OldFreeBase)) + '">' + numberWithCommasOrNull(toMonetary(row.NewFreeBase)) + '</span>';
                },
                width: column_width
            },
            {
                data: '',
                render: function (data, type, row) {
                    if (row.BuyPricingType == 4)
                        return '<span title="' + Lang.PreviousSalePrice + ':\n' + numberWithCommasOrNull(toMonetary(row.OldTheLPSP)) + '">' + numberWithCommasOrNull(toMonetary(row.NewTheLPSP)) + '</span>';
                    else
                        return '<span title="' + Lang.PreviousSalePrice + ':\n' + numberWithCommasOrNull(toMonetary(row.OldPricingSalePrice)) + '">' + numberWithCommasOrNull(toMonetary(row.NewPricingSalePrice)) + '</span>';
                },
                width: column_width
            },
            {
                data: '',
                render: function (data, type, row) {
                    return '<span title="' + Lang.PreviousConsumerPrice + ':\n' + numberWithCommasOrNull(toMonetary(row.OldConsumerPrice)) + '">' + numberWithCommasOrNull(toMonetary(row.NewConsumerPrice)) + '</span>';
                },
                width: column_width
            },
            {
                data: '',
                render: function (data, type, row) {
                    var price_type = '';
                    switch (row.ChangePriceType) {
                        case 1:
                            price_type = Lang.Update + '-' + Lang.Manual;
                            break;
                        case 2:
                            price_type = Lang.Update + '-' + Lang.taminejtemaeiInsurance;
                            break;
                        case 3:
                            price_type = Lang.Update + '-' + Lang.TTAC;
                            break;
                        case 4:
                            price_type = Lang.ServiceForm;
                            break;
                        case 5:
                            price_type = Lang.PurchaseInvoice;
                            break;
                        case 6:
                            price_type = Lang.Vendor;
                            break;
                        case 7:
                            price_type = Lang.PercentagePricing;
                            break;
                        case 8:
                            price_type = Lang.RestorePercentagePricing;
                            break;
                    }
                    return price_type;
                },
                width: 130,
            },
            {
                data: 'ChangingDate',
                width: 40
            },
            {
                data: 'ChangingTime',
                width: 40
            },
            {
                data: 'Username',
                width: 40,
            },
        ],
        createdRow: function (row, data, index) {
            if ((data.BuyPricingType == 4 && data.OldTheLPBP != data.NewTheLPBP) || (data.BuyPricingType != 4 && data.OldFreeBase != data.NewFreeBase)) {
                $('td:eq(4)', row).css('background-color', '#FF9D9D');
            }
            if ((data.BuyPricingType == 4 && data.OldTheLPSP != data.NewTheLPSP) || (data.BuyPricingType != 4 && data.OldPricingSalePrice != data.NewPricingSalePrice)) {
                $('td:eq(5)', row).css('background-color', '#FF9D9D');
            }
            if (data.OldConsumerPrice != data.NewConsumerPrice) {
                $('td:eq(6)', row).css('background-color', '#FF9D9D');
            }
        },
        //columnDefs: [
        //    {
        //        targets: 7, // index of the 'TheLPSP' column
        //        createdCell: function (td, cellData, rowData, row, col) {
        //            $(td).css('background-color', '#FF9D9D');
        //        }
        //    }
        //],
        select: {
            style: 'multi',
            //selector: 'td:first-child',
            //selector: 'td:not(:nth-child(6))',
        },
        order: [[9, 'desc'], [10, 'desc']],
        paging: true,
        pageLength: 100,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });

            //var totalProfit = 0;
            //changedPriceLogTable.rows({ search: 'applied'}).data().each(function (row) {
            //    var basePrice = row['TheLPSP'];
            //    var newPrice = row['NewPrice'];
            //    var balance = row['Balance'];
            //    if (newPrice != null && basePrice != null) {
            //        totalProfit += (newPrice - basePrice) * balance;
            //    }
            //});
            //$('#totalProfit').text(Lang.TotalPriceIncreasesInUpdate + ": " + numberWithCommasOrNull(toMonetary(totalProfit)));

        },
        footerCallback: function (row, data, start, end, display) {

        },
        dom: 'Brtip',
        buttons: [
            {
                text: Lang.SelectAll,
                action: function () {
                    changedPriceLogTable.rows().select();
                }
            },
            {
                text: Lang.SelectNone,
                action: function () {
                    changedPriceLogTable.rows().deselect();
                }
            },
            {
                extend: 'copy',
                footer: true,
                title: serviceName,
                messageTop: Lang.ServicesListWithPriceChanged + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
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
                title: Lang.ServicesListWithPriceChanged + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: serviceName,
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
                title: Lang.ServicesListWithPriceChanged + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: serviceName,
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
            //{
            //    extend: 'colvis',
            //}
        ],
        language: {
            url: langUrl,
            select: {
                rows: {
                    0: ''
                },
                columns: {
                    0: ''
                },
                cells: {
                    0: ''
                }
            }
        },
        initComplete: function () {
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
            $(".loader-gif").hide();
            //$.ajax({
            //    url: "service.asmx/GetReport?table=ChangedDrugPriceLog&qd=resetlastupdateddrugpricestatus",
            //    type: 'GET',
            //    async: true,
            //});
            if (_options.viewController != interfaceEnum.DrugStore && _options.viewController != interfaceEnum.DrugStoreKu) {
                changedPriceLogTable.column(3).visible(false);
                changedPriceLogTable.column(4).visible(false);
            }
        }
    });

    changedPriceLogTable.on('order.dt search.dt', function () {
        changedPriceLogTable.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
            var data = this.data();
            data.id = rowLoop + 1;
            this.data(data);
        });
    }).draw();
}