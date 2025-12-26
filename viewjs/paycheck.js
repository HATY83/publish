/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-21: ReceiverID autocomplete
92-10-19: file created
*/
function view_paycheck() {
    makeChosen();
    setTimeout(function () {
        $("#BankAccountCheckName").focus();
    }, 20);
    function replace_Print_Button() {
        var showRemain = 0;
        if ($("#PersonRemain").is(":checked")) {
            showRemain = 1;
        }
        replacePrintButton({
            primary: {
                text: Lang.Print,
                href: Router.Generate("print-bank-print", { params: { id: _Context.id }, query: { bankreport: "true" } })
            },
            other:
                [
                    {
                        text: Lang.PayCheckReceipt + ' 2',
                        href: Router.Generate("print-paycheckreceipt", { params: { ids: _Context.id, ShowRemain: showRemain }, query: { report: 'paycheckreceipt2', print: "true" } })
                    },
                    {
                        text: Lang.PayCheckReceipt,
                        href: Router.Generate("print-paycheckreceipt", { params: { ids: _Context.id, ShowRemain: showRemain }, query: { print: "true" } })
                    }
                ]
        });

    }
    if (_Context.id != -1) {
        replace_Print_Button();
        $("#PersonRemain").click(function () {
            $('.printbuttondiv').after('<button class="btn btn-primary btn-sm block-xs print" name="jqi_state0_button" id="jqi_state0_button" value="Print" autocomplete="off">چاپ</button>');
            $('.printbuttondiv').remove();
            replace_Print_Button();
        });
    }

    function displayDueDate() {
        var val = $('#DueDate').val();
        $('#DueDateStr').html(dateToString(val));
        if (mID <= 0)
            getDueDateInfo(val);
    }
    function displayAmount() {
        if (toInt($('#Amount').val(), 0) > 0)
            $('#AmountStr').html(numToString($('#Amount').val()));
    }

    function lastValues() {
        //var id = toInt($('#subDetailForm #PersonnelID').val(), 0);
        //if (id <= 0)
        //    return;
        //var u = 'get.aspx?op=Auto&table=Checks&qd=checkslast&q=' + id + appendTime();
        //var row = getServerValues(u);
        //if (row && row.length && row.length > 2) {
        //    // AccountNo, Bank, Branch
        //    $('#subDetailForm #AccountNo').val(row[0]);
        //    $('#subDetailForm #Bank').val(row[1]);
        //    $("#subDetailForm #Branch").val(row[2]);
        //}
    }

    var cnt = 0;

    function addRow(node) {

        var row = '<tr>';
        row += '<td data-th="' + Lang.Row + '" class="row-number align-center  width-40">' + (cnt + 1) + '</td>';

        row += '<td class="width-300" data-th="' + Lang.TopicName + '">'
            + '<input type="hidden" name="ID" value="' + getNodeVal(node, "ID", -1) + '" />'
            + '<input type="text" id="tpn_' + cnt + '" name="TreePathsName" value="'
            + getNodeVal(node, "TreePathsName") + '" class="treepathsname form-control input-sm align-center"/>'
            + '<input type="hidden" id="tp_' + cnt + '" name="TreePaths" value="' + getNodeVal(node, "TreePaths", 0) + '" class="treepaths" />'
            + '</td>';

        row += '<td data-th="' + Lang.AmountPrice + '" class="align-center acc width-200">'
            + '<input type="text" id="a_' + cnt + '" name="Amounts" value="'
            + getNodeVal(node, "Amounts") + '" class="amounts monetary validate[custom[integer]] form-control input-sm align-center" />'
            + '</td>';

        row += '<td data-th="' + Lang.Person + '" class="width-200 align-center">'
            + '<input type="text" id="p_' + cnt + '" name="PersonName" value="' + getNodeVal(node, "PersonName") + '" class="personname form-control input-sm" />'
            + '<input type="hidden" name="PersonID" value="' + getNodeVal(node, "PersonID") + '" />'
            + '</td>';

        row += '<td data-th="' + Lang.Project + '" class="width-200 align-center">'
            + '<input type="text" id="w_' + cnt + '" name="WardName" value="' + getNodeVal(node, "WardName") + '" class="wardname form-control input-sm" />'
            + '<input type="hidden" name="WardIDs" value="' + getNodeVal(node, "WardIDs") + '" />'
            + '</td>';

        //row += '<td data-th="' + Lang.Equipment + '" class="width-200 align-center">'
        //    + '<input type="text" id="e_' + cnt + '" name="EquipmentName" value="' + getNodeVal(node, "EquipmentName") + '" class="equipmentname form-control input-sm" />'
        //    + '<input type="hidden" name="EquipmentIDs" value="' + getNodeVal(node, "EquipmentIDs") + '" />'
        //    + '</td>';

        row += '<td data-th="' + Lang.CostCenter + '" class="width-200 align-center">'
            + '<input type="text" id="c_' + cnt + '" name="CostCenterName" value="' + getNodeVal(node, "CostCenterName") + '" class="costcentername form-control input-sm" />'
            + '<input type="hidden" name="CostCenterIDs" value="' + getNodeVal(node, "CostCenterIDs") + '" />'
            + '</td>';

        row += '<td class="align-center action-remove width-40">'
            + '<a id="r_' + cnt + '" class="btn btn-danger btn-xs btn-block btn-remove remove">'
            + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
            + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
            + '</a>'
            + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]); // ID
    }

    $('.add').click(addClick);
    function addClick() {
        var table = $('#tableItems');
        $('tr:last', table).after(addRow(null));
        disableKeydownOnLastInputByName('CostCenterName');
        Growl.Notice(Lang.RowAddedSuccessfully);
        var lastRow = $('tr:last', table);
        var more = null; //'Model=' + supplier;

        var amount = toFloat($('#Amount').val(), 0);
        var rowAmount = 0;

        $('.amounts').each(function (index, value) {
            rowAmount += toFloat($(value).val(), 0);
        });

        $('.amounts', lastRow).val(amount - rowAmount);

        autoCompleteFree('Equipment', 'equipmentchildsauto', "#tableItems tr:last .equipmentname", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });

        autoCompleteFree('CostCenter', 'costcenterchildsauto', "#tableItems tr:last .costcentername", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });

        autoCompleteFree('Ward', 'wardchildsauto', "#tableItems tr:last .wardname", "#justfurfun"
            , autoPostPack
            , function (data) {
                return data[1];
            });


        autoComplete('Personnel', 'personnelaccauto', "#tableItems tr:last .personname", "#justfurfun"
            , autoPostPack
            , function (data, i, n, value) {
                return data[1];
            });

        autoComplete('Trees', 'treesauto', "#tableItems .treepathsname", "#justfurfun"
            , function (event, data, formatted) {
                // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, TopicTitle, ProgramCode, Nature, EquipmentNeed, CanHaveSubTree
                var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
                if (hasChild || canHaveSubTree) {
                    $('#FromTopic, #FromTopicID').val('');
                    if (hasChild)
                        alert(Lang.HasChild);
                    else
                        alert(Lang.HasSubTreeBut);
                }
                $(event.target).next().val(data[0]);
            }, formatTreePath);

        $('.remove', lastRow).click(function () {
            removeRow($(this));
        });
        monetaryInputsSet('#subDetailForm');
        monetaryKeys('#SubDetailForm');
        commaInputs('#subDetailForm');
        insertValidation('#subDetailForm');
        $('input[name=TreePathsName]', lastRow).focus();
    };

    function removeRow($who) {
        var id = $who.attr('id'); // r_1
        id = id.substring(id.indexOf('_') + 1); // r_1  -->  1
        $('#tpn_' + id).val(""); // TreePathName
        $('#tp_' + id).val(''); // TreePath
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }

    function showDivs() {
        if ($('#dueD').val() == 1 || $('#subDetailForm #DueTreePath').val() != '' || $('#DailyCheck').is(":checked")) {
            if ($('#setstatus').val() == CheckStatusEnum.Refused && $('#MultiPerson').is(":checked"))
                $('#dueDiv').hide();
            else {
                if ($('#DailyCheck').is(":checked") && $("#subDetailForm #DueTreePath").val('')) {
                    $('#subDetailForm #DueTreePathName').val($('#subDetailForm #BankName').val());
                    $('#subDetailForm #DueTreePath').val($('#subDetailForm #BankTreePath').val());
                }
                $('#dueDiv').show();
            }
        }
        else {
            $('#dueDiv').hide();
        }
        if (($('#oweD').val() == 1) && !$('#MultiPerson').is(":checked")) { //|| $('#subDetailForm #OweTreePath').val() != ''
            $('#oweDiv').show();
        }
        else {
            $('#oweDiv').hide();
        }
    }

    function bindVouchers() {
        // Vouchers
        var _autourl = 'get.aspx?op=Auto&table=DocumentAccounting&qd=paycheckvouchers&q=' + $('#MasterID').val();
        var res = getRowtable(_autourl);
        if (res && res.length > 0) {
            $('#Voucher1').attr('href', "list.aspx?table=DocumentAccounting&id=" + res[0][0] + "&itemid=" + res[0][2]);
            $('#Voucher1').html(res[0][1]);
        }
        if (res && res.length > 1) {
            $('#Voucher2').attr('href', "list.aspx?table=DocumentAccounting&id=" + res[1][0] + "&itemid=" + res[1][2]);
            $('#Voucher2').html(res[1][1]);
        }
    }

    function showLabel() {
        var checked = $('#MultiPerson').is(":checked");
        if (checked) {
            $('.labels').hide();
            $('.persons').show();
        } else {
            $('.labels').show();
            $('.persons').hide();
        }
    }

    function commentsList() {
        $('.ac_results').hide();
        var _url = 'get.aspx?op=GetHtml&table=Paycheck&view=paycheckcommentselect' + appendTime();
        _url += appendTime();
        var btns = {};
        btns[Lang.Cancel] = "_CANCEL_";
        showPopup(_url, function (v, m, f) {
            if (f.SComments != '') {
                $('#Comments').val(f.SComments);

            }
            $('#Comments').focus();
        }, btns);
    }

    function showReciver() {
        var oweTreePath = $("#subDetailForm #OweTreePath").val();
        if (oweTreePath !== "") {
            var more = "&TreePath=" + oweTreePath;
            var personNeed = toBool(getServerValue("gettreepersonneed", "Trees", more), true);
            if (personNeed === true) {
                $("#ReciverPanel").show();
            } else {
                $("#ReciverPanel").hide();
            }
        }
    }
    // ------------------------------
    // startup code
    // ------------------------------
    if ($("#subDetailForm #PayDate").val() == '')
        $("#subDetailForm #PayDate").val(_Context.today);
    dateSelect('.dateSelect');
    setValue('#Status');
    $('#HiddenStatus').val($('#Status').val());
    setChecked('#DailyCheck');
    setChecked('#MultiPerson');
    setChecked('#AddToReceiverName');

    var repeat = $("#Repeat").val();
    if (toInt(repeat, 0) === 1) {
        $("#Serial, #DueDate, #Amount, #No").val("");
        $("#MasterID").val(-1);
        _Context.id = -1;
    }

    //$('#Comments').unbind('keyup');
    $('#Comments').keyup(function (e) {
        if (e.keyCode === 40) {
            commentsList();
        }
    });
    if ($('#DailyCheck').attr('checked')) {
        $("#DueDate").attr('readonly', 'readonly');
        $("#ReceiverName").removeClass('validate[required]');
    }
    $('#DailyCheck')
        .change(function () {
            if ($(this).attr('checked')) {
                $("#DueDate").val(_Context.today);
                $("#DueDate").attr('readonly', 'readonly');
                $("#ReceiverName").removeClass('validate[required]');
                displayDueDate();
            } else {
                $("#DueDate").val('');
                $("#DueDate").removeAttr('readonly');
                $("#ReceiverName").addClass('validate[required]')
            }
        });
    var mID = toInt($('#MasterID').val(), -1);

    if (mID > 0)
        $("#Amount").focus();

    triggerChosenUpdate("#Status");

    $('#DailyCheck').change(showDivs);
    $('#MultiPerson').change(function () {
        showLabel();
        if ($(this).is(":checked")) {
            addClick();
        }
    });

    if (!hasValuePositive($('#UserID').val()))
        $('#UserID').val(_Context.userID);
    if (!hasValuePositive($('#MasterID').val()))
        $('#Status').val(CheckStatusEnum.New);

    if (!$('#setstatus').val())
        $('#setstatus').val($('#Status').val());

    if ($('#setstatus').val() == CheckStatusEnum.Received) {
        $('#Status, #HiddenStatus').val(CheckStatusEnum.Received);
        if ($("#subDetailForm #DueTreePath").val('')) {
            $('#subDetailForm #DueTreePathName').val($('#subDetailForm #BankName').val());
            $('#subDetailForm #DueTreePath').val($('#subDetailForm #BankTreePath').val());
        }
    }
    if ($('#setstatus').val() == CheckStatusEnum.New) {
        $('#Status, #HiddenStatus').val(CheckStatusEnum.New);
        if ($("#subDetailForm #OweTreePath").val() == '')
            setDefault('TreePath', 'getpaycheckdefaulttreepath', "#subDetailForm #OweTreePathName", "#subDetailForm #OweTreePath");
    }
    else if ($('#setstatus').val() == CheckStatusEnum.Refused) {
        $('#Status, #HiddenStatus').val(CheckStatusEnum.Refused);
        triggerChosenUpdate("#Status, #HiddenStatus");
        if ($("#subDetailForm #DueTreePath").val() == '')
            setDefault('TreePath', 'getpaycheckdefaulttreepath', "#subDetailForm #DueTreePathName", "#subDetailForm #DueTreePath");
    }
    else if ($('#setstatus').val() == CheckStatusEnum.TakeBack) {
        $('#subDetailForm #DueTreePathName').val('');
        $('#subDetailForm #OweTreePathName').val('');
        $('#Status, #HiddenStatus').val(CheckStatusEnum.TakeBack);
    }


    var bankAccountCheckFinished = $('#BankAccountCheckFinished').val();
    if (bankAccountCheckFinished != 'True') {
        autoComplete('BankAccountCheck', 'bankaccountcheckauto', '#BankAccountCheckName', '#BankAccountCheckID'
            , function (event, data, formatted) {
                $('#subDetailForm #BankName').val(data[3]);
                $('#subDetailForm #BankTreePath').val(data[2]);
                // serial : get unused one
                var serial = getServerValue("reternpaycheckminserial", "PayCheck", "&BankAccountCheckID=" + data[0]);
                if (!serial) {
                    alert(Lang.PayCheckJsM1);
                    runQuery('bankaccountcheckupdateformpaycheck', 'PayCheck', '&ID=' + data[0]);
                }
                else {
                    $('#Serial').val(serial);
                }

                $('#Serial').attr('readonly', false);
                $('#Serial').unautocomplete();
                // #Res.Serial, #Res.Serial Serial2, Amount, DueDate, ReceiverName, No, documentNo, Status
                autoComplete('BankAccountCheck', 'bankaccountcheckserialauto', '#Serial', '#justforfun'
                    , function (event, data, formatted) {
                        if (data[5] || data[6] || data[7] == 11) // has no or DocumentNo or disproof
                            $('#Serial').val('');
                        else
                            $('#Serial').val(data[0]);
                    }, function (data, i, n, value) {
                        // $('#Serial').val('');
                        if (data[5] && data[7] != 11) {
                            // used// data[7] != 11//disproof checks
                            return Lang.Serial + " : " + data[0] + "<br />" + Lang.PayCheck + " - " + Lang.No + " : " + data[5]
                                + ", " + Lang.Reciever + " : " + data[4]
                                + "<br />" + Lang.DueDate + " : " + data[3]
                                + ", " + Lang.AmountPrice + " : " + data[2];
                        }
                        if (data[6]) {
                            return Lang.Serial + " : " + data[0] + "<br />" + Lang.UsedInDocAccounting + " : " + data[6];
                        }
                        if (data[7] == 11) {
                            return Lang.Serial + " : " + data[0] + "<br />" + Lang.DisProof;
                        }
                        return Lang.Serial + " : " + data[0] + "<br />" + Lang.Unused;
                    }, null, null, null, 'TreePath=NULL&BankAccountCheckID=' + data[0]);
            });
    } else {
        $('#BankAccountCheckName').attr('readonly', 'readonly');
    }

    autoComplete('Trees', 'treesbanksauto', '#BankName', '#subDetailForm #BankTreePath'
        , function (event, data, formatted) {
            // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due
            var hasChild = data[5] != '';
            if (hasChild) {
                $('#subDetailForm #BankName').val('');
                $('#subDetailForm #BankTreePath').val('');
                alert(Lang.HasChild);
            }
        }, formatTreePath, null, null);
    autoComplete('Personnel', 'personnelselectauto', '#subDetailForm #ReceiverName', '#subDetailForm #ReceiverID', lastValues
        , function (data, i, n, value) {
            $('#subDetailForm #ReceiverID').val('');
            return formatPersonnelItem(data);
        });
    autoCompleteTreePath('#subDetailForm #TreePathName', '#subDetailForm #TreePath', '#subDetailForm #selTree');
    autoCompleteTreePath('#subDetailForm #DueTreePathName', '#subDetailForm #DueTreePath', '#subDetailForm #selDueTree');
    autoCompleteTreePath('#subDetailForm #OweTreePathName',
        '#subDetailForm #OweTreePath',
        '#subDetailForm #selOweTree',
        null,
        function (event, data) {
            if (data) {
                // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, TopicTitle, ProgramCode, Nature, EquipmentNeed, CanHaveSubTree
                var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]), isPersonNeed = toBool(data[2]);
                if (hasChild || canHaveSubTree) {
                    $('#subDetailForm #OweTreePathName').val('');
                    $('#subDetailForm #OweTreePath').val('');
                    if (hasChild)
                        alert(Lang.HasChild);
                    else
                        alert(Lang.HasSubTreeBut);
                }

                if (!isPersonNeed) {
                    $("#ReciverPanel").hide();
                } else {
                    $("#ReciverPanel").show();
                }
            }
        },
        function (data) {
            if (data) {
                var isPersonNeed = toBool(data.SPeNeed);
                if (!isPersonNeed) {
                    $("#ReciverPanel").hide();
                } else {
                    $("#ReciverPanel").show();
                }
            }
        });
    autoComplete('Ward', 'wardchildsauto', '#WardName', '#WardID', null, null
        , function (data, value) {
            return data[1]; //3
        }, null, null, null, false);
    //autoComplete('Equipment', 'equipmentchildsauto', '#EquipmentName', '#EquipmentID', null, null
    //    , function (data, value) {
    //        return data[1]; // 3
    //    }, null, null, null, false);
    autoComplete('CostCenter', 'costcenterchildsauto', '#CostCenterName', '#CostCenterID', null, null
        , function (data, value) {
            return data[1]; // 3
        }, null, null, null, false);
    lastValues();

    showLabel();
    showDivs();
    bindVouchers();

    showReciver();

    fillTable("get.aspx?op=GetXml&qd=paycheckitems&PayCheckID=" + mID, '#tableItems', addRow);

    $('.remove').click(function () {
        removeRow($(this));
    });

    $('#DueDate').blur(displayDueDate);
    $('#Amount').keyup(displayAmount);

    insertValidation('#subDetailForm');
    monetaryInputsSet('#subDetailForm', '#PayDate');
    commaInputs('#subDetailForm');

    //$('#NewPerson').click(function () {
    //    var oldID = _Context.id;
    //    function showcallback(v, m, f) {
    //        if (v == 'OK') {
    //            generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
    //            if (!_Context.success)
    //                return false;
    //            $('#ReceiverName').val(f.Name + ' ' + f.Surname);
    //            $('#ReceiverID').val(_Context.resultID);
    //        }
    //        _Context.id = oldID;
    //    }
    //    _Context.id = -1;
    //    var _url = 'get.aspx?op=GetHtml&table=Personnel&qd=paycheck&id=-1&view=person' + appendTime();
    //    showPopup(_url, showcallback, getButtons());
    //});

    showPersonBook('#ReceiverID', true);

    var cnt = 0, selectCheckBoxClass = "", purchaseSelected = ""
    function addPurchaseRow(node) {
        if (mID > 0)
            purchaseSelected = getNodeVal(node, "PurchaseID");
        var row = '<tr class="datarow">';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + '<label for="ps_' + cnt + '">' + (cnt + 1) + '&nbsp;&nbsp;&nbsp;</label>'
            + '<input type="checkbox" id="ps_' + cnt + '" name="PurchaseSelect" class="purchaseselect ' + selectCheckBoxClass + '"/>'
            + '<input type="hidden" id="id_' + cnt + '" name="ID2" value="' + getNodeVal(node, "ID", "-1") + '" class="form-control input-sm"/>'
            + '<input type="hidden" id="psid_' + cnt + '" name="PurchaseSelected" value="' + purchaseSelected + '" class="purchaseselected form-control input-sm"/>'
            + '<input type="hidden" id="pid_' + cnt + '" name="PurchanseID" value="' + getNodeVal(node, "PurchaseID") + '" class="purchanseid form-control input-sm"/>'
            + '</td>';

        row += '<td data-th="' + Lang.FactorNo + '" calss="center">'
            + '<input type="hidden" id="ns_' + cnt + '" name="NOSerial" value="' + getNodeVal(node, "NOSerial") + '" class="noserial form-control input-sm"/>'
            + getNodeVal(node, "NOSerial")
            + '</td>';

        row += '<td data-th="' + Lang.SellerNoSerialComplete + '" calss="center">'
            + '<input type="hidden" id="sns_' + cnt + '" name="SellerNOSerial" value="' + getNodeVal(node, "SellerNOSerial") + '" class="sellernoserial form-control input-sm"/>'
            + getNodeVal(node, "SellerNOSerial")
            + '</td>';

        row += '<td data-th="' + Lang.SellerName + '">'
            + '<input type="hidden" id="sname_' + cnt + '" name="SellerName" value="' + getNodeVal(node, "SellerName") + '" class="sellername form-control input-sm"/>'
            + getNodeVal(node, "SellerName")
            + '</td>';

        row += '<td data-th="' + Lang.FactorDate + '">'
            + '<input type="hidden" id="rd_' + cnt + '" name="ReceiptDate" value="' + getNodeVal(node, "ReceiptDate") + '" class="receiptdate form-control input-sm"/>'
            + getNodeVal(node, "ReceiptDate")
            + '</td>';

        row += '<td data-th="' + Lang.PayDate + '">'
            + '<input type="hidden" id="pd_' + cnt + '" name="PayDate" value="' + getNodeVal(node, "PayDate") + '" class="paydate form-control input-sm align-center" />'
            + getNodeVal(node, "PayDate")
            + '</td>';

        row += '<td data-th="' + Lang.FinalPrice + '">'
            + '<input type="hidden" id="fp_' + cnt + '" name="FinalPrice" value="' + (toFloat(toMonetary(getNodeVal(node, "FinalPrice")), 0.0)).toFixed(_Context.decimalPoints) + '" class="finalprice form-control input-sm align-center" />'
            + numberWithCommas((toFloat(toMonetary(getNodeVal(node, "FinalPrice")), 0.0)).toFixed(_Context.decimalPoints))
            + '</td>';

        //row += '<td data-th="' + Lang.Remain + '">'
        //    + '<input type="hidden" id="remain_' + cnt + '" name="Remain" value="' + (toFloat(toMonetary(getNodeVal(node, "Remain")), 0.0)).toFixed(_Context.decimalPoints) + '" class="remain form-control input-sm align-center" />'
        //    + numberWithCommas((toFloat(toMonetary(getNodeVal(node, "Remain")), 0.0)).toFixed(_Context.decimalPoints))
        //    + '</td>';

        if (mID > 0)
            row += '<td class="align-center action-remove">'
                + '<a class="btn btn-danger btn-xs btn-block btn-remove removepurchase" id="rp_' + cnt + '">'
                + '<span class="visible-xs-inline-block visible-sm-inline-block margin-5-left"> ' + Lang.ColDel + ' </span>'
                + '<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>'
                + '</a>'
                + '</td>';

        row += '</tr>';
        cnt++;
        return row;
    }

    $("#ReceiverName").blur(function () {
        if (mID <= 0 && toInt($('#').val(), 0) != 1) {

            var receiverId = toInt($("#ReceiverID").val(), 0);
            if (receiverId > 0) {
                $('#tablePurchase .datarow').remove();
                $('#subDetailForm #SumPurchaseSelectedAmount').val(0);
                $('#subDetailForm #Amount').val(0);
                $('#subDetailForm #Amount').blur();
                cnt = 0;
                fillTable("get.aspx?op=GetXml&qd=getsellernotpaiedpurchase&SellerID=" + receiverId + "&SortColumn=PayDate&SortType=ASC", '#tablePurchase', addPurchaseRow);
                if (cnt > 0)
                    $('#PurchaseTableDiv').removeClass('hidden');
                $('#tablePurchase .purchaseselect').each(function () {
                    purchaseSelectCheck($(this));
                })

                $('#tablePurchase th').click(function () {
                    let headerIndex = $(this).index();
                    if (headerIndex > 0) {
                        sc = ["", "NOSerial", "SellerNOSerial", "SellerName", "ReceiptDate", "PayDate", "FinalPrice"];
                        ht = [Lang.Row, Lang.FactorNo, Lang.SellerNoSerialComplete, Lang.SellerName, Lang.FactorDate, Lang.PayDate, Lang.FinalPrice];
                        $('#tablePurchase th').each(function () {
                            $(this).find('.sort-symbol').text(ht[$(this).index()]);
                        });
                        const currentSortTypeValue = $(this).attr('sort-type');
                        const newSortTypeValue = currentSortTypeValue === 'asc' ? 'desc' : 'asc';
                        $(this).attr('sort-type', newSortTypeValue);

                        const symbol = currentSortTypeValue === 'asc' ? '▲' : '▼';
                        $(this).find('.sort-symbol').text(ht[headerIndex] + '  ' + symbol);

                        cnt = 0;
                        $('#tablePurchase .datarow').remove();
                        $('#subDetailForm #SumPurchaseSelectedAmount').val(0);
                        $('#subDetailForm #Amount').val(0);
                        //$('#subDetailForm #Amount').blur();
                        fillTable("get.aspx?op=GetXml&qd=getsellernotpaiedpurchase&SellerID=" + receiverId + "&SortColumn=" + sc[headerIndex] + "&SortType=" + currentSortTypeValue, '#tablePurchase', addPurchaseRow);
                        if (cnt > 0)
                            $('#PurchaseTableDiv').removeClass('hidden');
                        $('#tablePurchase .purchaseselect').each(function () {
                            purchaseSelectCheck($(this));
                        });
                    }
                });
            }
        }
    });

    $('#SelectAll').change(function () {
        if ($(this).attr('checked') == 'checked')
            $('#tablePurchase .purchaseselect').each(function () {
                if (!$(this).attr('checked')) {
                    $(this).attr('checked', 'checked');
                    //if ($(this).attr('id') == 'ps_' + ($('#tablePurchase .purchaseselect').length - 1))
                    purchaseCheckboxClick($(this));
                }
            })
        else {
            $('#tablePurchase .purchaseselect').each(function () {
                if ($(this).attr('checked')) {
                    $(this).attr('checked', false);
                    //if ($(this).attr('id') == 'ps_' + ($('#tablePurchase .purchaseselect').length - 1))
                    purchaseCheckboxClick($(this));
                }
            })
        }
    });

    if (mID > 0) {
        $('#tablePurchase .datarow').remove();
        cnt = 0;
        selectCheckBoxClass = "hidden";
        $('#SelectAll').hide();
        fillTable("get.aspx?op=GetXml&qd=getpaychechpurchase&PayCheckID=" + mID, '#tablePurchase', addPurchaseRow);
        if (cnt > 0)
            $('#PurchaseTableDiv').removeClass('hidden');
        $('.removepurchase').click(function () {
            RemovePurchase($(this));
        });

    }

    function purchaseSelectCheck(elm) {
        elm.click(function () {
            purchaseCheckboxClick(elm);
        });
    }

    function purchaseCheckboxClick(elm) {
        var id = elm.attr('id');
        id = id.substring(id.indexOf('_') + 1);
        var payCheckAmount = toFloat($('#subDetailForm #Amount').val(), 0);
        var sumPurchaseSelectedAmount = toFloat($('#subDetailForm #SumPurchaseSelectedAmount').val(), 0);

        var purchaseFinalPrice = toFloat($('#fp_' + id).val(), 0);
        var purchaseId = toFloat($('#pid_' + id).val(), 0);
        if (elm.is(":checked")) {
            elm.closest('tr').addClass('selected');
            $('#psid_' + id).val(purchaseId);
            payCheckAmount += purchaseFinalPrice;
            sumPurchaseSelectedAmount += purchaseFinalPrice;
        }
        else {
            payCheckAmount -= purchaseFinalPrice;
            sumPurchaseSelectedAmount -= purchaseFinalPrice;
            elm.closest('tr').removeClass('selected');
            $('#psid_' + id).val('');
        }
        $('#subDetailForm #Amount').val(numberWithCommas(payCheckAmount));
        $('#subDetailForm #SumPurchaseSelectedAmount').val(sumPurchaseSelectedAmount);
        $('#subDetailForm #Amount').blur();
        getDueDateInfo("");
    }

    function RemovePurchase($who) {
        var id = $who.attr('id'); // pr_1
        id = id.substring(3); // pr_1  -->  1
        //alert(id);
        $('#psid_' + id).val(""); // 
        $('#pid_' + id).val(""); // 
        $who.parent().parent().hide();
        Growl.Notice(Lang.DeletedSuccessfully);
    }

    function getDueDateInfo(dueDate) {
        var ids = "-1";
        if (dueDate == "") {
            ids = "";
            $('#tablePurchase .purchaseselected').each(function () {
                if (toInt($(this).val(), 0) > 0) {
                    ids += $(this).val() + ',';
                }
            });
            if (ids.length > 0) {
                ids = ids.substring(0, ids.length - 1);
            }
        }
        _url = 'get.aspx?op=Auto&table=Purchase&qd=getpaycheckduedateinfo&IDs=' + ids + '&CustomerID=' + $('#subDetailForm #ReceiverID').val() + '&DueDate=' + dueDate;
        var payCheckDuedateInfo = getServerValues(_url);
        if (payCheckDuedateInfo) {
            if (payCheckDuedateInfo[0] != '')
                $('#subDetailForm #DueDate').val(payCheckDuedateInfo[0]);

            var info = '  ' + Lang.DueDate + ' ' + Lang.Last + ' ' + Lang.DAModePayCheck + ' ' + Lang.To2 + ' ' + $('#subDetailForm #ReceiverName').val() + ': ' + payCheckDuedateInfo[1]
                + ' ---> ' + Lang.AmountPrice + ' ' + Lang.Last + ' ' + Lang.DAModePayCheck + ' ' + Lang.To2 + ' ' + $('#subDetailForm #ReceiverName').val() + ': ' + numberWithCommas((toFloat(toMonetary(payCheckDuedateInfo[2]), 0.0)).toFixed(_Context.decimalPoints))
                + ' ---> ' + Lang.TotalAmount + ' ' + Lang.PayCheck + ' ' + Lang.Date + ' ' + $('#subDetailForm #DueDate').val() + ': ' + payCheckDuedateInfo[3]
                + ' ---> ' + Lang.TotalPrice + ' ' + Lang.PayCheck + ' ' + Lang.Date + ' ' + $('#subDetailForm #DueDate').val() + ': ' + numberWithCommas((toFloat(toMonetary(payCheckDuedateInfo[4]), 0.0)).toFixed(_Context.decimalPoints))
                + ' ---> ' + Lang.TotalAmount + ' ' + Lang.PayCheck + ' ' + Lang.ThatMonth + ': ' + payCheckDuedateInfo[5]
                + ' ---> ' + Lang.TotalPrice + ' ' + Lang.PayCheck + ' ' + Lang.ThatMonth + ': ' + numberWithCommas((toFloat(toMonetary(payCheckDuedateInfo[6]), 0.0)).toFixed(_Context.decimalPoints))
            $('#PayCheckDueDateInfo').html(info)
        }
    }

    $('#Amount').blur(function () {
        displayAmount();
        var amount = toFloat($(this).val(), 0);
        var sumPurchaseSelectedAmount = toFloat($('#SumPurchaseSelectedAmount').val(), 0);
        if (amount < sumPurchaseSelectedAmount) {
            Growl.Error(Lang.PayCheckAmountLimitMsg, 4000);
            $(this).val(numberWithCommas(sumPurchaseSelectedAmount));
        }
    })

    //if (toInt($('#FromPurchaseFieldController').val(), 0) == 1) {
    //    $('.frompurchasefeildController').hide();
    //    $('#subDetailForm #Amount').attr('readonly', 'readonly');
    //}

    displayDueDate();
    displayAmount();
}