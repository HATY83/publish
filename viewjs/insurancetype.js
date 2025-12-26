/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-23: file created
*/
function view_insurancetype() {

    // ------------------------------
    // startup code
    // ------------------------------
    var curId = toInt($('#ID').val(), -1);
    if (curId > 0)
    {
        $('#Code').attr('readonly', true);// because it is important for web service call
    }
    var autourl = 'get.aspx?op=Auto&table=InsuranceType&qd=insurancetypeauto&CurId=' + curId + appendTime();
    autoComplete('InsuranceType', 'insurancetypeauto', '#Parent', '#ParentID', null, null, null, null, autourl);

    function insuranceKindChange() {
        var insuranceKind = toInt($('#InsuranceKind').val(), 0);
        if (insuranceKind == 0) {
            $('.secondinsurance').hide();
            $('.insurance').show();
        }
        else if (insuranceKind == 1) {
            $('.secondinsurance').show();
            $('.insurance').hide();
        }
    }

    function autoPostPack(event, data, formatted) {
        var id = $(event.target).attr('id');
        $(event.target).next().val(data[0]); // RoleID
    }
    autoComplete('Personnel',
        'ppersonnelauto',
        "#PersonnelName",
        "#PersonnelID",
        autoPostPack,
        function (data, i, n, value) {
                return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Other + ':' + '</div>';
        });

    if (_Context.isAccountingVer)
        $('.noacc').hide();

    if (toInt($('#ID').val(), -1) == -1) {
        $('#Enabled').attr("checked", 'checked');
        $('#Editable').attr("checked", 'checked');
        $('#IsAllowedToDrugReplacement').attr("checked", 'checked');
    }
    else {
        setChecked("#Enabled");
        setChecked("#Editable");
        setChecked("#IsAllowedToDrugReplacement");
    }
    setChecked("#NoTechnicalRight");
    setValue('#InsuranceKind');
    setValue('#SecondInsuranceRange');
    $('#InsuranceKind').change(insuranceKindChange);
    insuranceKindChange();
    makeChosen();

    $('#NewPerson').click(function () {
        if (toInt($('#PersonnelID').val(), 0) <= 0) {
        var oldID = _Context.id;
        function showcallback(v, m, f) {
            if (v == 'OK') {
                if (f.PersonType === "2") {
                    let _surname = $('#Surname').val() + '';
                    _surname = _surname.trim();
                    if (_surname !== '' && !_surname.startsWith('_')) {
                        $('#Surname').val('_' + _surname);
                    }
                    else if (_surname === '') {
                        $('#Surname').val(' ');
                    }
                }
                generalOKScalar(v, m, f, 'personupdate', 'personinsert', 'Personnel', '#subDetailForm');
                if (!_Context.success)
                    return false;
                $('#PersonnelName').val(f.Name + ' ' + f.Surname);
                $('#PersonnelID').val(_Context.resultID);
            }
            _Context.id = oldID;
        }
        _Context.id = -1;
        var _url = 'get.aspx?op=GetHtml&table=Personnel&qd=paycheck&id=-1&view=person&PersonType=2&Name=' + $("#Title").val() + appendTime();
            showPopup(_url, showcallback, getButtons());
        }
    });
    //$('#detailForm').formly();
    // binds form submission and fields to the validation engine
    commaInputsSet();
    commaInputs();
    percentInputsSet();
    monetaryKeys();
    insertValidation();
}