function view_metaspecification() {
    $(function () {
        $('#Title').focus();
        setValue('#SelectionType');
        setTimeout(function() {
                $('#Parent').focus();
            },
            2);
        var autourl = 'get.aspx?op=Auto&table=MetaSpecification&qd=metaspecificationauto' + appendTime();
        var more = null;
        if (_Context.isStoreUser) {
            more = "VendorID=" + _Context.userID;
        }
        autoComplete('MetaSpecification', 'metaspecificationauto', '#Parent', '#ParentID', null, null, null, more, autourl);
        insertValidation();
    });
}