function view_orgunit() {
    var mID = toInt($('#ID').val(), -1);
    autoComplete('OrgUnit', 'orgunitauto', '#ParentName', '#ParentID');
    if (mID === -1)
        $('#Enabled').attr("checked", 'checked');
    else
        setChecked("#Enabled");
    insertValidation();
}