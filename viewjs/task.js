/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-01: file created
*/
function view_task() {
    $("#tableItems").smartTable();
    var cnt = 0, cnt1 = 0, mID = -1;
    function addSystemPosition(node) {
        var row = '<tr>';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">' + (cnt + 1) + '</td>';

        row += '<td data-th="' + Lang.Role + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="se_' + cnt + '" name="RoleName" value="' + getNodeVal(node, "RoleName") + '" class="rolename form-control input-sm"/>'
            + '<input type="hidden" name="RoleID" value="' + getNodeVal(node, "RoleID") + '" />'
            + '</td>';

        row += '<td class="align-center action-remove">'
            + '<a class="btn btn-danger btn-xs btn-block btn-remove removeRole" id="r_' + cnt + '">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';

        cnt++;
        return row;
    }
    //----------end addrow

    autoComplete('Stores', 'storeauto', '#MainStoreName', '#MainStoreID');

    function RemoveRoleRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(2); // r_1  -->  1
        //  alert(id);
        $('#se_' + id).val(""); // 
        $('#se_' + id).next().val(-1); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }

    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]); // ID
    }
    function bindAdds() {
        $('.addRole').click(function () {
            var table = $("#tableItems");
            var tableID = table.attr("id");
            $('tr:last', table).after(addSystemPosition(null));
            var lastRow = $('tr:last', table);
            Growl.Notice(Lang.RowAddedSuccessfully);
            autoComplete('Roles', 'enumauto1', "#tableItems tr:last .rolename", "#justfurfun",
                autoPostPack,
                function (data, i, n, value) {
                    return data[1];
                }
            );
        });
    }

    function bindRemoves() {
        //-----------
        $('.removeRole').click(function () {
            RemoveRoleRow($(this));
        });
    }

    function showMoreTasks() {
        $('.AccFinalStateDiv').hide();
        $('.buyandsaletopiccheckbox').hide();
        $('.itsdocumentcreationstatecheckbox').hide();
        $('.itsforproduction').hide();
        $('.comments').hide();
        $('.FinalStateDiv').hide();
        $('.SecondFinalStateDiv').hide();
        $('.drugstorewebserviceinfo').hide();
        $('#VirtualStoreDiv').hide();
        $('#FactorRole').find('option').remove();
        $('#SecondFactorRole').find('option').remove();
        $('#FactorRole').append('<option value="0">' + Lang.None + '</option>');
        $('#SecondFactorRole').append('<option value="0">' + Lang.None + '</option>');
        var wfType = $('#WorkflowType').val();
        if ($('#State').val() == TaskStateEnum.Final || $('#State').val() == TaskStateEnum.Single) {
            if (wfType == WorkflowTypeEnum.BuildOrder
                ||wfType == WorkflowTypeEnum.PurchaseRequest) {
                $('.FinalStateDiv').show();
            }
            if (wfType == WorkflowTypeEnum.Request) {
                $('.FinalStateDiv').show();
                $('.SecondFinalStateDiv').show();
            }

            if (wfType == WorkflowTypeEnum.Request) {
                $('#FactorRole').append('<option value="1">' + Lang.Sale + '</option>');
                $('#SecondFactorRole').append('<option value="3">' + Lang.PurchaseRequest + '</option>');
            }
            if (wfType == WorkflowTypeEnum.BuildOrder) {
                $('#FactorRole').append('<option value="2">' + Lang.Buy + '</option>');
            }
            if (wfType == WorkflowTypeEnum.PurchaseRequest) {
                $('#FactorRole').append('<option value="2">' + Lang.Buy + '</option>');
            }
            if (wfType == WorkflowTypeEnum.StoreDraft) {
                $('.FinalStateDiv').show();
                $('#VirtualStoreDiv').show();
                $('#FactorRole').append('<option value="2">' + Lang.Buy + '</option>');
            }

            // 0:Transfer, 1:Request, 2:Purchase, 3:PurchaseRequest, 4:Return, 5:Refuse, 6:StoreDraft, 7:BuildOrder, 8:Voucher
            if (wfType == WorkflowTypeEnum.Purchase || wfType == WorkflowTypeEnum.StoreDraft
                || wfType == WorkflowTypeEnum.Return || wfType == WorkflowTypeEnum.Refuse) {
                $('.AccFinalStateDiv').show();
                if ($('#State').val() == TaskStateEnum.Single) {
                    $('.buyandsaletopiccheckbox').show();
                    $('.comments').show();
                }
                if (wfType == WorkflowTypeEnum.Purchase) {
                    if (mID == -1) {
                        $('#ItsDocumentCreationState').attr('v', '1');
                        setChecked("#ItsDocumentCreationState");
                    }
                    $('.itsdocumentcreationstatecheckbox').show();
                }
            }
        }
        // 0:Transfer, 1:Request, 2:Purchase, 3:PurchaseRequest, 4:Return, 5:Refuse, 6:StoreDraft, 7:BuildOrder, 8:Voucher
        if (wfType == WorkflowTypeEnum.Purchase || wfType == WorkflowTypeEnum.StoreDraft
            || wfType == WorkflowTypeEnum.Return || wfType == WorkflowTypeEnum.Refuse) {
            if ($('#State').val() == TaskStateEnum.Start) {
                $('.buyandsaletopiccheckbox').show();
                $('.comments').show();

            }
        }
        if ($('#State').val() == TaskStateEnum.Start || $('#State').val() == TaskStateEnum.Single) {
            if (wfType == WorkflowTypeEnum.Request || wfType == WorkflowTypeEnum.Purchase)
                $('.itsforproduction').show();
            $('.nostarting').removeClass('hidden');
            if (wfType == WorkflowTypeEnum.StoreDraft && _options.viewController == interfaceEnum.DrugStore)
                $('.drugstorewebserviceinfo').show();
            //if (mID > 1 && workflowType == WorkflowTypeEnum.Purchase) {
            //    $('#ChangeNum').attr('v', '0');
            //    $('#ChangeAmount').attr('v', '0');
            //    $('#ChangeMainFields').attr('v', '0');
            //    $('#ChangePayMethod').attr('v', '0');
            //    $('.formaccessrole').hide();
            //}
        } else {
            $('.nostarting').addClass('hidden');
        }
        if (wfType == WorkflowTypeEnum.Purchase) {
            if (mID == -1) {
                $('#ChangeNum').attr('v', '1');
                $('#ChangeAmount').attr('v', '1');
                $('#ChangeMainFields').attr('v', '1');
                $('#ChangePayMethod').attr('v', '1');
            }
            $('.formaccessrole').show();
        }
        setChecked("#ChangeNum");
        setChecked("#ChangeAmount");
        setChecked("#ChangeMainFields");
        setChecked("#ChangePayMethod");
        makeChosen();
    }
    function setMoreTaskAutos(clear) {
        $("#StartTaskName").unautocomplete();
        $("#NextTaskName").unautocomplete();
        if (clear)
            $('#StartTaskName,#StartTaskID,#NextTaskName,#NextTaskID, #StoreName, #StoreID').val('');
        $('.starttask,.nexttask').hide();
        var type = $('#FactorRole').val(), wftype = 0;
        if (type == FactorRoleEnum.StoreDraft)
            wftype = WorkflowTypeEnum.StoreDraft;
        else if (type == FactorRoleEnum.Purchase)
            wftype = WorkflowTypeEnum.Purchase;
        else if (type == FactorRoleEnum.PurchaseRequest)
            wftype = WorkflowTypeEnum.PurchaseRequest;
        else
            return;
        $('.starttask,.nexttask').show();
        autoCompleteNew({
            table: 'Task', qd: 'starttaskauto', textInput: "#StartTaskName", hiddenInput: "#StartTaskID"
            , moreUrl: 'Type=' + wftype
        });
        autoCompleteNew({
            table: 'Task', qd: 'anytaskauto', textInput: "#NextTaskName", hiddenInput: "#NextTaskID"
            , moreUrl: 'Type=' + wftype
        });
    }

    function setSecondMoreTaskAutos(clear) {
        $("#SecondStartTaskName").unautocomplete();
        $("#SecondNextTaskName").unautocomplete();
        if (clear)
            $('#SecondStartTaskName,#SecondStartTaskID,#SecondNextTaskName,#SecondNextTaskID').val('');
        $('.secondstarttask,.secondnexttask').hide();
        var secondtype = $('#SecondFactorRole').val(), secondwftype = 0;
        if (secondtype == FactorRoleEnum.StoreDraft)
            secondwftype = WorkflowTypeEnum.StoreDraft;
        else if (secondtype == FactorRoleEnum.Purchase)
            secondwftype = WorkflowTypeEnum.Purchase;
        else if (secondtype == FactorRoleEnum.PurchaseRequest)
            secondwftype = WorkflowTypeEnum.PurchaseRequest;
        else
            return;
        $('.secondstarttask,.secondnexttask').show();
        autoCompleteNew({
            table: 'Task', qd: 'starttaskauto', textInput: "#SecondStartTaskName", hiddenInput: "#SecondStartTaskID"
            , moreUrl: 'Type=' + secondwftype
        });
        autoCompleteNew({
            table: 'Task', qd: 'anytaskauto', textInput: "#SecondNextTaskName", hiddenInput: "#SecondNextTaskID"
            , moreUrl: 'Type=' + secondwftype
        });
    }
    function setAccMoreTaskAutos() {
        $("#AccStartTaskName").unautocomplete();
        $("#AccNextTaskName").unautocomplete();
        autoCompleteNew({
            table: 'Task', qd: 'starttaskauto', textInput: "#AccStartTaskName", hiddenInput: "#AccStartTaskID"
            , moreUrl: 'Type=' + WorkflowTypeEnum.Voucher
        });
        autoCompleteNew({
            table: 'Task', qd: 'anytaskauto', textInput: "#AccNextTaskName", hiddenInput: "#AccNextTaskID"
            , moreUrl: 'Type=' + WorkflowTypeEnum.Voucher
        });
    }
    // -------------------------
    // Startup code
    // -------------------------
    mID = toInt($("#MasterID").val(), -1);
    setValue("#State");
    if (mID == -1)
        $('#WorkflowType').val(getServerValue("workflowtype", "Workflow", "ID=" + $('#WorkflowID').val()));
    showMoreTasks();
    setChecked('#InheritRoles');
    setChecked('#AllowPrint');
    setChecked('#RequestRejectState');
    setChecked('#NotCalcTechnicalRight');
    setValue("#FactorRole");
    setValue("#SecondFactorRole");
    fillTable("get.aspx?op=GetXml&qd=taskviewer&TaskID=" + mID, '#tableItems', addSystemPosition);
    autoComplete('Stores', 'storeauto', '#StoreName', '#StoreID');


    doMore();
    $("#State").change(function () {
        showMoreTasks();
        setValue("#FactorRole");
        setValue("#SecondFactorRole");
        setMoreTaskAutos(true);
        setSecondMoreTaskAutos(true);
        setAccMoreTaskAutos(false);
    });
    $("#FactorRole").change(function () { setMoreTaskAutos(true); });
    setMoreTaskAutos(false);
    $("#SecondFactorRole").change(function () { setSecondMoreTaskAutos(true); });
    setSecondMoreTaskAutos(false);
    setAccMoreTaskAutos(false);

    function doMore() {
        function autoPostPack(event, data, formatted) {
            $(event.target).next().val(data[0]); // ID
        }
        autoComplete('Roles', 'enumauto1', "#tableItems .rolename", "#RoleID"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            });

        $('.addRole').click(function () {
            var table = $("#tableItems");
            $('tr:last', table).after(addSystemPosition(null));
            Growl.Notice(Lang.RowAddedSuccessfully);
            var lastRow = $('tr:last', table);
            autoComplete('Roles', 'enumauto1', "#tableItems tr:last .rolename", "#RoleID",
                autoPostPack,
                function (data, i, n, value) {
                    return data[1];
                });
            $('.removeRole', lastRow).click(function () {
                RemoveRoleRow($(this));
            });
        });

        $('.removeRole').click(function () {
            RemoveRoleRow($(this));
        });
    }

    function checkBuyAndSaleTopics() {
        var WorkflowType = $('#WorkflowType').val();
        if ($('#BuyAndSaleTopics').is(":checked")) {
            if (WorkflowType == WorkflowTypeEnum.StoreDraft) {
                $('.saletreepath').show();
                $('.buyandsaletreepath').show();
                $('.buytreepath').hide();
                $('.returntreepath').hide();
                $('.refusetreepath').hide();
            } else if (WorkflowType == WorkflowTypeEnum.Purchase) {
                $('.saletreepath').hide();
                $('.buyandsaletreepath').show();
                $('.buytreepath').show();
                $('.returntreepath').hide();
                $('.refusetreepath').hide();
            } else if (WorkflowType == WorkflowTypeEnum.Return) {
                $('.saletreepath').hide();
                $('.buyandsaletreepath').hide();
                $('.buytreepath').hide();
                $('.returntreepath').show();
                $('.refusetreepath').hide();
            } else if (WorkflowType == WorkflowTypeEnum.Refuse) {
                $('.saletreepath').hide();
                $('.buyandsaletreepath').hide();
                $('.buytreepath').hide();
                $('.returntreepath').hide();
                $('.refusetreepath').show();
            } else {
                $('.saletreepath').hide();
                $('.buyandsaletreepath').hide();
                $('.buytreepath').hide();
                $('.returntreepath').hide();
                $('.refusetreepath').hide();
            }
        }
        else {
            $('.saletreepath').hide();
            $('.buytreepath').hide();
            $('.returntreepath').hide();
            $('.refusetreepath').hide();
        }
        $('#BuyAndSaleTopics').click(function () {
            if ($(this).is(":checked")) {
                if (WorkflowType == WorkflowTypeEnum.StoreDraft) {
                    $('.saletreepath').show();
                    $('.buyandsaletreepath').show();
                    $('.buytreepath').hide();
                    $('.returntreepath').hide();
                    $('.refusetreepath').hide();
                } else if (WorkflowType == WorkflowTypeEnum.Purchase) {
                    $('.saletreepath').hide();
                    $('.buyandsaletreepath').show();
                    $('.buytreepath').show();
                    $('.returntreepath').hide();
                    $('.refusetreepath').hide();
                } else if (WorkflowType == WorkflowTypeEnum.Return) {
                    $('.saletreepath').hide();
                    $('.buyandsaletreepath').hide();
                    $('.buytreepath').hide();
                    $('.returntreepath').show();
                    $('.refusetreepath').hide();
                } else if (WorkflowType == WorkflowTypeEnum.Refuse) {
                    $('.saletreepath').hide();
                    $('.buyandsaletreepath').hide();
                    $('.buytreepath').hide();
                    $('.returntreepath').hide();
                    $('.refusetreepath').show();
                } else {
                    $('.saletreepath').hide();
                    $('.buyandsaletreepath').hide();
                    $('.buytreepath').hide();
                    $('.returntreepath').hide();
                    $('.refusetreepath').hide();
                }
            }
            else {
                $('.saletreepath').hide();
                $('.buytreepath').hide();
                $('.returntreepath').hide();
                $('.refusetreepath').hide();
            }
        });
    }
    setChecked("#ItsDocumentCreationState");
    setChecked("#BuyAndSaleTopics");
    setChecked("#ItsForProduction");
    checkBuyAndSaleTopics();
    autoCompleteTreePath('#SaleTreePathName', '#SaleTreePath', '#SaleSel');
    autoCompleteTreePath('#OweSaleTreePathName', '#OweSaleTreePath', '#OweSaleSel');
    autoCompleteTreePath('#EndedPriceOweTreePathName', '#EndedPriceOweTreePath', '#EndedPriceOweSel');
    autoCompleteTreePath('#EndedPriceDueTreePathName', '#EndedPriceDueTreePath', '#EndedPriceDueSel');
    autoCompleteTreePath('#BuyDueTreePathName', '#BuyDueTreePath', '#BuyDueSel');
    autoCompleteTreePath('#SaleDiscountTreePathName', '#SaleDiscountTreePath', '#SaleDiscountSel');
    autoCompleteTreePath('#SaleAwarezTreePathName', '#SaleAwarezTreePath', '#SaleAwarezSel');
    autoCompleteTreePath('#SaleTaxTreePathName', '#SaleTaxTreePath', '#SaleTaxSel');
    autoCompleteTreePath('#SalePursantTreePathName', '#SalePursantTreePath', '#SalePursantSel');
    autoCompleteTreePath('#SaleShipmentTreePathOweName', '#SaleShipmentTreePathOwe', '#SaleShipmentOweSel');
    autoCompleteTreePath('#SaleShipmentTreePathDueName', '#SaleShipmentTreePathDue', '#SaleShipmentDueSel');
    autoCompleteTreePath('#BuyTreePathName', '#BuyTreePath', '#BuySel');
    autoCompleteTreePath('#BuyDiscountTreePathName', '#BuyDiscountTreePath', '#BuyDiscountSel');
    autoCompleteTreePath('#BuyAwarezTreePathName', '#BuyAwarezTreePath', '#BuyAwarezSel');
    autoCompleteTreePath('#BuyTaxTreePathName', '#BuyTaxTreePath', '#BuyTaxSel');
    autoCompleteTreePath('#BuyShipmentTreePathOweName', '#BuyShipmentTreePathOwe', '#BuyShipmentSel');
    autoCompleteTreePath('#ReturnTreePathName', '#ReturnTreePath', '#ReturnSel');
    autoCompleteTreePath('#ReturnDiscountTreePathName', '#ReturnDiscountTreePath', '#ReturnDiscountSel');
    autoCompleteTreePath('#RefuseTreePathName', '#RefuseTreePath', '#RefuseSel');
    autoCompleteTreePath('#RefuseDiscountTreePathName', '#RefuseDiscountTreePath', '#RefuseDiscountSel');
    autoCompleteTreePath('#OverheadDueTreePathName', '#OverheadDueTreePath', '#OverheadDueSel');
    autoCompleteTreePath('#DirectSalaryDueTreePathName', '#DirectSalaryDueTreePath', '#DirectSalaryDueSel');
    autoCompleteTreePath('#SemiMadeTreePathName', '#SemiMadeTreePath', '#SemiMadeSel');
    autoCompleteTreePath('#BuyOtherCostsTreePathOweName', '#BuyOtherCostsTreePathOwe', '#BuyOtherCostsSel');
    autoCompleteTreePath('#SaleOtherCostsTreePathOweName', '#SaleOtherCostsTreePathOwe', '#SaleOtherCostsSel');
    autoCompleteTreePath('#ReturnEndedPriceOweTreePathName', '#ReturnEndedPriceOweTreePath', '#ReturnEndedPriceOweSel');
    autoCompleteTreePath('#ReturnEndedPriceDueTreePathName', '#ReturnEndedPriceDueTreePath', '#ReturnEndedPriceDueSel');

    insertValidation();
}