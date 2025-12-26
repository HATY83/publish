function view_pcpos() {
        $('#Name').focus();
    setValue('#PosType');
    posTypeChange();

    function posTypeChange() {
        var posType = toInt($('#PosType').val(), 0);
        if (posType == 2) { //samanPos
            $('#SerialNumber').val("");
            $('#AcceptorId').val("");
            $('#PosPort').val("");
            $('#SerialNumber').attr('disabled', true);
            $('#AcceptorId').attr('disabled', true);
            $('#PosPort').attr('disabled', true);
            $('#TerminalId').attr('disabled', false);
        }
        else if (posType == 1 || posType == 5 || posType == 6 || posType == 3) //topPos || pasargad || sadad || bepardakht
        {
            $('#SerialNumber').val("");
            $('#AcceptorId').val("");
            $('#TerminalId').val("");
            $('#SerialNumber').attr('disabled', true);
            $('#AcceptorId').attr('disabled', true);
            $('#TerminalId').attr('disabled', true);
            $('#PosPort').attr('disabled', false);
        }
        else
        {
            $('#SerialNumber').attr('disabled', false);
            $('#AcceptorId').attr('disabled', false);
            $('#PosPort').attr('disabled', false);
            $('#TerminalId').attr('disabled', false);
        }
    }
    $('#PosType').change(posTypeChange);
    insertValidation();

    autoComplete('Trees', 'accesstreesbanksauto', '#TreePathName', '#TreePath', function (event, data, formatted) {
        // TreePath, Titles, PersonNeed, ProjectNeed, TopicCode, Child, Owe, Due, Nature, TopicTitle, ProgramCode, EquipmentNeed, CanHaveSubTree
        var hasChild = toBool(data[5]), canHaveSubTree = toBool(data[12]);
        if (hasChild || canHaveSubTree) {
            if (hasChild)
                alert(Lang.HasChild);
            else
                alert(Lang.HasSubTreeBut);
        }
    }, formatTreePathDrugStore, function (data, value) { return data[9] }, null, 'get.aspx?op=Auto&table=Trees&qd=accesstreesbanksauto' + appendTime());
}