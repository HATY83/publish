/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-11: file created
*/
function view_combinedbom() {
    makeChosen();
    $("#tableItems").smartTable();
    $("#tableProductItems").smartTable();
    // $("#tableBOMSalaryAndOverhead").smartTable();
    var cnt = 0, cnt1 = 0, cnt2 = 0, cnt3 = 0, pcnt = 0, mID = -1;

    function updateTotal() {
        var sumDirectPrice = 0, sumIndirectPrice = 0, sumAmount = 0, sumOverheadAndSalaryValue = 0, sumOverheadAndSalaryPrice = 0;
        $('#tableItems .total').each(function (index, value) {
            sumDirectPrice += toFloat($(value).val(), 0);
        });

        $('#tableIndirectMaterial .total').each(function (index, value) {
            sumIndirectPrice += toFloat($(value).val(), 0);
        });

        $('.bomsalaryandoverheadprice').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // bsaop_1  -->  1
            var v = toFloat($('#v_' + id).val(), 0); // value
            if ($('#v_' + id).val().indexOf('%') < 0)
                sumOverheadAndSalaryPrice += (v * toFloat($(value).val(), 0));
            else {
                sumOverheadAndSalaryPrice += (sumDirectPrice * v / 100);
            }
        });

        $('.bomoverheadprice').each(function (index, value) {
            var id = $(value).attr('id');
            id = id.substring(id.indexOf('_', 0) + 1); // bsaop_1  -->  1
            var v = toFloat($('#v2_' + id).val(), 0); // value
            if ($('#v2_' + id).val().indexOf('%') < 0)
                sumOverheadAndSalaryPrice += (v * toFloat($(value).val(), 0));
            else {
                sumOverheadAndSalaryPrice += (sumDirectPrice * v / 100);
            }
        });

        $('.amount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });

        $('.value').each(function (index, value) {
            var val = $(value).val();
            if (val.indexOf('%') < 0) {
                sumOverheadAndSalaryValue += toFloat($(value).val(), 0);
            }
        });

        $('#TotalPrice').val((sumDirectPrice + sumIndirectPrice + sumOverheadAndSalaryPrice).toFixed(_Context.decimalPoints));
        $('#TotalAmount').val(sumAmount + sumOverheadAndSalaryValue);
        commaInputsSet();
    }
    function updateProductTotal() {
        var sumPrice = 0, sumAmount = 0, sumOverheadAndSalaryValue = 0, sumOverheadAndSalaryPrice = 0;
        //$('.total').each(function (index, value) {
        //    sumPrice += toFloat($(value).val(), 0);
        //});

        //$('.bomsalaryandoverheadprice').each(function (index, value) {
        //    var id = $(value).attr('id');
        //    id = id.substring(id.indexOf('_', 0) + 1); // bsaop_1  -->  1
        //    var v = toFloat($('#v_' + id).val(), 0); // value

        //    sumOverheadAndSalaryPrice += (v * toFloat($(value).val(), 0));
        //});

        $('.pamount').each(function (index, value) {
            sumAmount += toFloat($(value).val(), 0);
        });

        //$('.value').each(function (index, value) {
        //    sumOverheadAndSalaryValue += toFloat($(value).val(), 0);
        //});

        //$('#TotalPrice').val((sumPrice + sumOverheadAndSalaryPrice).toFixed(_Context.decimalPoints));
        //$('#TotalAmount').val(sumAmount + sumOverheadAndSalaryValue);
        commaInputsSet();
    }
    function updateProductPrice(was) {
        var id = $(was).attr('id');
        id = id.substring(2); // d_1  -->  1
        var unitCarrency = toFloat($('#pucc_' + id).val(), 1);
        $('#pt_' + id).val((toFloat($('#pp_' + id).val(), 0) * toFloat($('#pa_' + id).val(), 0) * unitCarrency).toFixed(_Context.decimalPoints)); // total
        updateProductTotal();
    }
    function updatePrice(was) {
        var id = $(was).attr('id');
        id = id.substring(2); // d_1  -->  1
        var unitCarrency = toFloat($('#ucc_' + id).val(), 1);
        $('#t_' + id).val((toFloat($('#p_' + id).val(), 0) * toFloat($('#a_' + id).val(), 0) * unitCarrency).toFixed(_Context.decimalPoints)); // total
        updateTotal();
    }
    function updateIndirectMaterialPrice(was) {
        var id = $(was).attr('id');
        id = id.substring(3); // d_1  -->  1
        var unitCarrency = toFloat($('#ucc2_' + id).val(), 1);
        $('#t2_' + id).val((toFloat($('#p2_' + id).val(), 0) * toFloat($('#a2_' + id).val(), 0) * unitCarrency).toFixed(_Context.decimalPoints)); // total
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
        $('#tableItems .stores  ervicename').each(function () {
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

        $('#tableIndirectMaterial .storeservicename').each(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_') + 1);
            var unitName = $('#u2_' + id);
            var storeServiceId = $('#ssi2_' + id).val();
            if (storeServiceId > 0) {
                $(unitName).unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=returnunitsauto&StoreServiceID=' + storeServiceId;
                autoComplete('Units', 'returnunitsauto', unitName, "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            $('#a2_' + id1).next().text('x')
                            $('#ucc2_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            $('#a2_' + id1).next().text(' ')
                            $('#ucc2_' + id1).val('1');
                        }
                    }
                    , null, null, null, _autourl1);
            }
        });
        var _autourl = 'get.aspx?op=Auto&table=BOM&qd=storeservicesauto&StoreID=' + $('#StoreID').val() + '&BuyerID=-1' + appendTime();
        autoCompleteFree('Service', 'storeservicesauto', "#tableIndirectMaterial .storeservicename", "#justfurfun"
            , function (event, data, formatted) {
                $(event.target).next().val(data[0]); // ID
                var id = $(event.target).attr('id');
                id = id.substring(id.indexOf('_') + 1);
                $('#a2_' + id).val(1);
                $('#u2_' + id).next().val(data[6]); // unitid
                $('#u2_' + id).val(data[7]); // unitname
                if (data[24] != 4) { // ProfitPercent
                    $('#p2_' + id).val(numberWithCommas((toFloat(toMonetary(data[10]), 0.0)).toFixed(_Context.decimalPoints))); // FreeBase
                } else {
                    $('#p2_' + id).val(numberWithCommas((toFloat(toMonetary(data[14]), 0.0)).toFixed(_Context.decimalPoints))); // TheLBP
                }
                $("#tableIndirectMaterial tr:last .unitname").unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=returnunitsauto&StoreServiceID=' + data[0];
                autoComplete('Units', 'returnunitsauto', "#tableIndirectMaterial tr:last .unitname", "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            $('#ucc2_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            $('#ucc2_' + id1).val('1');
                        }
                    }
                    , null, null, null, _autourl1);
            }
            , function (data, i, n, value) {
                return formatService(data);
            }, null, null, _autourl);
    }
    function setAutoCompletesProduct() {
        $('.pstoreservicename').unautocomplete();
        $('.punitname').unautocomplete();
        $('#tableProductItems .pstoreservicename').each(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_') + 1);
            var unitName = $('#pu_' + id);
            var storeServiceId = $('#pssi_' + id).val();
            if (storeServiceId > 0) {
                $(unitName).unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=returnunitsauto&StoreServiceID=' + storeServiceId;
                autoComplete('Units', 'returnunitsauto', unitName, "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            $('#pa_' + id1).next().text('x')
                            $('#pucc_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            $('#pa_' + id1).next().text(' ')
                            $('#pucc_' + id1).val('1');
                        }
                    }
                    , null, null, null, _autourl1);
            }
        });
        var _autourl = 'get.aspx?op=Auto&table=BOM&qd=storeservicesauto&StoreID=' + $('#StoreID').val() + '&BuyerID=-1' + appendTime();
        autoCompleteFree('Service', 'storeservicesauto', "#tableProductItems .pstoreservicename", "#justfurfun"
            , function (event, data, formatted) {
                $(event.target).next().val(data[0]); // ID
                var id = $(event.target).attr('id');
                id = id.substring(id.indexOf('_') + 1);
                $('#pa_' + id).val(1);
                $('#pu_' + id).next().val(data[6]); // unitid
                $('#pu_' + id).val(data[7]); // unitname
                if (data[24] != 4) { // ProfitPercent
                    $('#pp_' + id).val(numberWithCommas((toFloat(toMonetary(data[10]), 0.0)).toFixed(_Context.decimalPoints))); // FreeBase
                } else {
                    $('#pp_' + id).val(numberWithCommas((toFloat(toMonetary(data[14]), 0.0)).toFixed(_Context.decimalPoints))); // TheLBP
                }
                $("#tableProductItems tr:last .punitname").unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=returnunitsauto&StoreServiceID=' + data[0];
                autoComplete('Units', 'returnunitsauto', "#tableProductItems tr:last .punitname", "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            $('#pucc_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            $('#pucc_' + id1).val('1');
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
        var more = "ISNULL(DirectSalary,0)=1";
        var _autourl = 'get.aspx?op=Auto&table=SalaryAndOverhead&qd=salaryandoverheadauto' + appendTime();
        autoCompleteFree('SalaryAndOverhead', 'salaryandoverheadauto', "#tableBOMSalaryAndOverhead .salaryandoverheadname", "#justfurfun"
            , function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
            }
            , function (data, i, n, value) {
                return data[1];
            }, null, more, _autourl);


        autoCompleteTreePath("#tableBOMSalaryAndOverhead .treepathname", "#justfurfun", "#tableBOMSalaryAndOverhead .madesel", null, function (event, data, formatted) {
            $(event.target).next().val(data[0]); // ID
        });

        var more1 = "ISNULL(DirectSalary,0)=0";
        var _autourl1 = 'get.aspx?op=Auto&table=SalaryAndOverhead&qd=salaryandoverheadauto' + appendTime();
        autoCompleteFree('SalaryAndOverhead', 'salaryandoverheadauto', "#tableOverhead .salaryandoverheadname", "#justfurfun"
            , function (event, data, formatted) {
                var id1 = $(event.target).attr('id');
                id1 = id1.substring(id1.indexOf('_') + 1);
                $(event.target).next().val(data[0]); // ID
            }
            , function (data, i, n, value) {
                return data[1];
            }, null, more1, _autourl1);


        autoCompleteTreePath("#tableBOMSalaryAndOverhead .treepathname", "#justfurfun", "#tableOverhead .madesel", null, function (event, data, formatted) {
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
            + '<input type="hidden" id="bot_' + cnt + '" name="BuildOrderType" value="0" />'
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
            + '<input type="text" id="p_' + cnt + '" name="Price" value="' + getNodeVal(node, "Price") + '" class="price monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.TotalPrice + '">'
            + '<input type="text" id="t_' + cnt + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "Amount", 0) * toFloat(getNodeVal(node, "UnitCurrencyConverter", 1), 1)).toFixed(_Context.decimalPoints) + '"'
            + 'class="total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
            + '</td>';

        //row += '<td data-th="' + Lang.Type + '">'
        //    + '<select id="bit_' + cnt + '"  class="BOMItemType" name="BOMItemType" v="' + getNodeVal(node, "BOMItemType") + '" >'
        //    + '<option value="0">' + Lang.Direct + '</option>'
        //    + '<option value="1">' + Lang.Indirect + '</option>'
        //    + '</select>'
        //    + '</td>';

        row += '<td data-th="' + Lang.RawMaterialType + '">'
            + '<input type="hidden" name="BOMItemType" value="0"/>'
            + '<select id="bit_' + cnt + '"  class="RawMaterialType" name="RawMaterialType" v="' + getNodeVal(node, "RawMaterialType") + '" >'
            + '<option value="0">' + Lang.RawMaterial + '</option>'
            + '<option value="1">' + Lang.SemiMade + '</option>'
            + '</select>'
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text" id="co_' + cnt + '" name="Comments" value="' + getNodeVal(node, "Comments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove xls-none">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        setValue('.RawMaterialType');
        return row;
    }

    function addProductRow(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (pcnt + 1)
            + '</td>';

        row += '<td data-th="' + Lang.CommodityName + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="pssn_' + pcnt + '" name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="pstoreservicename form-control input-sm"/>'
            + '<input type="hidden" id="pssi_' + pcnt + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" />'
            + '<input type="hidden" id="pbot_' + pcnt + '" name="BuildOrderType" value="1" />'
            + '<input type="hidden" name="RawMaterialType" />'
            + '<input type="hidden" name="BOMItemType" />'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '">'
            + '<input type="text" id="pu_' + pcnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="punitname form-control input-sm align-center" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        /*row += '<td data-th="' + Lang.Num + '">'
            + '<input type="text" id="a_' + pcnt + '" name="Amount" value="' + getNodeVal(node, "Amount") + '" class="amount form-control input-sm align-center" />'
            + '</td>';*/

        row += '<td data-th="' + Lang.Num + '">'
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="pa_' + pcnt + '" name="Amount" value="' + getNodeVal(node, "Amount", 0) + '" class="pamount form-control width-100-percent min-width-50 align-center" />'
            + '<span class="input-group-addon no-left-border no-right-border hidden">x</span>'
            + '<input readonly="readonly" size="1" id="pucc_' + pcnt + '" name="UnitCurrencyConverter" value="' + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control width-50 align-center hidden" />'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="pp_' + pcnt + '" name="Price" value="' + getNodeVal(node, "Price") + '" class="pprice percent monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        //row += '<td data-th="' + Lang.TotalPrice + '">'
        //    + '<input type="text" id="t_' + pcnt + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "Amount", 0) * toFloat(getNodeVal(node, "UnitCurrencyConverter", 1), 1)).toFixed(_Context.decimalPoints) + '"'
        //    + 'class="total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
        //    + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text" id="pco_' + pcnt + '" name="Comments" value="' + getNodeVal(node, "Comments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove premove" id="pr_' + pcnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        pcnt++;
        return row;
    }

    function addBOMSalaryAndOverhead(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt1 + 1)
            + '</td>';

        row += '<td data-th="' + Lang.SalaryAndOverhead + '">'
            + '<input type="hidden" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="hidden" name="BOMSalaryAndOverheadType" value="0"/>'
            + '<input type="text" id="saon_' + cnt1 + '" name="SalaryAndOverheadName" value="' + getNodeVal(node, "SalaryAndOverheadName") + '" class="salaryandoverheadname form-control input-sm"/>'
            + '<input type="hidden" id="saoi_' + cnt1 + '" name="SalaryAndOverheadID" value="' + getNodeVal(node, "SalaryAndOverheadID") + '" />'
            + '</td>';


        row += '<td data-th="' + Lang.Value + '">'
            + '<input type="text" id="v_' + cnt1 + '" name="Value" value="' + getNodeVal(node, "Value") + '" class="value percent validate[custom[float]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="bsaop_' + cnt1 + '" name="BOMSalaryAndOverheadPrice" value="' + getNodeVal(node, "BOMSalaryAndOverheadPrice") + '" class="bomsalaryandoverheadprice monetary validate[custom[integer]] form-control input-sm align-center" />'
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

        //row += '<td class="align-center action-remove xls-none">'
        //    + '<a class="btn btn-danger btn-xs btn-block btn-remove removebomsalaryandoverhead" id="rb_' + cnt1 + '">'
        //    + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
        //    + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
        //    + '</a>'
        //    + '</td>';

        row += '</tr>';
        cnt1++;
        return row;
    }

    function addIndirectMaterial(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt2 + 1)
            + '</td>';

        row += '<td data-th="' + Lang.CommodityName + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="ssn2_' + cnt2 + '" name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control input-sm"/>'
            + '<input type="hidden" id="ssi2_' + cnt2 + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" />'
            + '<input type="hidden" id="bot2_' + cnt + '" name="BuildOrderType" value="0" />'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '">'
            + '<input type="text" id="u2_' + cnt2 + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname form-control input-sm align-center" />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        /*row += '<td data-th="' + Lang.Num + '">'
            + '<input type="text" id="a_' + cnt + '" name="Amount" value="' + getNodeVal(node, "Amount") + '" class="amount form-control input-sm align-center" />'
            + '</td>';*/

        row += '<td data-th="' + Lang.Num + '">'
            + '<div class="input-group input-group-sm">'
            + '<input type="text" id="a2_' + cnt2 + '" name="Amount" value="' + getNodeVal(node, "Amount", 0) + '" class="amount form-control width-100-percent min-width-50 align-center" />'
            + '<span class="input-group-addon no-left-border no-right-border hidden">x</span>'
            + '<input readonly="readonly" size="1" id="ucc_' + cnt2 + '" name="UnitCurrencyConverter" value="' + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control width-50 align-center hidden" />'
            + '</div>'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="p2_' + cnt2 + '" name="Price" value="' + getNodeVal(node, "Price") + '" class="price monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.TotalPrice + '">'
            + '<input type="text" id="t2_' + cnt2 + '" name="Total" value="' + (getNodeVal(node, "Price", 0) * getNodeVal(node, "Amount", 0) * toFloat(getNodeVal(node, "UnitCurrencyConverter", 1), 1)).toFixed(_Context.decimalPoints) + '"'
            + 'class="total monetary validate[custom[integer]] form-control input-sm align-center" readonly="readonly" />'
            + '</td>';

        //row += '<td data-th="' + Lang.Type + '">'
        //    + '<select id="bit_' + cnt + '"  class="BOMItemType" name="BOMItemType" v="' + getNodeVal(node, "BOMItemType") + '" >'
        //    + '<option value="0">' + Lang.Direct + '</option>'
        //    + '<option value="1">' + Lang.Indirect + '</option>'
        //    + '</select>'
        //    + '</td>';

        row += '<td data-th="' + Lang.RawMaterialType + '">'
            + '<input type="hidden" name="BOMItemType" value="1"/>'
            + '<select id="bit2_' + cnt2 + '"  class="RawMaterialType" name="RawMaterialType" v="' + getNodeVal(node, "RawMaterialType") + '" >'
            + '<option value="0">' + Lang.RawMaterial + '</option>'
            + '<option value="1">' + Lang.SemiMade + '</option>'
            + '</select>'
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text" id="co2_' + cnt2 + '" name="Comments" value="' + getNodeVal(node, "Comments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove xls-none">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removeindirectmaterial" id="r2_' + cnt2 + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt2++;
        setValue('.RawMaterialType');
        return row;
    }

    function addBOMOverhead(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt3 + 1)
            + '</td>';

        row += '<td data-th="' + Lang.SalaryAndOverhead + '">'
            + '<input type="hidden" name="ID2" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="hidden" name="BOMSalaryAndOverheadType" value="1"/>'
            + '<input type="text" id="saon2_' + cnt3 + '" name="SalaryAndOverheadName" value="' + getNodeVal(node, "SalaryAndOverheadName") + '" class="salaryandoverheadname form-control input-sm"/>'
            + '<input type="hidden" id="saoi2_' + cnt3 + '" name="SalaryAndOverheadID" value="' + getNodeVal(node, "SalaryAndOverheadID") + '" />'
            + '</td>';


        row += '<td data-th="' + Lang.Value + '">'
            + '<input type="text" id="v2_' + cnt3 + '" name="Value" value="' + getNodeVal(node, "Value") + '" class="value percent validate[custom[float]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Price + '">'
            + '<input type="text" id="bsaop2_' + cnt3 + '" name="BOMSalaryAndOverheadPrice" value="' + getNodeVal(node, "BOMSalaryAndOverheadPrice") + '" class="bomoverheadprice monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';


        if (recordProductionOverheadAndSalaryWithProductPurchase == 1) {
            row += '<td data-th="' + Lang.TopicName + '">'
                + '<input type="text" id="TreePathName" name="TreePathName" value="' + getNodeVal(node, "TreePathName") + '" class="form-control input-sm treepathname" />'
                + '<input type="hidden" id="TreePath" class="treepath" name="TreePath" value="' + getNodeVal(node, "TreePath") + '" />'
                + '</td>';
        }

        row += '<td data-th="' + Lang.Comments + '">'
            + '<input type="text" id="bsaoco2_' + cnt3 + '" name="BOMSalaryAndOverheadComments" value="' + getNodeVal(node, "BOMSalaryAndOverheadComments") + '"'
            + 'class="form-control input-sm" />'
            + '</td>';

        row += '<td class="align-center action-remove xls-none">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removebomoverhead" id="rb2_' + cnt3 + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt3++;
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
    tabify2("#detailForm");

    // DetailForm
    fillTable("get.aspx?op=GetXml&qd=getcombinedbomitems&BOMID=" + mID + "&BOMItemType=0&BuildOrderType=0", '#tableItems', addRow);
    debugger;
    fillTable("get.aspx?op=GetXml&qd=getcombinedbomitems&BOMID=" + mID + "&BOMItemType=0&BuildOrderType=1", '#tableProductItems', addProductRow);
    setValue('.RawMaterialType');
    fillTable("get.aspx?op=GetXml&qd=getbomsalaryandoverhead&BOMID=" + mID + "&Type=0", '#tableBOMSalaryAndOverhead', addBOMSalaryAndOverhead);
    fillTable("get.aspx?op=GetXml&qd=getbomitems&BOMID=" + mID + "&Type=1", '#tableIndirectMaterial', addIndirectMaterial);
    fillTable("get.aspx?op=GetXml&qd=getbomsalaryandoverhead&BOMID=" + mID + "&Type=1", '#tableOverhead', addBOMOverhead);

    //set default direct salary
    if (mID == -1) {
        $('tr:last', $("#tableBOMSalaryAndOverhead")).after(addBOMSalaryAndOverhead(null));
        var _autourl = 'get.aspx?op=Auto&table=SalaryAndOverhead&qd=getdefaultdirectsalary' + appendTime();
        var salary = getServerValues(_autourl);
        if (salary) {
            $("#saoi_0").val(salary[0]);
            $("#saon_0").val(salary[1]);
        }
    }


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

    $('.bomoverheadprice,#tableOverhead .value').blur(function () {
        var id = $(this).attr('id');
        id = id.substring(3);
        if ($(this).val().includes('%')) {
            $('#bsaop2_' + id).val(0);
            $('#bsaop2_' + id).attr("disabled", "disabled");
        }
        else {
            $('#bsaop2_' + id).removeAttr("disabled");
        }
    });
    $('.bomoverheadprice, #tableOverhead .value, #tableOverhead .salaryandoverheadname').blur(function () { updateIndirectMaterialPrice(this); });

    $('.price, .amount, .discount, .unitname, .storeservicename', $("#tableItems")).blur(function () { updatePrice(this); });
    $('.pprice, .pamount, .pdiscount, .punitname, .pstoreservicename', $("#tableProductItems")).blur(function () { updateProductPrice(this); });
    $('.price, .amount, .discount, .unitname, .storeservicename', $("#tableIndirectMaterial")).blur(function () { updateIndirectMaterialPrice(this); });
    setAutoCompletes();
    setAutoCompletesProduct();
    setBOMSalaryAndOverheadAutoCompletes();
    percentInputsSet();
    changeSalaryAndOverheadPriceBaseValue();
    changeOverheadPriceBaseValue();
    doMore();

    function doMore() {
        function removeRow($who) {
            debugger;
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
        function removeProductRow($who) {
            debugger;
            var id = $who.attr('id'); // r_1
            id = id.substring(3); // r_1  -->  1
            $('#pssn_' + id).val(""); // serviceName
            $('#pssn_' + id).next().val(-1); // Storeserviceid
            $('#pp_' + id).val(''); // price
            $('#pa_' + id).val(-1); // price
            $who.parent().parent().hide();
            Growl.Notice(Lang.DeletedSuccessfully);
            updateProductTotal();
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

        function removeIndirectMaterialRow($who) {
            var id = $who.attr('id'); // r_1
            id = id.substring(3); // r_1  -->  1
            $('#ssn2_' + id).val(""); // serviceName
            $('#ssn2_' + id).next().val(-1); // Storeserviceid
            $('#p2_' + id).val(''); // price
            $('#a2_' + id).val(-1); // price
            $who.parent().parent().hide();
            Growl.Notice(Lang.DeletedSuccessfully);
            updateTotal();
        }

        function removeBOMOverhead($who) {
            var id = $who.attr('id'); // rb_1
            id = id.substring(4); // rb_1  -->  1
            $('#saon2_' + id).val(""); // SalaryAndOverheadName
            $('#saoi2_' + id).val(-1); // SalaryAndOverheadid
            $('#bsaop2_' + id).val(''); // price
            $('#v2_' + id).val(-1); // price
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
        $('.premove').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeProductRow(element);
            }, Lang.ConfirmDelete);
        });

        $('.removebomsalaryandoverhead').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeBOMSalaryAndOverhead(element);
            }, Lang.ConfirmDelete);
        });

        $('.removeindirectmaterial').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeIndirectMaterialRow(element);
            }, Lang.ConfirmDelete);
        });

        $('.removebomoverhead').click(function () {
            var element = $(this);
            doConfirm(function () {
                removeBOMOverhead(element);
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
        $('.addbomproductitem').click(function () {
            var table = $("#tableProductItems");
            $('tr:last', table).after(addProductRow(null));
            disableKeydownOnLastInputByName('pComments');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            setAutoCompletesProduct();
            $('.premove', lastRow).click(function () {
                removeProductRow($(this));
            });
            $('.pprice, .pamount, .pdiscount, .punitname, .pstoreservicename', lastRow).blur(function () { updateProductPrice(this); });
            commaInputs();
            setTimeout(function () {
                $("#tableProductItems tr:last .pstoreservicename").focus();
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
            $('.bomoverheadprice, #tableOverhead .value, #tableOverhead .salaryandoverheadname').blur(function () { updateIndirectMaterialPrice(this); });
            commaInputs();
            setTimeout(function () {
                $("#tabBOMSalaryAndOverhead tr:last .salaryandoverheadname").focus();
            }, 10);
        });
        $('.addindirectmaterial').click(function () {
            var table = $("#tableIndirectMaterial");
            $('tr:last', table).after(addIndirectMaterial(null));
            disableKeydownOnLastInputByName('Comments');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            setAutoCompletes();
            $('.remove', lastRow).click(function () {
                removeRow($(this));
            });
            $('.price, .amount, .discount, .unitname, .storeservicename', lastRow).blur(function () { updateIndirectMaterialPrice(this); });
            commaInputs();
            setTimeout(function () {
                $("#tableIndirectMaterial tr:last .storeservicename").focus();
            }, 10);
        });
        $('.addoverhead').click(function () {
            var table = $("#tableOverhead");
            var lastTreePathName = $("#tableOverhead tr:last .treepathname").val();
            var LastTreePath = $("#tableOverhead tr:last .treepath").val();

            $('tr:last', table).after(addBOMOverhead(null));
            $("#tableOverhead tr:last .treepathname").val(lastTreePathName);
            $("#tableOverhead tr:last .treepath").val(LastTreePath);

            disableKeydownOnLastInputByName('BOMSalaryAndOverheadComments');
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            setBOMSalaryAndOverheadAutoCompletes();
            $('.removebomsalaryandoverhead', lastRow).click(function () {
                removeBOMSalaryAndOverhead($(this));
            });
            $('.bomoverheadprice, .value, .storeservicename', lastRow).blur(function () { updateIndirectMaterialPrice(this); });
            commaInputs();
            setTimeout(function () {
                $("#tableBOMSalaryAndOverhead tr:last .salaryandoverheadname").focus();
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
        updateProductTotal();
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

    function changeOverheadPriceBaseValue() {
        $('#tableOverhead .value').each(function () {
            var id = $(this).attr('id');
            id = id.substring(3);
            if ($(this).val().includes('%')) {
                $('#bsaop2_' + id).val(0);
                $('#bsaop2_' + id).attr("disabled", "disabled");
            }
            else {
                $('#bsaop2_' + id).removeAttr("disabled");
            }
        });
    }
}