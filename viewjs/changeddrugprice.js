var changedPriceLogTable;
var langUrl;
var documentHeight;
var fromDate, toDate;
var drugName = '';

function view_changeddrugprice() {

    $("#bar").prepend(breadcrumb({
        title: Lang.ChangedDrugPriceReport,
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

    autoCompleteFree('ServicePrice', 'servicepriceauto', "#ServiceName", "#ServicePriceID"
        , null
        , function (data, i, n, value) {
            return formatServicePrice(data, null, null);
        }, null, null, null);


    fromDate = $("#fromDate").val();
    toDate = $("#toDate").val();

    $(".loader-gif").show();
    drugName = toInt($("#ServicePriceID").val()) > 0 ? Lang.FilteredByDrug + $("#ServiceName").val() : '';
    ShowChangedPriceLog();
    $('#changedpricelog thead').prepend($('#changedpricelog tfoot tr'));

    $('#LoadChangedDrugPrice').click(function () {
        debugger;
        //if (changedPriceLogTable != null) {
        //    changedPriceLogTable.destroy();
        //    changedPriceLogTable = null;
        //}

        fromDate = $("#fromDate").val();
        toDate = $("#toDate").val();

        //$(".loader-gif").show();
        drugName = toInt($("#ServicePriceID").val()) > 0 ? Lang.FilteredByDrug + $("#ServiceName").val() : '';
        $('#changedpricelog').DataTable().ajax.url("service.asmx/GetReport?table=ChangedDrugPriceLog&qd=getallchangeddrugpricelog&fromDate=" + fromDate + "&toDate=" + toDate + "&ServicePriceID=" + toInt($("#ServicePriceID").val(), -1)).load();
        //ShowChangedPriceLog();
        //$('#changedpricelog thead').prepend($('#changedpricelog tfoot tr'));
    });
}


function ShowChangedPriceLog() {
    var column_width = 90;
    changedPriceLogTable = $('#changedpricelog').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=ChangedDrugPriceLog&qd=getallchangeddrugpricelog&fromDate=" + fromDate + "&toDate=" + toDate + "&ServicePriceID=" + toInt($("#ServicePriceID").val(), -1),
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
            { data: 'DrugName' },
            {
                data: 'GenericCode',
                width: column_width
            },
            {
                data: 'IRCCode',
                width: 110
            },
            {
                data: 'Balance',
                render: function (data, type, row) {
                    return numberWithCommasOrNull(toMonetary(row.Balance));
                },
                width: column_width
            },
            {
                data: 'TheLPSP',
                render: function (data, type, row) {
                    return numberWithCommasOrNull(toMonetary(row.TheLPSP));
                },
                width: column_width
            },
            {
                data: 'NewPrice',
                render: function (data, type, row) {
                    return numberWithCommasOrNull(toMonetary(row.NewPrice));
                },
                width: column_width
            },
            {
                data: 'null',
                render: function (data, type, row) {
                    var profit = 0;
                    var basePrice = row['TheLPSP'];
                    var newPrice = row['NewPrice'];
                    var balance = row['Balance'];
                    if (newPrice != null && basePrice != null) {
                        profit = (newPrice - basePrice) * balance;
                    }
                    return numberWithCommasOrNull(toMonetary(profit));
                },
                width: column_width
            },
            {
                data: 'NewPriceType',
                render: function (data, type, row) {
                    var price_type = '';
                    switch (row.NewPriceType) {
                        case 1:
                            price_type = Lang.Manual;
                            break;
                        case 2:
                            price_type = Lang.taminejtemaeiInsurance;
                            break;
                        case 3:
                            price_type = Lang.TTAC;
                            break;
                    }
                    return price_type;
                },
                width: 70,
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
            {
                data: 'null',
                render: function (data, type, row) {
                    var changedPercent = 0;
                    var basePrice = row['TheLPSP'];
                    var newPrice = row['NewPrice'];
                    if (newPrice != null) {
                        if (basePrice != 0) {
                                changedPercent = ((newPrice - basePrice) / basePrice) * 100;
                        }
                    }
                    var result;
                    if (changedPercent >= 0) {
                        result = changedPercent.toFixed(2) + '% ' + '<progress class="progress-green" value="' + changedPercent + '" max="100"></progress>';
                    } else {
                        result = changedPercent.toFixed(2) + '% ' + '<progress class="progress-red" value="' + changedPercent *(-1) + '" max="100"></progress>';
                    }
                    return result;
                }
            }
        ],
        columnDefs: [
            {
                targets: 7, // index of the 'TheLPSP' column
                createdCell: function (td, cellData, rowData, row, col) {
                    $(td).css('background-color', '#FF9D9D');
                }
            }
        ],
        select: {
            style: 'multi',
            //selector: 'td:first-child',
            //selector: 'td:not(:nth-child(6))',
        },
        order: [[10, 'desc'], [11, 'desc']],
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

            var totalProfit = 0;
            changedPriceLogTable.rows({ search: 'applied'}).data().each(function (row) {
                var basePrice = row['TheLPSP'];
                var newPrice = row['NewPrice'];
                var balance = row['Balance'];
                if (newPrice != null && basePrice != null) {
                    totalProfit += (newPrice - basePrice) * balance;
                }
            });
            $('#totalProfit').text(Lang.TotalPriceIncreasesInUpdate + ": " + numberWithCommasOrNull(toMonetary(totalProfit)));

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
                title: drugName,
                messageTop: Lang.DrugsListWithPriceChanged + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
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
                title: Lang.DrugsListWithPriceChanged + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: drugName,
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
                title: Lang.DrugsListWithPriceChanged + ' ' + Lang.FromDate + ' ' + fromDate + ' ' + Lang.ToDate + ' ' + toDate,
                messageTop: drugName,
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