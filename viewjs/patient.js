function view_patient() {

    autoComplete('Personnel',
        'ppersonnelauto',
        "#subDetailForm2 #PersonnelName",
        "#subDetailForm2 #PersonnelID",
        autoPostPack,
        function (data, i, n, value) {
            return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Other + ':' + '</div>';
        });
    function autoPostPack(event, data, formatted) {
        var id = $(event.target).attr('id');
        $(event.target).next().val(data[0]); // RoleID
    }

    $('#subDetailForm2 #NewPerson').click(function () {
        if (toInt($('#subDetailForm2 #PersonnelID').val(), 0) <= 0) {
            var oldID = _Context.id;
            function showcallback(v, m, f) {
                if (v == 'OK') {
                    generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
                    if (!_Context.success)
                        return false;
                    $('#subDetailForm2 #PersonnelName').val(f.Name.trim() + ' ' + f.Surname.trim());
                    $('#subDetailForm2 #PersonnelID').val(_Context.resultID);
                }
                _Context.id = oldID;
            }
            _Context.id = -1;
            var _url = 'get.aspx?op=GetHtml&table=Personnel&id=-1&view=person&PersonType=1&Name=' + $("#subDetailForm2 #PatientName").val() + appendTime();
            showPopup(_url, showcallback, getButtons());
        }
    });
    var cnt = 0, factorId_old = 0, factorId_new = 0, trClass = "depth0";
    function addStoreDraftRow(node) {
        factorId_new = toInt(getNodeVal(node, "ID"), 0);
        if (factorId_new != factorId_old) {
            if (trClass == "depth0")
                trClass = "depth1";
            else if (trClass == "depth1")
                trClass = "depth0";
        }

        var row = '<tr class="datarow ' + trClass +'">';

        row += '<td class="row-cell" data-th="' + Lang.Row + '">'
            + '<label>' + (cnt + 1) + '&nbsp;&nbsp;&nbsp;</label>'
            + '<input type="hidden" id="sid_' + cnt + '" name="StoreDraftID" value="' + getNodeVal(node, "ID") + '" class="storedraftid form-control input-sm"/>'
            + '</td>';

        row += '<td data-th="' + Lang.FactorNo + '">'
            + '<input type="hidden" id="ns_' + cnt + '" name="NOSerial" value="' + getNodeVal(node, "NoSerial") + '" class="noserial form-control input-sm"/>'
            + '<a target="_blank" href="list.aspx?table=StoreDraft&menu=accountinga&view=drugstorestoredrafts&id=' + getNodeVal(node, "ID") + '">' + (factorId_new != factorId_old ? getNodeVal(node, "NoSerial") : '') + '</a>'
            + '</td>';

        row += '<td data-th="' + Lang.FactorDate + '">'
            + '<input type="hidden" id="rd_' + cnt + '" name="FactorDate" value="' + getNodeVal(node, "FactorDate") + '" class="factordate form-control input-sm"/>'
            + (factorId_new != factorId_old ? getNodeVal(node, "FactorDate") : '')
            + '</td>';

        row += '<td data-th="' + Lang.CommodityName + '">'
            + '<input type="hidden" id="sn_' + cnt + '" name="StoreServiceName" value="' + getNodeVal(node, "StoreServiceName") + '" class="storeservicename form-control input-sm"/>'
            + getNodeVal(node, "StoreServiceName")
            + '</td>';

        row += '<td data-th="' + Lang.NumOrValue + '">'
            + '<input type="hidden" id="da_' + cnt + '" name="DeliveredAmount" value="' + getNodeVal(node, "DeliveredAmount") + '" class="deliveredamount form-control input-sm"/>'
            + getNodeVal(node, "DeliveredAmount")
            + '</td>';

        row += '<td data-th="' + Lang.Comments + '">'
            + '<textarea type="text" id="co_' + cnt + '" name="Comments"'
            + 'class="form-control input-sm" rows="1" title="' + getNodeVal(node, "Comments") + '" readonly="readonly" >' + getNodeVal(node, "Comments") + '</textarea>'
            + '</td>';

        row += '</tr>';
        cnt++;
        if (factorId_new != factorId_old) {
            factorId_old = factorId_new;
        }
        return row;
    }


    var mId = toInt($('#ID').val(), 0);
    if (mId > 0)
    {
        fillTable("get.aspx?op=GetXml&qd=getpatientstoredraft&table=StoreDraft&PatientID=" + mId, '#tableStoreDraft', addStoreDraftRow);
    }

    insertValidation("#subDetailForm2");
    setChecked("#subDetailForm2 #IncurablePatient");
}