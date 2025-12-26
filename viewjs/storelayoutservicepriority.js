/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

function view_storelayoutservicepriority() {
    // ------------------------------
    // startup code
    // ------------------------------
    showServicePriority();
    $('#changedprice thead').prepend($('#changedprice tfoot tr'));
}

function showServicePriority() {

    var documentHeight = $(document).height() - 450;
    var langUrl;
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

    var storeid = $("#StoreID").val();
    var id = $("#StoreLayoutID").val();
    if (!id)
        id = 0;

    $.ajax({
        url: "service.asmx/GetReport?table=StoreServiceDef&qd=rearrangestoreservicedefpriority&StoreLayoutID=" + id,
        type: 'GET',
        async: false,
        success: function () {
            
        },
        error: ajaxError
    });

    changedPriceTable = $('#changedprice').DataTable({
        ajax: {
            url: 'service.asmx/GetReport?table=Storelayout&qd=getstorelayoutservicepriority&StoreLayoutID=' + id + '&StoreID=' + storeid,
            dataSrc: ''
        },
        columns: [
            {
                data: null,
                orderable: false,
                width: 30
            },
            { data: 'StoreServiceDefID', visible: false },
            {
                data: 'ServiceTitle',
                orderable: false,
                width: 200
            },
            {
                data: 'Priority',
                orderable: false,
                width: 30
            },

        ],
        columnDefs: [
            {
                targets: 3, // index of the 'Priority' column
                createdCell: function (td, cellData, rowData, row, col) {
                    $(td).css('background-color', '#FF9D9D');
                }
            }
        ],
        rowReorder: true,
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
        //order: [[3, 'asc']],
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

        },
        dom: 'Blrtip',
        buttons: [],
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
        }
    });

    changedPriceTable.on('row-reorder', function (e, diff, edit) {
        var storeServiceDefID = edit.triggerRow.data()["StoreServiceDefID"];
        var newPriority = 0;
        for (var i = 0, ien = diff.length; i < ien; i++) {
            var rowData = changedPriceTable.row(diff[i].node).data();
            if (i == 0 && storeServiceDefID == rowData["StoreServiceDefID"]) {
                newPriority = changedPriceTable.row(diff[i+1].node).data()["Priority"];
                break;
            }
            if (i == ien - 1 && storeServiceDefID == rowData["StoreServiceDefID"]) {
                newPriority = changedPriceTable.row(diff[i-1].node).data()["Priority"] + 1;
                break;
            }
        }
        if (newPriority > 0 && diff.length > 0) {
            $.ajax({
                url: "service.asmx/GetReport?table=StoreServiceDef&qd=updatestoreservicedefpriority&StoreLayoutID=" + id + "&StoreServiceDefID=" + storeServiceDefID + "&Priority=" + newPriority,
                type: 'GET',
                async: true,
                success: function () {
                    $('#changedprice').DataTable().ajax.reload();
                },
                error: ajaxError
            });
        }

    });

    changedPriceTable.on('order.dt search.dt', function () {
        changedPriceTable.rows({ search: 'applied', order: 'applied' }).every(function (rowIdx, tableLoop, rowLoop) {
            var data = this.data();
            data.id = rowLoop + 1;
            this.data(data);
        });
    }).draw();


    changedPriceTable.MakeCellsEditable({
        "onUpdate": myCallbackFunction,
        "inputCss": 'datatable-input-class',
        "columns": [3], // index of the 'Priority' column
        "allowNulls": {
            "columns": [3],
            "errorClass": 'error'
        },
        "confirmationButton": false,
        "inputTypes": [
            {
                "column": 3,
                "type": "number",
                "options": null
            }

        ]
    });

    function myCallbackFunction(updatedCell, updatedRow, oldValue) {
        if (updatedCell.data() == oldValue || updatedCell.data() === "") {
            updatedRow.data().Priority = oldValue;
            return;
        }
        if (updatedCell.data() <= 0) {
            updatedRow.data().Priority = oldValue;
            alert(Lang.GreaterThanZero);
            return;
        }
        $.ajax({
            url: "service.asmx/GetReport?table=StoreServiceDef&qd=updatestoreservicedefpriority&StoreLayoutID=" + id + "&StoreServiceDefID=" + updatedRow.data().StoreServiceDefID + "&Priority=" + updatedCell.data(),
            type: 'GET',
            async: true,
            success: function () {
                $('#changedprice').DataTable().ajax.reload();
            },
            error: ajaxError
        });

    }


}
