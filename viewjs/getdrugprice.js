var changedPriceTable, changedPriceManuallyTable;
var langUrl;
var documentHeight;
var TaminRequested = false;
var TTACRequested = false;
var MaxPriceRequested = false;

function view_getdrugprice() {

    document.title = Lang.UpdateDrugPrice;
    $("#bar").prepend(breadcrumb({
        title: Lang.UpdateDrugPrice,
        parent: {
            title: Lang.DrugStore,
            url: 'menu/drug.aspx'
        }
    }));
    documentHeight = $(document).height() - 450;
    setClassStore();

    $('#UpdatePriceBySite').text(Lang.UpdatePriceBySite);
    $('#ChangePriceManually').text(Lang.ChangePriceManually);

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

    ShowChangedPrice();
    $('#changedprice thead').prepend($('#changedprice tfoot tr'));
    $(".loader-gif").show();
    GetTTACPrice();
    TTACRequested = true;


    $('#Tamin').click(function () {
        if (!TaminRequested) {
            $("#ServersStatus").empty();
            GetTaminPrice();
            TaminRequested = true;
            TTACRequested = false;
            MaxPriceRequested = false;
            return;
        }
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewpricebytamin",
            type: 'GET',
            async: true,
            success: function () {
                $('#changedprice').DataTable().ajax.reload();
                $(".loader-gif").hide();
            },
            error: ajaxError
        });
    });

    function GetTaminPrice() {
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetTaminPrice",
            type: 'GET',
            async: true,
            success: function (result) {
                var status = JSON.parse(result);
                if (!status["Tamin"]) {
                    $("#ServersStatus").append(Lang.ErrorInReceivingTaminEjtemaeiInformation + '-');
                }
                $.ajax({
                    url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewpricebytamin",
                    type: 'GET',
                    async: true,
                    success: function () {
                        $('#changedprice').DataTable().ajax.reload();
                        $(".loader-gif").hide();
                    },
                    error: ajaxError
                });
            },
            error: ajaxError
        });
    }


    $('#TTAC').click(function () {
        if (!TTACRequested) {
            $("#ServersStatus").empty();
            GetTTACPrice();
            TTACRequested = true;
            TaminRequested = false;
            MaxPriceRequested = false;
            return;
        }
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewpricebyttac",
            type: 'GET',
            async: true,
            success: function () {
                $('#changedprice').DataTable().ajax.reload();
                $(".loader-gif").hide();
            },
            error: ajaxError
        });
    });


    function GetTTACPrice() {
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetTTACPrice?ttactype=changed",
            type: 'GET',
            async: true,
            success: function (result) {
                var status = JSON.parse(result);
                if (!status["TTAC"]) {
                    $("#ServersStatus").append(Lang.ErrorInReceivingTTACInformation + '-');
                }
                $.ajax({
                    url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewpricebyttac",
                    type: 'GET',
                    async: true,
                    success: function () {
                        $('#changedprice').DataTable().ajax.reload();
                        $(".loader-gif").hide();
                    },
                    error: ajaxError
                });
            },
            error: ajaxError
        });
    }


    $('#MaxPrice').click(function () {
        if (!MaxPriceRequested) {
            $("#ServersStatus").empty();
            GetAllPrice();
            MaxPriceRequested = true;
            TTACRequested = false;
            TaminRequested = false;
            return;
        }
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewpricebymaxprice",
            type: 'GET',
            async: true,
            success: function () {
                $('#changedprice').DataTable().ajax.reload();
                $(".loader-gif").hide();
            },
            error: ajaxError
        });
    });

    function GetAllPrice() {
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetAllDrug?ttactype=changed",
            type: 'GET',
            async: true,
            success: function (result) {

                var status = JSON.parse(result);
                if (!status["Tamin"]) {
                    $("#ServersStatus").append(Lang.ErrorInReceivingTaminEjtemaeiInformation + '-');
                }
                if (!status["TTAC"]) {
                    $("#ServersStatus").append(Lang.ErrorInReceivingTTACInformation + '-');
                }
                $.ajax({
                    url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewpricebymaxprice",
                    type: 'GET',
                    async: true,
                    success: function () {
                        $('#changedprice').DataTable().ajax.reload();
                        $(".loader-gif").hide();
                    },
                    error: ajaxError
                });
            },
            error: ajaxError
        });
    }
    

    $('#UpdateDrugPrice').click(function () {
        if (!$('#Tamin').is(':checked') && !$('#TTAC').is(':checked') && !$('#MaxPrice').is(':checked')) {
            Growl.Warn(Lang.SelectPricingType, 2500);
            return;
        }
        var selectedData = changedPriceTable.rows({ selected: true }).data();
        if (selectedData.length == 0) {
            Growl.Warn(Lang.NoRowsSelected, 2500);
            return;
        }
        $(".loader-gif").show();
        //var servicePriceIDs = '';
        //var _url = '';
        //if (selectedData.length != changedPriceTable.rows().data().length) {
        //    for (var i = 0; i < selectedData.length; i++) {
        //        servicePriceIDs += selectedData[i]['ServicePriceID'] + (i == selectedData.length - 1 ? '' : ',');
        //    }
        //    //_url = 'service.asmx/GetReport?table=ServicePrice&qd=updateselectedserviceprice&ServicePriceIDs=' + servicePriceIDs + '&UserID=' + _Context.userID;
        //    _url = 'service.asmx/GetReport?table=ServicePrice&qd=updateselectedserviceprice2&UserID=' + _Context.userID;

        //} else {
        //    _url = 'service.asmx/GetReport?table=ServicePrice&qd=updateallserviceprice&UserID=' + _Context.userID;
        //}
        $.ajax({
            url: 'service.asmx/GetReport?table=ServicePrice&qd=updateselectedserviceprice2&UserID=' + _Context.userID,
            type: 'GET',
            async: true,
            success: function () {
                $(".loader-gif").hide();
                Growl.Notice(Lang.Success, 2500);
                location.href = "list.aspx?table=ChangedDrugPriceLog&view=lastchangeddrugprice";
            },
            error: ajaxError
        });
    });

    $('#UpdateDrugPriceManually').click(function () {
        $.ajax({
            url: 'service.asmx/GetReport?table=ChangedDrugPriceManually&qd=getnewpricecount',
            type: 'GET',
            async: true,
            success: function (result) {
                let newPriceCountt = (JSON.parse(result))[0]["TotalRow"];
                if (newPriceCountt > 0) {
                    $(".loader-gif").show();
                    $.ajax({
                        url: 'service.asmx/GetReport?table=ServicePrice&qd=updateselectedservicepricemanually&UserID=' + _Context.userID,
                        type: 'GET',
                        async: true,
                        success: function () {
                            $(".loader-gif").hide();
                            Growl.Notice(Lang.Success, 2500);
                            location.href = "list.aspx?table=ChangedDrugPriceLog&view=lastchangeddrugprice";
                        },
                        error: ajaxError
                    });
                } else {
                    Growl.Warn(Lang.NoNewPriceRegistered, 2500);
                }
            },
            error: ajaxError
        });

    });

    //$.fn.dataTable.ext.search.push(
    //    function (settings, searchData, index, rowData, counter) {
    //        var checked = $('input[name="selected"]').is(':checked');
    //        if (checked) {
    //            var api = new $.fn.dataTable.Api(settings); // Get API instance for table
    //            var node = api.row(index).node();

    //            if ($(node).hasClass('selected')) {
    //                return true;
    //            } else {
    //                return false;
    //            }
    //        }
    //        return true;
    //    }
    //);

    $(".selectSite").click(function () {
        if ($(this).is(":checked")) {
            changedPriceTable.rows().every(function () {
                $(this.node()).toggleClass('hidden', !$(this.node()).hasClass('selected'));
            });
        } else {
            changedPriceTable.rows().every(function () {
                $(this.node()).toggleClass('hidden', false);
            });
        }
    });

    $(".show-ttac-name").click(function () {
        if ($(this).is(":checked")) {
            changedPriceTable.column(4).visible(true);
        } else {
            changedPriceTable.column(4).visible(false);
        }
    });

    //$(".selectManual").click(function () {
    //    if ($(this).is(":checked")) {
    //        changedPriceManuallyTable.rows().every(function () {
    //            $(this.node()).toggleClass('hidden', !$(this.node()).hasClass('selected'));
    //        });
    //    } else {
    //        changedPriceManuallyTable.rows().every(function () {
    //            $(this.node()).toggleClass('hidden', false);
    //        });
    //    }
    //});


    $('input[name="selected"]').on('change', function () {
        changedPriceTable.draw();
    });

    $('#LastChangedPriceLog').click(function () {
        window.open(
            'list.aspx?table=ChangedDrugPriceLog&view=lastchangeddrugprice',
            '_blank'
        );
    });

    $('#ChangedPriceLog').click(function () {
        window.open(
            'list.aspx?table=ChangedDrugPriceLog&view=changeddrugprice',
            '_blank'
        );
    });

    $('#changedpricemanually thead').prepend($('#changedpricemanually tfoot tr'));

    $.ajax({
        url: "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=deleteallchangeddrugpricemanually",
        type: 'GET',
        async: false,
        success: function () {
            ShowChangedPriceManually();
        },
        error: ajaxError
    });

}


