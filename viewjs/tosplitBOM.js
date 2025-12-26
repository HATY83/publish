/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-11: file created
*/
function view_tosplitbom() {
    makeChosen();
    $("#tableItems").smartTable();
    // $("#tableBOMSalaryAndOverhead").smartTable();
    var cnt = 0, cnt1 = 0, mID = -1;

    function updateTotal() {
        var sumPrice = 0, sumAmount = 0, sumOverheadAndSalaryValue = 0, sumOverheadAndSalaryPrice = 0;
        //$('.total').each(function (index, value) {
        //    sumPrice += toFloat($(value).val(), 0);
        //});

        $('.bomsalaryandoverheadprice').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // bsaop_1  -->  1
            var v = toFloat($('#v_' + id).val(), 0); // value

            sumOverheadAndSalaryPrice += (v * toFloat($(value).val(), 0));
        });

        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });

        $('.value').each(function (index, value) {
            sumOverheadAndSalaryValue += toFloat($(value).val(), 0);
        });

        //$('#TotalPrice').val((sumPrice + sumOverheadAndSalaryPrice).toFixed(_Context.decimalPoints));
        $('#TotalAmount').val(sumAmount + sumOverheadAndSalaryValue);
        commaInputsSet();
    }
    function updatePrice(was) {
        var id = $(was).attr('id');
        id = id.substring(2); // d_1  -->  1
        var unitCarrency = toFloat($('#ucc_' + id).val(), 1);
        $('#t_' + id).val((toFloat($('#p_' + id).val(), 0) * toFloat($('#a_' + id).val(), 0) * unitCarrency).toFixed(_Context.decimalPoints)); // total
        updateTotal();
    }
    function autoPostPack(event, data, formatted) {
        var id = $(event.target).attr('id');
        $(event.target).next().val(data[0]); // CommodityID
        id = id.substring(id.indexOf('_') + 1); // d_1  -->  1
        $('#p_' + id).val(0); // price
        $('#a_' + id).val(1); // amount
        $('#t_' + id).val(0); // total
        updateTotal();
    }
    function setAutoCompletes() {
        $('.storeservicename').unautocomplete();
        $('.unitname').unautocomplete();
        $('#tableItems .storeservicename').each(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_') + 1);
            var unitName = $('#u_' + id);
            var storeServiceId = $('#ssi_' + id).val();
            if (storeServiceId > 0) {
                $(unitName).unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=returnunitsauto&StoreServiceID=' + storeServiceId;
                autoComplete('Units', 'returnunitsauto', unitName, "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            $('#a_' + id1).next().text('x')
                            $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            $('#a_' + id1).next().text(' ')
                            $('#ucc_' + id1).val('1');
                        }
                    }
                    , null, null, null, _autourl1);
            }
        });
        var _autourl = 'get.aspx?op=Auto&table=BOM&qd=storeservicesauto&StoreID=' + $('#StoreID').val() + '&BuyerID=-1' + appendTime();
        autoCompleteFree('Service', 'storeservicesauto', "#tableItems .storeservicename", "#justfurfun"
            , function (event, data, formatted) {
                $(event.target).next().val(data[0]); // ID
                var id = $(event.target).attr('id');
                id = id.substring(id.indexOf('_') + 1);
                $('#a_' + id).val(1);
                $('#u_' + id).next().val(data[6]); // unitid
                $('#u_' + id).val(data[7]); // unitname
                if (data[24] != 4) { // ProfitPercent
                    $('#p_' + id).val(numberWithCommas((toFloat(toMonetary(data[10]), 0.0)).toFixed(_Context.decimalPoints))); // FreeBase
                } else {
                    $('#p_' + id).val(numberWithCommas((toFloat(toMonetary(data[14]), 0.0)).toFixed(_Context.decimalPoints))); // TheLBP
                }
                $("#tableItems tr:last .unitname").unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=returnunitsauto&StoreServiceID=' + data[0];
                autoComplete('Units', 'returnunitsauto', "#tableItems tr:last .unitname", "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            $('#ucc_' + id1).val('1');
                        }
                    }
                    , null, null, null, _autourl1);
            }
            , function (data, i, n, value) {
                return formatService(data);
            }, null, null, _autourl);
    }
    function setBOMSalaryAndOverheadAutoCompletes() {
        $('.salaryandoverheadname').unautocomplete();
        var _autourl = 'get.aspx?op=Auto&table=SalaryAndOverhead&qd=salaryandoverheadauto' + appendTime();
        autoCompleteFree('SalaryAndOverhead', 'salaryandoverheadauto', "#tableBOMSalaryAndOverhead .salaryandoverheadname", "#justfurfun"
            , function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
            }
            , function (data, i, n, value) {
                return data[1];
            }, null, null, _autourl);


        autoCompleteTreePath("#tableBOMSalaryAndOverhead .treepathname", "#justfurfun", "#tableBOMSalaryAndOverhead .madesel", null, function (event, data, formatted) {
            $(event.target).next().val(data[0]); // ID
        });
    }
    function accessAutoCompletes() {
        //var more = getAccessID("store", "ID");
        //if (more != "") {
        //    var _autourl = 'get.aspx?op=Auto&table=Stores&qd=enumauto&more=' + more + appendTime();
        //    autoComplete('Stores', 'enumauto', "#StoreName", "#StoreID"
        //                    , autoPostPack
        //                    , function (data, i, n, value) {
        //                        return '<div dir=rtl><b>' + data[1] + '</b>';
        //                    }, null, null, _autourl);
        //}
        //else
        //autoComplete('Stores', 'storeauto', "#StoreName", "#StoreID");
        autoCompleteNew({
            table: 'Stores', qd: 'storeauto', textInput: "#StoreName", hiddenInput: "#StoreID"
            , postback: setAutoCompletes, allowNull: true
        });
        if (mID == -1)
            setDefault('Stores', 'firststore', "#StoreName", "#StoreID");
        else {
            if (!hasValuePositive($("#StoreID").val())) {
                $("#StoreID").val(0);
                $("#StoreName").val(Lang.Null);
            }
        }
    }
    function addRow(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt + 1)
            + '</td>';

        row += '<td data-th="' + Lang.CommodityName + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="ssn_' + cnt + '" name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control input-sm"/>'
            + '<input type="hidden" id="ssi_' + cnt + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '">'
            + '<input type="text" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname form-control input-sm align-center" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        /*row += '<td data-th="' + Lang.Num + '">'
            + '<input type="text" id="a_' + cnt + '" name="Amount" value="' + getNodeVal(node, "Amount") + '" class="amount form-control input-sm align-center" />'
            + '</td>';*/

        row += '<td data-th="' + Lang.Num + '">'
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="a_' + cnt + '" name="Amount" value="' + getNodeVal(node, "Amount", 0) + '" class="amount form-control width-100-percent min-width-50 align-center" />'
            + '<span class="input-group-addon no-left-border no-right-border hidden">x</span>'
            + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="' + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control width-50 align-center hidden" />'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="p_' + cnt + '" name="Price" value="' + getNodeVal(node, "Price") + '" class="price percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        //row += '<td data-th="' + Lang.TotalPrice + '">'
        //    + '<input type="text" id="t_' + cnt + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "Amount", 0) * toFloat(getNodeVal(node, "UnitCurrencyConverter", 1), 1)).toFixed(_Context.decimalPoints) + '"'
        //    + 'class="total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
        //    + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text" id="co_' + cnt + '" name="Comments" value="' + getNodeVal(node, "Comments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        setValue('.BOMItemType');
        setValue('.RawMaterialType');
        return row;
    }

    function addBOMSalaryAndOverhead(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt1 + 1)
            + '</td>';

        row += '<td data-th="' + Lang.SalaryAndOverhead + '">'
            + '<input type="hidden" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="saon_' + cnt1 + '" name="SalaryAndOverheadName" value="' + getNodeVal(node, "SalaryAndOverheadName") + '" class="salaryandoverheadname form-control input-sm"/>'
            + '<input type="hidden" id="saoi_' + cnt1 + '" name="SalaryAndOverheadID" value="' + getNodeVal(node, "SalaryAndOverheadID") + '" />'
            + '</td>';


        row += '<td data-th="' + Lang.Value + '">'
            + '<input type="text" id="v_' + cnt1 + '" name="Value" value="' + getNodeVal(node, "Value") + '" class="value percent validate[custom[float]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="bsaop_' + cnt1 + '" name="BOMSalaryAndOverheadPrice" value="' + getNodeVal(node, "BOMSalaryAndOverheadPrice") + '" class="bomsalaryandoverheadprice monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';


        row += '<td data-th="' + Lang.Type + '">'
            + '<select id="bsaot_' + cnt1 + '"  class="BOMSalaryAndOverheadType" name="BOMSalaryAndOverheadType" v="' + getNodeVal(node, "BOMSalaryAndOverheadType") + '" >'
            + '<option value="1">' + Lang.Indirect + '</option>'
            + '<option value="0">' + Lang.Direct + '</option>'
            + '</select>'
            + '</td>';


        if (recordProductionOverheadAndSalaryWithProductPurchase == 1) {
            row += '<td data-th="' + Lang.TopicName + '">'
                + '<input type="text" id="TreePathName" name="TreePathName" value="' + getNodeVal(node, "TreePathName") + '" class="form-control input-sm treepathname" />'
                + '<input type="hidden" id="TreePath" class="treepath" name="TreePath" value="' + getNodeVal(node, "TreePath") + '" />'
                + '</td>';
        }

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text" id="bsaoco_' + cnt1 + '" name="BOMSalaryAndOverheadComments" value="' + getNodeVal(node, "BOMSalaryAndOverheadComments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removebomsalaryandoverhead" id="rb_' + cnt1 + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt1++;
        setValue('.BOMSalaryAndOverheadType');
        return row;
    }

    // ------------------------------
    // startup code
    // ------------------------------
    mID = toInt($('#MasterID').val(), -1);
    // processPrintButton(0, 3, mID);
    var recordProductionOverheadAndSalaryWithProductPurchase = 0; //toInt(getSettings('RecordProductionOverheadAndSalaryWithProductPurchase'), 0);
    if (recordProductionOverheadAndSalaryWithProductPurchase == 0) {
        $('.treepathnaetd').hide();
    }
    dateSelect('.dateSelect');

    accessAutoCompletes();
    tabify("#detailForm");

    // DetailForm
    fillTable("get.aspx?op=GetXml&qd=bomitems&BOMID=" + mID, '#tableItems', addRow);
    setValue('.BOMItemType');
    setValue('.RawMaterialType');
    fillTable("get.aspx?op=GetXml&qd=bomsalaryandoverhead&BOMID=" + mID, '#tableBOMSalaryAndOverhead', addBOMSalaryAndOverhead);
    setValue('.BOMSalaryAndOverheadType');
    $('.bomsalaryandoverheadprice,#tableBOMSalaryAndOverhead .value').blur(function () {
        var id = $(this).attr('id');
        id = id.substring(2);
        if ($(this).val().includes('%')) {
            $('#bsaop_' + id).val(0);
            $('#bsaop_' + id).attr("disabled", "disabled");
        }
        else {
            $('#bsaop_' + id).removeAttr("disabled");
        }
    });
    $('.bomsalaryandoverheadprice, .value, .salaryandoverheadname').blur(function () { updatePrice(this); });
    setAutoCompletes();
    setBOMSalaryAndOverheadAutoCompletes();
    percentInputsSet();
    changeSalaryAndOverheadPriceBaseValue();
    doMore();

    function doMore() {
        function removeRow($who) {
            var id = $who.attr('id'); // r_1
            id = id.substring(2); // r_1  -->  1
            $('#ssn_' + id).val(""); // serviceName
            $('#ssn_' + id).next().val(-1); // Storeserviceid
            $('#p_' + id).val(''); // price
            $('#a_' + id).val(-1); // price
            $who.parent().parent().hide();
            Growl.Notice(Lang.DeletedSuccessfully);
            updateTotal();
        }

        function removeBOMSalaryAndOverhead($who) {
            var id = $who.attr('id'); // rb_1
            id = id.substring(3); // rb_1  -->  1
            $('#saon_' + id).val(""); // SalaryAndOverheadName
            $('#saoi_' + id).val(-1); // SalaryAndOverheadid
            $('#bsaop_' + id).val(''); // price
            $('#v_' + id).val(-1); // price
            $who.parent().parent().hide();
            Growl.Notice(Lang.DeletedSuccessfully);
            updateTotal();
        }

        $('.remove').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeRow(element);
            }, Lang.ConfirmDelete);
        });

        $('.removebomsalaryandoverhead').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeBOMSalaryAndOverhead(element);
            }, Lang.ConfirmDelete);
        });

        $('.addbomitem').click(function () {
            var table = $("#tableItems");
            $('tr:last', table).after(addRow(null));
            disableKeydownOnLastInputByName('Comments');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            setAutoCompletes();
            $('.remove', lastRow).click(function () {
                removeRow($(this));
            });
            $('.price, .amount, .discount, .unitname, .storeservicename', lastRow).blur(function () { updatePrice(this); });
            commaInputs();
            setTimeout(function () {
                $("#tableItems tr:last .storeservicename").focus();
            }, 10);
        });
        $('.addbomsalaryandoverhead').click(function () {
            var table = $("#tableBOMSalaryAndOverhead");
            var lastTreePathName = $("#tabBOMSalaryAndOverhead tr:last .treepathname").val();
            var LastTreePath = $("#tabBOMSalaryAndOverhead tr:last .treepath").val();

            $('tr:last', table).after(addBOMSalaryAndOverhead(null));
            $("#tabBOMSalaryAndOverhead tr:last .treepathname").val(lastTreePathName);
            $("#tabBOMSalaryAndOverhead tr:last .treepath").val(LastTreePath);

            disableKeydownOnLastInputByName('BOMSalaryAndOverheadComments');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            setBOMSalaryAndOverheadAutoCompletes();
            $('.removebomsalaryandoverhead', lastRow).click(function () {
                removeBOMSalaryAndOverhead($(this));
            });
            $('.bomsalaryandoverheadprice, .value, .storeservicename', lastRow).blur(function () { updatePrice(this); });
            commaInputs();
            setTimeout(function () {
                $("#tabBOMSalaryAndOverhead tr:last .salaryandoverheadname").focus();
            }, 10);
        });
        autoCompleteFree('ServicePrice', 'servicepriceautoall', "#ServiceName", "#ServicePriceID"
            , null
            , function (data, i, n, value) {
                return data[1];
            });
        autoCompleteFree('ProductionLine', 'productionlineauto', "#ProductionLineName", "#ProductionLineID"
            , null
            , function (data, i, n, value) {
                return data[1];
            });

        autoCompleteFree('Task', 'starttaskauto', "#StoreDraftWorkflowTaskName", "#StoreDraftWorkflowTaskID"
            , null
            , function (data, i, n, value) {
                return data[1];
            }, null, null, null, null, 'Type=6');

        autoCompleteFree('Task', 'starttaskauto', "#PurchaseWorkflowTaskName", "#PurchaseWorkflowTaskID"
            , null
            , function (data, i, n, value) {
                return data[1];
            }, null, null, null, null, 'Type=2');
        updateTotal();
        insertValidation();
        //monetaryInputsSet(null, '#RequestDate');
        commaInputs();
    }

    $('#StoreName').focus();
    setTimeout(function () {
        $('#ServiceName').focus();
    }, 5);

    dateSelect('.dateSelect');

    $('#StartDate, #EndDate').blur(function () {
        var date = $(this).val();
        if (date) {
            var ok = getServerValue('checkbomdaterangeconflict', 'BOM', '&Date=' + date + '&ServicePriceID=' + $('#ServicePriceID').val() + '&BOMID=' + $('#MasterID').val());
            if (ok == 1) {
                Growl.Error(Lang.ConvertionDateRangeConflict);
                $(this).val('');
                $(this).focus();
            }
        }
    });

    function changeSalaryAndOverheadPriceBaseValue() {
        $('#tableBOMSalaryAndOverhead .value').each(function () {
            var id = $(this).attr('id');
            id = id.substring(2);
            if ($(this).val().includes('%')) {
                $('#bsaop_' + id).val(0);
                $('#bsaop_' + id).attr("disabled", "disabled");
            }
            else {
                $('#bsaop_' + id).removeAttr("disabled");
            }
        });
    }
}