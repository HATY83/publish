function view_langs() {
    document.title = Lang.LangEdit;
    var mLang = "fa";
    function doCommand(com, grid) {
        if (com == Lang.ShowSingleWord) //
        {
            if ($('.showsingleword').hasClass('glyphicon-ok')) {
                $('.showsingleword').removeClass('glyphicon glyphicon-ok');
            } else {
                $('.showsingleword').toggleClass('glyphicon glyphicon-ok');
            }
            var more = encodeURIComponent("LangType='" + mLang + "' AND CHARINDEX('_', Separation)=0 ");
            if (!$('.showsingleword').hasClass('glyphicon-ok')) {
                more = encodeURIComponent("LangType='" + mLang + "'");
            }
            var _url = 'service.asmx/GetList?table=LanguageManagement&qd=languagemanagement&more=' + more + appendTime();
            $("#flexi").flexOptions({ url: _url });
            $('#fRefresh').click();
            return;
        }
        generalCommand(com, grid);
    }
    function prepare() {
        if (_options.lang != '')
            mLang = _options.lang;
        // read mLang
    }
    function run() {
        prepare();
        var more = encodeURIComponent("LangType='" + mLang + "'");
        var _url = 'service.asmx/GetList?table=LanguageManagement&qd=languagemanagement&more=' + more + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', sortable: false, hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.Phrase, name: 'Phrase', sortable: true, css_class: 'width-200' },
                            { display: Lang.FaTitle, name: 'FaMeaning', sortable: true, css_class: 'width-300', hide: mLang == "fa" },
                            { display: Lang.GeneratedMeaning, name: 'GeneratedMeaning', sortable: true, css_class: 'width-300' },
                            { display: Lang.FinalMeaning, name: 'FinalMeaning', sortable: true, css_class: 'width-300' },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                            { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                            { name: Lang.ShowSingleWord, bclass: 'showsingleword', onpress: doCommand }
                        ],
                    searchitems: null,
                    sortname: "Phrase",
                    sortorder: "asc",
                    usepager: true,
                    useRp: true,
                    rp: gridRp,
                    showTableToggleBtn: _options.gridToggle,
                    width: _options.gridWidth,

                    height: _options.gridHeight,
                    resizable: _options.gridResizable,
                    singleSelect: true,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        restoreSelectedRows('#flexi');
                    }
                }
            );
    }
    function showcallback(v, m, f) {
        var form = '#detailForm';
            var op = "UpdateLang";
            var _url = "set.aspx?op=" + op  + "&lang=" + mLang + appendTime();
            dataString = $(form).serialize();
            $.ajax({
                type: "POST",
                url: _url,
                data: dataString,
                async: false,
                success: function (html) {
                    if (html.indexOf('Error:') != 0 && html.indexOf('خطا:') != 0) {
                        message(html);
                        $("#flexi").flexReload();
                    }
                    else {
                        displayError(html);
                    }
                },
                error: function () {
                }
            });
        return newShowcallback(v, m, f, 'languagemanagementupdate', 'languagemanagementinsert', 'LanguageManagement', '#detailForm', show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=LanguageManagement&qd=languagemanagement&view=lang&id=' + id + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    $(function () {
        checkAccess(['sys,langs']);
        checkLevel(3);
        setClassSys();
        $("#bar").prepend(breadcrumb({
            title: Lang.LangEdit,
            parent: {
                title: Lang.MManagement,
                url: 'menu/sys.aspx'
            }
        }));
    });
    run();
}