function ShowChangedPrice() {
    var column_width = 90;
    changedPriceTable = $('#changedprice').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=getallchangeddrug",
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false,
                render: function (data, type, row) {
                    return '';
                },
                width: 30
            },
            {
                data: null,
                orderable: false,
                width: 30
            },
            { data: 'ServicePriceID', visible: false },
            {
                data: 'DrugName',
                width: column_width
            },
            { data: 'TTACDrugName' },
            {
                data: 'GenericCode',
                width: column_width
            },
            {
                data: 'IRCCode',
                width: 110
            },
            {
                data: 'Available',
                render: function (data, type, row) {
                    return numberWithCommasOrNull(toMonetary(row.Available));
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
                data: 'TaminPrice',
                render: function (data, type, row) {
                    return '<span title="' + Lang.DrugNameInTamin + ':\n' + (row.TaminDrugName ? row.TaminDrugName : '') + '">' + (row.TaminPrice ? numberWithCommasOrNull(toMonetary(row.TaminPrice)) : '') + '</span>';
                },
                width: column_width
            },
            {
                data: 'TTACPrice',
                render: function (data, type, row) {
                    return '<span title="' + Lang.DrugNameInTTAC + ':\n' + (row.TTACDrugName ? row.TTACDrugName : '') + '">' + (row.TTACPrice ? numberWithCommasOrNull(toMonetary(row.TTACPrice)) : '') + '</span>';
                },
                width: column_width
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
                        result = changedPercent.toFixed(2) + '% ' + '<progress class="progress-red" value="' + changedPercent * (-1) + '" max="100"></progress>';
                    }
                    return result;
                },
                width: column_width
            }
        ],
        columnDefs: [
            //{
            //    'targets': 0,
            //    'checkboxes': {
            //        'selectRow': true
            //    }
            //},
            {
                orderable: false,
                className: 'select-checkbox',
                targets: 0
            },
            //{
            //    targets: 4,
            //    visible: false
            //},
            {
                targets: 9, // index of the 'TheLPSP' column
                createdCell: function (td, cellData, rowData, row, col) {
                    $(td).css('background-color', '#FF9D9D');
                }
            }
        ],
        select: {
            style: 'multi',
            selector: 'td:first-child'
            //selector: 'td:not(:nth-child(6))',
        },
        //createdRow: function (row) {
        //    $(row).find(".truncate").each(function () {
        //        $(this).attr("title", $(this).html());
        //    });
        //},
        order: [[3, 'asc']],
        paging: false,
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        drawCallback: function () {
            var api = this.api();
            var startIndex = api.page.info().start;
            api.column(1, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
                cell.innerHTML = index + 1 + startIndex;
            });
            //api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
            //    cell.innerHTML = '';
            //});
        },
        footerCallback: function (row, data, start, end, display) {
      
        },
        dom: 'Blrtip',
        buttons: [
            {
                text: Lang.SelectAll,
                action: function () {
                    $("#selectAlltable1").prop("checked", true);
                    changedPriceTable.rows().select();
                    $.ajax({
                        url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updateallservicestatustrue",
                        type: 'GET',
                        async: true,
                        success: function () {
                            checkDuplicateGenericCode();
                        },
                        error: ajaxError
                    });
                }
            },
            {
                text: Lang.SelectNone,
                action: function () {
                    $("#selectAlltable1").prop("checked", false);
                    changedPriceTable.rows().deselect();
                    $.ajax({
                        url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updateallservicestatusfalse",
                        type: 'GET',
                        async: true,
                        success: function () {

                        },
                        error: ajaxError
                    });
                    changedPriceTable.rows().every(function () {
                        $(this.node()).removeClass('sameDrug');
                    });
                }
            },
            {
                extend: 'copy',
                footer: true,
                messageTop: Lang.DrugsListWithPriceDifferences,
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
                title: Lang.DrugsListWithPriceDifferences,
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
                title: Lang.DrugsListWithPriceDifferences,
                messageTop: '', 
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
            //$(".loader-gif").hide();
        }
    });

    $('#changedprice').on('click', 'td.select-checkbox', function () {
        let servicePriceID = changedPriceTable.row(this).data().ServicePriceID;
        let newPrice = changedPriceTable.row(this).data().NewPrice;
        var toBeUpdated = !$(this).closest('tr').hasClass('selected') ? 1 : 0;
        if (toBeUpdated === 0) {
            $(this).closest('tr').removeClass('sameDrug');
        }
        $.ajax({
            url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updateservicestatus&Flag=" + toBeUpdated + "&SPID=" + servicePriceID + "&NewPrice=" + newPrice,
            type: 'GET',
            async: true,
            success: function () {
                if (toBeUpdated === 1) {
                    changedPriceTable.rows({ selected: true }).every(function (rowIdx, tableLoop, rowLoop) {
                        var data = this.data();
                        if (data.ServicePriceID === servicePriceID && data.NewPrice !== newPrice && toBeUpdated === 1) {
                            checkDuplicateGenericCode();
                            //alert(Lang.DrugsWithSameGenericCodePriceUpdateCaution + '\n\n\n'
                            //    + Lang.DrugName + ': ' + data.DrugName + '     ' + Lang.GenericCode + ': ' + data.GenericCode);
                        }
                    });
                    
                }
            },
            error: ajaxError
        });
    });

    $('#selectAlltable1').click(function (e) {

        var checked = $('input[name="selected_all"]').is(':checked');

        //var checkBoxes = document.getElementById('changedprice').querySelectorAll('input[type=checkbox]');
        let _url = "";
        if (checked) {
            changedPriceTable.rows().select();
            _url = "service.asmx/GetReport?table=ChangedDrugPrice&qd=updateallservicestatustrue";
        } else {
            changedPriceTable.rows().deselect();
            _url = "service.asmx/GetReport?table=ChangedDrugPrice&qd=updateallservicestatusfalse";
        }
        $.ajax({
            url: _url,
            type: 'GET',
            async: true,
            success: function () {
                if (checked) {
                    checkDuplicateGenericCode();
                }
            },
            error: ajaxError
        });
        if (!checked) {
            changedPriceTable.rows().every(function () {
                $(this.node()).removeClass('sameDrug');
            });
        }
        changedPriceTable.draw();
    });

    //$.fn.dataTable.ext.search.push(
    //    function (settings, searchData, index, rowData, counter) {
    //        var checked = $('input[name="selected_all"]').is(':checked');
    //        if (checked) {
    //            var api = new $.fn.dataTable.Api(settings); // Get API instance for table
    //            var node = api.row(index).node();

    //            if ($(node).hasClass('selected')) {
    //                return true;
    //            } else {
    //                return false;
    //            }
    //        }
    //        return true;
    //    }
    //);

    //$('input[name="selected"]').on('change', function () {
    //    changedPriceTable.draw();
    //});


    changedPriceTable.on('order.dt search.dt', function () {
        changedPriceTable.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
            var data = this.data();
            data.id = rowLoop + 1;
            this.data(data);
        });
    }).draw();

    //$('#changedprice').on('click', '#ggg', function () {
    //    debugger;
    //    alert('sdfsdf');
    //    if ($('#select_al:checked').val() === 'on') {
    //        table.rows().select();
    //    }
    //    else {
    //        table.rows().deselect();
    //    }

    //});


    changedPriceTable.MakeCellsEditable({
        "onUpdate": myCallbackFunction,
        "inputCss": 'datatable-input-class',
        "columns": [9], // index of the 'NewPrice' column
        "allowNulls": {
            "columns": [9],
            "errorClass": 'error'
        },
        "confirmationButton": false,
        // could also be two buttons
        //{ 
        //    "confirmCss": 'datatable-confirm-class',
        //    "cancelCss": 'datatable-cancel-class'
        //},
        "inputTypes": [
            {
                "column": 9,
                "type": "number",
                "options": null
            }

        ]
    });

    function myCallbackFunction(updatedCell, updatedRow, oldValue) {

        //console.log("The new value for the cell is: " + updatedCell.data());
        //console.log("The old value for that cell was: " + oldValue);
        //console.log("The values for each cell in that row are: " + updatedRow.data().ServicePriceID);
        if (updatedCell.data() == oldValue || updatedCell.data() === "") {
            updatedRow.data().NewPrice = oldValue;
            return;
        }
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=updatenewprice&SPID=" + updatedRow.data().ServicePriceID + "&newPrice=" + updatedCell.data(),
            type: 'GET',
            async: true,
            success: function () {
                $('#changedprice').DataTable().ajax.reload();
                $(".loader-gif").hide();
                //alert('Success Tamin');
            },
            error: ajaxError
        });
        
    }

    //function destroyTable() {
    //    if ($.fn.DataTable.isDataTable('#myAdvancedTable')) {
    //        table.destroy();
    //        table.MakeCellsEditable("destroy");
    //    }
    //}


}

