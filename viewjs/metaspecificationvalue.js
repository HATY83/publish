function view_metaspecificationvalue() {
    var id = $.urlParam('id');
    function getMetaTitle() {
        var more = '&ID=' + id;
        var mtitle = getServerValue('getmetatitle', 'MetaSpecification', more);
        return mtitle;
    }

    $('.popupTitle').html(getMetaTitle());
}