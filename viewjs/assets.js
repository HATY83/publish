/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    95-12-27: file created
*/
function view_assets() {
    document.title = Lang.Asset;
    function doCommand(com, grid) {
        if (com == Lang.GBDoDepreciationDocument) {
            var ids = '';
            for (var i = 0; i < _checkedRowIDs.length; i++) {
                ids += _checkedRowIDs[i] + '|';
            }
            if (ids.length > 0) {
                _checkedRowIDs = [];
                if ($('.mastercheckmark').attr('checked') === 'checked')
                    $('.mastercheckmark').attr('checked', '');

                $("#flexi").flexReload();
                ids = ids.substring(0, ids.length - 1);

                var ok = getServerValue('dodepreciationdocument',
                    'Asset',
                    '&Ids=' + ids.replace(/\|/g, ','));

                if (toInt(ok, 0) === 1) {
                    alert(Lang.Success);
                } else {
                    Growl.Error(Lang.Error);
                }

                $("#flexi").flexReload();
                return true;
            } else {
                Growl.Error(Lang.PleseSelectAnAsset, 3000);
            }

        } else {
            generalCommand(com, grid, show);
        }
    };
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + appendTime();
        $("#flexi").flexigrid
                (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                    [
                        { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                        { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                        { display: Lang.Code, name: 'Code', sortable: true, css_class: 'width-90 align-center' },
                        { display: Lang.Name, name: 'Title', sortable: true },
                        { display: Lang.UseDate, name: 'UseDate', sortable: true, process: capturePriceDate, css_class: 'date-cell' },
                        { display: Lang.Status, name: 'Status', sortable: true, process: displayStatus, css_class: 'width-90 align-center' },
                        { display: Lang.Reforms, name: 'AssetReforms', sortable: false, process: assetReform, css_class: 'width-50 align-center' },
                        { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                        { display: Lang.CheckMark, name: 'CheckMark', sortable: false, process: function (celDiv, id) { checkMark(celDiv, id, show); }, css_class: 'action-cell' }
                    ],
                    buttons:
                    [
                        { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                        { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                        { separator: true },
                        { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                        { name: Lang.GBDoDepreciationDocument, bclass: 'dodepreciationdocument', onpress: doCommand },
                        { name: '<input type="checkbox" Title="' + Lang.SelectAll + '" class="mastercheckmark" />', bclass: '' }
                    ],
                    searchitems: null,
                    sortname: "UseDate",
                    usepager: true,
                    useRp: true,
                    rpOptions: [200], //allowed per-page values
                    rp: gridRp,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,
                    height: gridHeight, resizable: gridResizable,
                    singleSelect: false,
                    onDoubleClick: function (row, grid, options) {
                        var id = row.id.substring(3);
                        show(id);
                    },
                    onSuccess: function (grid) {
                        bindCheckBoxClick();
                        restoreCheckedRows(grid);
                        bindMasterCheckBox();
                    }
                });
    }

    function assetReform(celDiv, id) {
        $(celDiv).html('<a href="list.aspx?table=AssetReform&id=' + id + '"><img src="img/task_icon.jpg" /></a>');
    }
    function checkMark(celDiv, id, funcShow) {
        funcShow = funcShow || show;
        $(celDiv).html('<input type="checkbox" class="checkmark" />');
    }
    function bindCheckBoxClick() {
        $('.checkmark').click(function () {
            var elem = $(this);
            var id = elem.parent().parent().parent().attr('id');
            id = id.substring(id.lastIndexOf('row') + 3);
            if (elem.is(":checked")) {
                saveCheckedRows(id);
            } else {
                saveDisCheckedRows(id);
            }
        });
    }

    function bindMasterCheckBox() {
        $(".mastercheckmark").click(function () {
            var masterElem = $(this);
            if (masterElem.is(":checked")) {
                $('.checkmark').each(function () {
                    var elem = $(this);
                    var id = elem.parent().parent().parent().attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    saveDisCheckedRows(id);
                    saveCheckedRows(id);
                    $("#flexi").flexReload();
                });
            } else {
                $('.checkmark').each(function () {
                    var elem = $(this);
                    var id = elem.parent().parent().parent().attr('id');
                    id = id.substring(id.lastIndexOf('row') + 3);
                    saveDisCheckedRows(id);
                    $("#flexi").flexReload();
                });
            }
        });
    }

    /*   Keep Grid checked checkboxes */
    var _checkedRowIDs = [];
    function saveCheckedRows(curId) {
        if (curId) {
            _checkedRowIDs[_checkedRowIDs.length] = [curId];
        }
    }
    function restoreCheckedRows(grid) {
        if (typeof _checkedRowIDs === 'undefined')
            return;
        if (_checkedRowIDs.length == 0)
            return;
        for (var i = 0; i < _checkedRowIDs.length; i++) {
            var row = $('#row' + _checkedRowIDs[i]);
            row.children().children().children('.checkmark').attr('checked', 'checked');
        }
    }

    function saveDisCheckedRows(curId) {
        _checkedRowIDs = jQuery.grep(_checkedRowIDs,
            function (value) {
                return value != curId;
            });
    }

    function displayStatus(celDiv, id) {
        var _mode = parseInt($(celDiv).html(), 6);
        displayAssetStatus(celDiv, _mode);
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'assetupdate', 'assetinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var btn = getDefaultButtons(false);
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, btn, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['asset,asset']);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.Asset, parentTitle: Lang.Asset, parentUrl: 'menu/asset.aspx' } }));
    setClassAsset();
    run();
}