function checkDuplicateGenericCode() {
    $.ajax({
        url: "service.asmx/GetReport?table=ChangedDrugPrice&qd=getduplicatebygenericcode",
        type: 'GET',
        async: true,
        success: function (result) {
            var duplicates = JSON.parse(result);
            if (duplicates.length > 0) {
                var message = '';
                $("#warningMessage").html('<h5>' + Lang.DrugsWithSameGenericCodePriceUpdateCaution + '</h5>');
                for (const item of duplicates) {
                    message += '<b>' + Lang.DrugName + ':</b> ' + item.DrugName + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>' + Lang.GenericCode + ':</b> ' + item.GenericCode + '<br/>';
                    let rows = changedPriceTable.rows((idx, data) => data.ServicePriceID === item.ServicePriceID);
                    rowNode = rows.nodes();
                    $(rowNode).addClass('sameDrug');
                }
                $("#duplicateDrugs").html(message);
                $(".defaultModal").fadeIn();
            }
        },
        error: ajaxError
    });
}

$(".closeDefaultModal").click(() => {
    $(".defaultModal").fadeOut();
});

autoCompleteFree('ServiceType', 'servicetypeauto', "#ServiceType", "#ServiceTypeID"
    , null
    , null, null, null, null);

autoCompleteFree('ServicePrice', 'servicepriceauto', "#ServiceName", "#ServicePriceID"
    , null
    , function (data, i, n, value) {
        return formatServicePrice(data, null, null);
    }, null, null, null);


