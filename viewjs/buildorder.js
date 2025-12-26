/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    94-06-04: file created
*/
function view_buildorder() {
    var rpo = getSettings('RecordProductionOverheadAndSalaryWithProductPurchase');
    var readonly = '';
    if (rpo == "1") {
        $(".createstoredraft").hide();
    }
    var hasAccountingAccess = hasAccess("accounting", "voucher", "new")
        && hasAccess("accounting", "voucher", "edit")
        && hasAccess("accounting", "voucher", "delete");
    if (!hasAccountingAccess) {
        $('.docnoforstoredraftdiv').hide();
        $('.docnoforpurchasediv').hide();
    }
    var insertStoreDraftFromBOMWithNegitiveServiceRemain = toInt(getSettings('insertStoreDraftFromBOMWithNegitiveServiceRemain'), 0);
    $("#jqi").css("width", "100%").css("margin-left", $("#jqi").outerWidth() / 2 * -1);
    makeChosen();
    $("#tableItems").smartTable();
    var cnt = 0, mID = -1;
    setValue('#IsToSplitOrder');
    buildOrderTypeChange();
    function setAutoCompletes() {
        $("#tableItems tr:last .storeservicename").unautocomplete();
        $('#tableItems .storeservicename').each(function () {
            var id = $(this).attr('id');
            id = id.substring(id.indexOf('_') + 1);
            var unitName = $('#u_' + id);
            var storeServiceId = $('#sid_' + id).val();
            if (storeServiceId > 0) {
                $(unitName).unautocomplete();
                var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + storeServiceId;
                autoComplete('Units', 'unitsauto', unitName, "#justfurfun",
                    function (event, data, formatted) {
                        var id1 = $(event.target).attr('id');
                        id1 = id1.substring(id1.indexOf('_') + 1);
                        $(event.target).next().val(data[0]); // ID
                        if (data[2] && data[2] != 0) {
                            //$('#a_' + id1).next().text('x')
                            $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                        }
                        else {
                            //$('#a_' + id1).next().text(' ')
                            $('#ucc_' + id1).val('1');
                        }
                    }
                , null, null, null, _autourl1);
            }
        });
        if ($("#tableItems tr:last .storeservicename").val() != '') {
            return;
        }
        debugger;
        if (($('#IsToSplitOrder').val() == 2)) {
            autoCompleteFree('BOM', 'bomcombinedauto', "#tableItems tr:last .storeservicename", "#justfurfun"
                , function (event, data, formatted, textInput, hiddenInput, $input) {
                    debugger;
                    $(event.target).next().val(0);
                    $(event.target).next().next().val(data[0]); // ID
                    var id = $(event.target).attr('id');
                    id = id.substring(id.indexOf('_') + 1);
                    $hiddenInput = $input.next().next();
                    $('#tableItems tr .bomid').each(function () {
                        if ($(this).attr('id') != $hiddenInput.attr('id')) {
                            if ($(this).val() == data[0]) {
                                $hiddenInput.val('');
                                $input.val('');
                                alert(Lang.StoreDraftJsM3);
                            }
                        }
                    });
                }
                , function (data, i, n, value) {
                    debugger;
                    return CompileHB('service-autocomplete', {
                        name: data[1]
                    });
                });
        } else {
            var more = encodeURIComponent("StoreID=" + $("#StoreID").val());
            var _autourl = 'get.aspx?op=Auto&table=BuildOrder&qd=storeservicesauto&BuyerID=NULL&StoreID=' + $("#StoreID").val() + appendTime();
            autoCompleteFree('StoreServices', 'storeservicesauto', "#tableItems tr:last .storeservicename", "#justfurfun"
                , function (event, data, formatted, textInput, hiddenInput, $input) {
                    $(event.target).next().val(data[0]); // ID
                    var id = $(event.target).attr('id');
                    id = id.substring(id.indexOf('_') + 1);
                    $('#u_' + id).next().val(data[6]); // unitid
                    $('#u_' + id).val(data[7]); // unitname
                    $("#tableItems tr:last .unitname").unautocomplete();
                    var _autourl1 = 'get.aspx?op=Auto&table=Units&qd=storedraftunitsauto&StoreServiceID=' + data[0];
                    autoComplete('Units', 'unitsauto', "#tableItems tr:last .unitname", "#justfurfun",
                        function (event, data, formatted) {
                            var id1 = $(event.target).attr('id');
                            id1 = id1.substring(id1.indexOf('_') + 1);
                            $(event.target).next().val(data[0]); // ID
                            if (data[2] && data[2] != 0) {
                                //$('#a_' + id1).next().text('x')
                                $('#ucc_' + id1).val(data[2]); // CurrencyConverter}
                            }
                            else {
                                //$('#a_' + id1).next().text(' ')
                                $('#ucc_' + id1).val('1');
                            }
                        }
                        , null, null, null, _autourl1);
                    $hiddenInput = $input.next();
                    $('#tableItems tr .storeserviceid').each(function () {
                        if ($(this).attr('id') != $hiddenInput.attr('id')) {
                            if ($(this).val() == data[0]) {
                                $hiddenInput.val('');
                                $input.val('');
                                alert(Lang.StoreDraftJsM3);
                            }
                        }
                    });
                }
                , function (data, i, n, value) {
                    return formatService(data);
                }, null, null, _autourl);
        }

    }
    function addRow(node) {
        var row = '<tr>';
        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + (cnt + 1)
            + '</td>';

        row += '<td data-th="' + Lang.CommodityName + '">'
            + '<input type="hidden" id="id_' + cnt + '" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="se_' + cnt + '" name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control input-sm"/>'
            + '<input type="hidden" id="sid_' + cnt + '" name="StoreServiceID" value="' + getNodeVal(node, "StoreServiceID") + '" class="storeserviceid" />'
            + '<input type="hidden" id="bomid_' + cnt + '" name="BOMID" value="' + getNodeVal(node, "BOMID") + '" class="bomid" />'
            + '</td>';

        row += '<td data-th="' + Lang.Units + '">'
            + '<input type="text" id="u_' + cnt + '" name="UnitName" value="' + getNodeVal(node, "UnitName") + '" class="unitname align-center form-control input-sm" ' + readonly + ' />'
            + '<input type="hidden" name="UnitID" value="' + getNodeVal(node, "UnitID") + '" />'
            + '</td>';

        /*row += '<td data-th="' + Lang.NumberOfApplicants + '">'
            + '<input type="text" id="rq_' + cnt + '" name="NumRequest" value="' + getNodeVal(node, "NumRequest") + '"'
            + 'class="validate[custom[number]] numrequest form-control input-sm align-center" />'
            + '<input type="hidden" name="SNumRequest" value="' + getNodeVal(node, "NumRequest") + '" />'
            + '</td>';*/

        row += '<td data-th="' + Lang.NumberOfApplicants + '">'
          + '<div class="input-group input-group-sm">'
          + '<input type="text" id="rq_' + cnt + '" name="NumRequest" value="' + getNodeVal(node, "NumRequest", 0) + '" class="validate[custom[number]] numrequest form-control width-100-percent min-width-100 align-center" />'
          + '<span class="input-group-addon no-left-border no-right-border">x</span>'
          + '<input readonly="readonly" size="1" id="ucc_' + cnt + '" name="UnitCurrencyConverter" value="' + getNodeVal(node, "UnitCurrencyConverter", 1) + '" class="form-control width-50 align-center" />'
          + '<input type="hidden" name="SNumRequest" value="' + getNodeVal(node, "NumRequest") + '" />'
          + '</div>'
          + '</td>';

        row += '<td data-th="' + Lang.ProductedNum + '">'
            + '<input type="text" id="pr_' + cnt + '" readonly="readonly" name="Producted" value="' + getNodeVal(node, "CalcProducted") + '"'
            + 'class="validate[custom[number]] form-control input-sm producted align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.PeriodProduct + '">'
            + '<input type="text" id="nc_' + cnt + '" name="NumConfirmed" placeholder="'
            + (toFloat(getNodeVal(node, "NumRequest"), 0) - toFloat(getNodeVal(node, "CalcProducted"), 0)).toString() + '"'
            + 'class="validate[custom[number]] form-control input-sm numconfirmed align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.RecieptDate + '">'
            + '<input type="text" name="PurchaseDate' + cnt + '" id="pd_' + cnt + '" value="' + getNodeVal(node, "PurchaseDate")
            + '" class="dateSelect PurchaseDate form-control input-sm align-center validate[required]" />'
            + '</td>';

        row += '<td data-th="' + Lang.DraftDate + '">'
            + '<input type="text" name="StoreDraftDate' + cnt + '" id="sd_' + cnt + '" value="' + getNodeVal(node, "StoreDraftDate")
            + '" class="dateSelect StoreDraftDate form-control input-sm align-center validate[required]" />'
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<textarea type="text" id="co_' + cnt + '" name="Comments"'
            + 'class="form-control input-sm" rows="1" >' + getNodeVal(node, "Comments") +'</textarea>'
            + '</td>';

        row += '<td class="align-center">'
            + '<a class="btn btn-xs btn-block deviation" id="bd_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.Deviation + ' </span>'
            + '<span class="glyphicon glyphicon-calendar" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove remove" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    function calcSumConfirmed() {
        var sumConfirmed = 0;
        $('.numconfirmed').each(function (index, value) {
            sumConfirmed += toFloat($(value).val(), 0);
        });

        $('#SumConfirmed').val(sumConfirmed);
    }

    function buildOrderTypeChange() {
        if ($('#IsToSplitOrder').val() == 0) {
            $('.numberofapplicantstd').html(Lang.NumberOfApplicants);
            $('.productednumtd').html(Lang.ProductedNum);
            $('.periodproducttd').html(Lang.PeriodProduct);
            $('.commoditynametdtd').html(Lang.CommodityName);
            $('.createstoredraft').removeClass('hidden');
            readonly = '';
        }
        else if ($('#IsToSplitOrder').val() == 1) {
            $('.numberofapplicantstd').html(Lang.Value + ' ' + Lang.AdvGTDemand);
            $('.productednumtd').html(Lang.DelimitedValue);
            $('.periodproducttd').html(Lang.PeriodDelimitedValue);
            $('.commoditynametdtd').html(Lang.CommodityName);
            $('.createstoredraft').addClass('hidden');
            readonly = '';
        }
        else if ($('#IsToSplitOrder').val() == 2) {
            readonly = ' readonly="readonly" ';
            $('.commoditynametdtd').html(Lang.BOMName);
            $('.createstoredraft').removeClass('hidden');
        }
        $('#IsToSplitOrder').change(function () {
            cnt = 0;
            $('.remove').each(function () {
                var element = $(this);
                removeRow(element);
            });
            if ($(this).val() == 0) {
                $('.numberofapplicantstd').html(Lang.NumberOfApplicants);
                $('.productednumtd').html(Lang.ProductedNum);
                $('.periodproducttd').html(Lang.PeriodProduct)
                $('.commoditynametdtd').html(Lang.CommodityName);
                $('.createstoredraft').removeClass('hidden');
                readonly = '';
            }
            else if ($(this).val() == 1) {
                $('.numberofapplicantstd').html(Lang.Value + ' ' + Lang.AdvGTDemand);
                $('.productednumtd').html(Lang.DelimitedValue);
                $('.periodproducttd').html(Lang.PeriodDelimitedValue);
                $('.commoditynametdtd').html(Lang.CommodityName);
                $('.createstoredraft').addClass('hidden');
                readonly = '';
            }
            else if ($(this).val() == 2){
                readonly = ' readonly="readonly" ';
                $('.commoditynametdtd').html(Lang.BOMName);
                $('.createstoredraft').removeClass('hidden');
            }
        });
    }

    //function isToSplitCheck() {
    //    $('#IsToSplitOrder').click(function () {
    //        if ($(this).is(":checked")) {
    //            $('.numberofapplicantstd').html(Lang.Value + ' ' + Lang.AdvGTDemand);
    //            $('.productednumtd').html(Lang.DelimitedValue);
    //            $('.periodproducttd').html(Lang.PeriodDelimitedValue);
    //            $('.createstoredraft').addClass('hidden');
    //        } else {
    //            $('.numberofapplicantstd').html(Lang.NumberOfApplicants);
    //            $('.productednumtd').html(Lang.ProductedNum);
    //            $('.periodproducttd').html(Lang.PeriodProduct)
    //            $('.createstoredraft').removeClass('hidden');
    //        }
    //    });

    //    if ($('#IsToSplitOrder').is(":checked")) {
    //        $('.numberofapplicantstd').html(Lang.Value + ' ' + Lang.AdvGTDemand);
    //        $('.productednumtd').html(Lang.DelimitedValue);
    //        $('.periodproducttd').html(Lang.PeriodDelimitedValue);
    //        $('.createstoredraft').addClass('hidden')
    //    } else {
    //        $('.numberofapplicantstd').html(Lang.NumberOfApplicants);
    //        $('.productednumtd').html(Lang.ProductedNum);
    //        $('.periodproducttd').html(Lang.PeriodProduct)
    //        $('.createstoredraft').removeClass('hidden');
    //    }
    //}

    // ------------------------------
    // startup code
    // ------------------------------
    setTimeout(function() {
        $('#WardName').focus();
    }, 3);

    //setChecked("#IsToSplitOrder");
    //isToSplitCheck();

    var storeDraftId = toInt($('#StoreDraftID').val(), 0);
    mID = toInt($('#MasterID').val(), -1);
    processPrintButton(0, 1, mID);

    dateSelect('.dateSelect');
    if ($("#OrderDate").val() == '')
        $("#OrderDate").val(_Context.today);
    //if ($("#PurchaseDate").val() == '')
    //    $("#PurchaseDate").val(_Context.today);
    //if ($("#StoreDraftDate").val() == '')
    //    $("#StoreDraftDate").val(_Context.today);
    setValue("#WorkflowStatus");

    if (mID == -1) {
        $("#RequesterID").val(_Context.personnelID);
        $("#RequesterName").val(_Context.personnelName);
    }

    if (_Context.isAccountingVer)
        $('.noacc').hide();
    autoComplete('Ward', 'wardauto', '#WardName', '#WardID');
    autoComplete('Personnel', 'personauto', '#RequesterName', '#RequesterID', null
            , function (data, i, n, value) {
                $('#RequesterID').val('');
                return formatPersonnelItem(data);
            });
    autoComplete('Stores', 'storeauto', '#StoreName', '#StoreID', setAutoCompletes);
    if (mID == -1)
    {
        setDefault('Stores', 'firststore', "#StoreName", "#StoreID");
    }
    else
        $('#workflowtasks').html(showWorkflowTasks(mID, WorkflowTypeEnum.BuildOrder));

    autoComplete('Priority', 'enumauto', '#PriorityName', '#PriorityID');
    // DetailForm
    fillTable("get.aspx?op=GetXml&qd=buildorderitem&BuildOrderID=" + mID, '#tableItems', addRow);

    dateSelect('.dateSelect');
    $('.PurchaseDate').each(function () {
        if ($(this).val() == '') {
            $(this).val(_Context.today);
        }
    });

    $('.StoreDraftDate').each(function () {
        if ($(this).val() == '') {
            $(this).val(_Context.today);
        }
    });
   
    setAutoCompletes();
    doMore();

    function doMore() {

        $('.remove').click(function () {
            removeRow($(this));
        });

        function deviation($who) {
            var id = $who.attr('id'); // r_1
            id = id.substring(3); // bd_1  -->  1
            var buildorderItemId = $('#id_' + id).val();
            var storeServiceId = $('#sid_' + id).val();
            if (storeServiceId > 0)
                window.open('deviation.aspx?BIId=' + buildorderItemId + '&SSId=' + storeServiceId + '&Id=' + mID + '&No=' + $('#NOSerial').val());
        }
        $('.deviation').click(function () {
            deviation($(this));
        });

        $('.numrequest').blur(function () {
            var rowid = $(this).attr('id');
            rowid = rowid.substring(rowid.indexOf('_', 0) + 1); // d_1  -->  1
            var Producted = toFloat($('#pr_' + rowid).val(), 0);
            var requested = toFloat($(this).val(), 0);
            if (requested < Producted) {
                Growl.Notice(Lang.RequestedMsg, 3000);
                $(this).val($(this).next().val());
            };
        });

        $('.numconfirmed').blur(function() {
            var rowid = $(this).attr('id');
            rowid = rowid.substring(rowid.indexOf('_', 0) + 1); // d_1  -->  1
            var remaind = toFloat($('#rq_' + rowid).val(), 0) - toFloat($('#pr_' + rowid).val(), 0);
            var periodProduct = toFloat($(this).val(), 0);
            if (periodProduct > remaind) {
                Growl.Notice(Lang.PeriodProductMsg, 3000);
                $(this).val('');
            };
            calcSumConfirmed();
        });
        disableKeydownOnLastInputByName('Comments');
        $('.add').click(function () {
            var table = $("#tableItems");
            $('tr:last', table).after(addRow(null));
            Growl.Notice(Lang.RowAddedSuccessfully);
            dateSelect('#tableItems tr:last .dateSelect');
            $('#tableItems tr:last .dateSelect').val(_Context.today);

            var lastRow = $('tr:last', table);
            disableKeydownOnLastInputByName('Comments');
            setAutoCompletes();
            $('.remove', lastRow).click(function () {
                removeRow($(this));
            });
            $('.deviation', lastRow).click(function () {
                deviation($(this));
            });
            $('.numconfirmed', lastRow).blur(function () {
                var rowid = $(this).attr('id');
                rowid = rowid.substring(rowid.indexOf('_', 0) + 1); // d_1  -->  1
                var remaind = toFloat($('#rq_' + rowid).val(), 0) - toFloat($('#pr_' + rowid).val(), 0);
                var periodProduct = toFloat($(this).val(), 0);
                if (periodProduct > remaind) {
                    Growl.Notice(Lang.PeriodProductMsg, 3000);
                    $(this).val('');
                };
                calcSumConfirmed();
            });
            $('input[name=StoreServiceName]', lastRow).focus();
        });
        insertValidation();
    }

    if (mID > 0) {
        //uploadify('#ChooseFile', '#FileName', '#StartUpload', 'workflow/buildorder/' + mID
        //           , function (fileName) {
        //               $('#FileNameDisplay').html(fileName);
        //           });
        var path = 'workflow/buildorder/' + mID;
        setFile("#FileName", path);
        var imageUpload = $('#ImageUpload');
        FileUploadEvents(imageUpload, path, false, false);
        $('#IsToSplitOrder').next('.chosen-container').css({
            'pointer-events': 'none',   // disable all events (click, focus, etc.)
            'opacity': '0.6'            // visually indicate it's read-only
        });
    }
    else
        $('.transDiv').hide();
    $('#CreateStoreDraft')
        .click(function () {
            if (mID > 0) {
                //var ok = getServerValue('createstoredraftfrombuildorder', 'BuildOrder', '&BuildOrderID=' + mID);
                //if (toInt(ok, 0) === 1) {
                //    Growl.Error(Lang.StoreDraftHasBeenCreated, 3000);
                //} else if (toInt(ok, 0) === 0) {
                //    Growl.Error(Lang.NoConfirmedBuildOrder, 3000);
                //} else if (toInt(ok, 0) === 2) {
                //    Growl.Notice(Lang.Success, 3000);
                //} else {
                //    Growl.Error(Lang.Error, 3000);
                //}
                $(".loader-gif").show();
                $.ajax({
                    url: "service.asmx/GetReport?table=BuildOrder&qd=createstoredraftfrombuildorder&BuildOrderID=" + mID,
                    type: 'GET',
                    async: true,
                    success: function (result) {
                        result = JSON.parse(result);
                        if (result && result.length > 0) {
                            let status = toInt(result[0].Status, -1);
                            if (status === 0) {
                                Growl.Error(Lang.NoConfirmedBuildOrder, 3000);
                            } else if (status === 1) {
                                Growl.Error(Lang.StoreDraftHasBeenCreated, 3000);
                            } else if (status === 2) {
                                Growl.Notice(Lang.Success, 3000);
                            } else if (status === 3) {
                                let prompt = Lang.StoreDraftWontCreateForServices + ':<br/>';
                                let lastBuildOrderItemID = -1;
                                for (let i = 0; i < result.length; i++) {
                                    let item = result[i];
                                    if (lastBuildOrderItemID !== toInt(item.BuildOrderItemID, 0)) {
                                        lastBuildOrderItemID = toInt(item.BuildOrderItemID, 0);
                                        prompt += `<span class="black-title"><br/>${Lang.CommodityName}: ${item.BuildOrderItemTitle}</span><br/>`;
                                    }
                                    prompt += `&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="black-title">${Lang.ARawMaterial}:</span> ${item.RawMaterialTitle}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                       <span class="black-title">${Lang.NumberOfApplicants}:</span> ${item.NumConfirmed}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                       <span class="black-title">${Lang.Supply}:</span> ${item.NumAvailable}<br/>`;
                                }
                                $('#UnavailableItems').html(prompt);
                            } else {
                                Growl.Error(Lang.Error, 3000);
                            }
                        } else {
                            Growl.Error(Lang.Error, 3000);
                        }
                        $(".loader-gif").hide();
                    },
                    error: function () {
                        Growl.Error(Lang.Error, 3000);
                        $(".loader-gif").hide();
                    }
                });

            } else {
                Growl.Error(Lang.PlaseSaveIt, 4000);
            }
        });

    autoComplete('DocumentAccounting', 'documentaccountingsearchnew', '.docnoforstoredraft', '.docidforstoredraft', null, formatDocumentAccountingnew
        , function (data) {
            return data[1];
        });

    autoComplete('DocumentAccounting', 'documentaccountingsearchnew', '.docnoforpurchase', '.docidforpurchase', null, formatDocumentAccountingnew
        , function (data) {
            return data[1];
        });

    function formatDocumentAccountingnew(data, i, n, value) {
        // No, DoComments
        var number = data[1],
            doComments = data[2] || '<' + Lang.NoComments + '>';

        return CompileHB('documentaccounting-autocomplete', {
            Number: number,
            Comments: doComments
        });
    }

    function removeRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        if (toFloat($('#pr_' + id).val(), 0) > 0) {
            Growl.Notice(Lang.BuildOrderItemDeleteMsg, 3000);
            return false;
        }
        $('#se_' + id).val(""); // CommodityName
        $('#se_' + id).next().val(-1); // CommodityID
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }
}