$('#LoadDrugPrice').click(function () {
    $(".loader-gif").show();
    $.ajax({
        url: "service.asmx/GetReport?table=ServicePrice&qd=getservicesprice&ServicePriceID=" + toInt($("#ServicePriceID").val(), -1) + "&ServiceTypeID=" + toInt($("#ServiceTypeID").val(), -1),
        type: 'GET',
        async: false,
        success: function () {
            //$(".loader-gif").hide();
        },
        error: ajaxError
    });
    $("#changedpricemanuallytable").show();
    $('#changedpricemanually').DataTable().ajax.reload(function () {
        $(".loader-gif").hide();
    });
});

function ShowChangedPriceManually() {
    var column_width = 90;
    changedPriceManuallyTable = $('#changedpricemanually').DataTable({
        ajax: {
            url: "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=getallchangeddrugmanually",
            dataSrc: ''
        },
        columns: [
            //{
            //    data: null,
            //    orderable: false,
            //    render: function (data, type, row) {
            //        return '';
            //    },
            //    width: 30
            //},
            {
                data: 'row_id',
                defaultContent: "",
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
                data: 'Available',
                render: function (data, type, row) {
                    return numberWithCommasOrNull(toMonetary(row.Available));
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
                        result = changedPercent.toFixed(2) + '% ' + '<progress class="progress-red" value="' + changedPercent * (-1) + '" max="100"></progress>';
                    }
                    return result;
                }
            }
        ],
        columnDefs: [
            //{
            //    'targets': 0,
            //    'checkboxes': {
            //        'selectRow': true
            //    }
            //},
            //{
            //    orderable: false,
            //    className: 'select-checkbox',
            //    targets: 0
            //},
            {
                targets: 7, 
                createdCell: function (td, cellData, rowData, row, col) {
                    $(td).css('background-color', '#FF9D9D');
                }
            }
        ],
        //select: {
        //    style: 'multi',
        //    selector: 'td:first-child'
        //    //selector: 'td:not(:nth-child(6))',
        //},
        //createdRow: function (row) {
        //    $(row).find(".truncate").each(function () {
        //        $(this).attr("title", $(this).html());
        //    });
        //},
        order: [[2, 'asc']],
        paging: true,
        pagingType: 'simple_numbers',
        scrollCollapse: true,
        scrollY: documentHeight,
        processing: true,
        //drawCallback: function () {
            //debugger;
            //var api = this.api();
            //var startIndex = api.page.info().start;
            //api.column(1, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
            //    debugger;
            //    cell.innerHTML = index + 1 + startIndex;
            //});
            //api.column(0, { search: 'applied', order: 'applied' }).nodes().each(function (cell, index) {
            //    cell.innerHTML = '';
            //});
        //},
        //footerCallback: function (row, data, start, end, display) {

        //},
        dom: 'Blrtip',
        buttons: [
            //{
            //    text: Lang.SelectAll,
            //    action: function () {
            //        $("#selectAlltable2").prop("checked", true);
            //        changedPriceManuallyTable.rows().select();
            //        $.ajax({
            //            url: "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=updateallservicemanualstatustrue",
            //            type: 'GET',
            //            async: true,
            //            success: function () {

            //            },
            //            error: ajaxError
            //        });
            //    }
            //},
            //{
            //    text: Lang.SelectNone,
            //    action: function () {
            //        $("#selectAlltable2").prop("checked", false);
            //        changedPriceManuallyTable.rows().deselect();
            //        $.ajax({
            //            url: "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=updateallservicemanualstatusfalse",
            //            type: 'GET',
            //            async: true,
            //            success: function () {

            //            },
            //            error: ajaxError
            //        });
            //    }
            //},
            {
                extend: 'copy',
                footer: true,
                messageTop: Lang.DrugsListWithPriceDifferences,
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
                title: Lang.DrugsListWithPriceDifferences,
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
                title: Lang.DrugsListWithPriceDifferences,
                messageTop: '',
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
        }
    });

    //$('#changedpricemanually').on('click', 'td.select-checkbox', function () {
    //    let servicePriceID = changedPriceManuallyTable.row(this).data().ServicePriceID;
    //    var toBeUpdated = !$(this).closest('tr').hasClass('selected') ? 1 : 0;
    //    $.ajax({
    //        url: "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=updateservicemanualstatus&Flag=" + toBeUpdated + "&SPID=" + servicePriceID,
    //        type: 'GET',
    //        async: true,
    //        success: function () {

    //        },
    //        error: ajaxError
    //    });
    //});

    //$('#selectAlltable2').click(function (e) {

    //    var checked = $('input[name="selected_all2"]').is(':checked');

    //    let _url = "";
    //    if (checked) {
    //        changedPriceManuallyTable.rows().select();
    //        _url = "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=updateallservicemanualstatustrue";
    //    } else {
    //        changedPriceManuallyTable.rows().deselect();
    //        _url = "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=updateallservicemanualstatusfalse";
    //    }
    //    $.ajax({
    //        url: _url,
    //        type: 'GET',
    //        async: true,
    //        success: function () {

    //        },
    //        error: ajaxError
    //    });
    //    changedPriceManuallyTable.draw();
    //});


    changedPriceManuallyTable.on('order.dt search.dt', function () {
        changedPriceManuallyTable.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
            var data = this.data();
            data.row_id = rowLoop + 1;
            this.data(data);
        });
    }).draw();


    changedPriceManuallyTable.MakeCellsEditable({
        "onUpdate": myCallbackFunction,
        "inputCss": 'datatable-input-class',
        "columns": [7], // index of the 'NewPrice' column
        "allowNulls": {
            "columns": [7],
            "errorClass": 'error'
        },
        "confirmationButton": false,
        "inputTypes": [
            {
                "column": 7,
                "type": "number",
                "options": null
            }

        ]
    });

    function myCallbackFunction(updatedCell, updatedRow, oldValue) {
        if (updatedCell.data() == oldValue) {
            updatedRow.data().NewPrice = oldValue;
            return;
        }
        $(".loader-gif").show();
        $.ajax({
            url: "service.asmx/GetReport?table=ChangedDrugPriceManually&qd=updatenewpricemanualy&SPID=" + updatedRow.data().ServicePriceID + "&newPrice=" + updatedCell.data(),
            type: 'GET',
            async: true,
            success: function () {
                $('#changedpricemanually').DataTable().ajax.reload(null, false);
                $(".loader-gif").hide();
            },
            error: ajaxError
        });

    }
}