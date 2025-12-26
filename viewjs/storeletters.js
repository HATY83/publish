/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    1400-02-18: file created
*/
function view_storeletters() {
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    var firstTime = true;
    function run() {
        var _url = 'service.asmx/GetList?table=Letter&qd=storeletter' + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.SenderID, name: 'SenderID', hide: true },
                    { display: Lang.User, name: 'SenderName', sortable: true, css_class: 'width-100 align-center' },
                    { display: Lang.Date, name: 'Date', sortable: true, css_class: 'width-80 align-center', process: showDate },
                    { display: Lang.ReplyTo, name: 'ReplyToName', sortable: true, css_class: 'width-90' },
                    { display: Lang.Status, name: 'Deleted', sortable: true, css_class: 'width-90', process: showDeletedStatus },
                    { display: Lang.Text, name: 'Message', sortable: true, css_class: 'width-200' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }
                ],
                buttons:
                [
                   { name: Lang.ColDel, bclass: 'delete', onpress: doCommand, onaccess: true },
                   { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand, onaccess: true }
                ],
                searchitems: null,
                sortname: "Date",
                sortorder: "desc",
                usepager: true,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: gridToggle,
                width: gridWidth,
                height: gridHeight, resizable: gridResizable,
                singleSelect: true,
                onDoubleClick: function (row, grid, options) {
                    var id = row.id.substring(3);
                    show(id);
                },
                onSuccess: function () {
                    if (firstTime) {
                        firstTime = false;
                        $('#fRefresh').click();
                    }
                    else
                        postProcessGrid();
                }
            });
    }
    function postProcessGrid() {
        setTimeout(function () {
            colorNotRead();
        }, 500);
    }
    function colorNotRead() {
        $('#flexi tr').each(function () {
            var read = $('.read div', this).html();
            if (read == 0) {
                $('.lettertype', this).addClass('neg');
            }
        });
    }
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'letterupdate', 'letterinsert', _Context.table, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=Letter&qd=' + _Context.query + '&view=storeletter&id=' + id + appendTime();
        var btns = {};
        btns[Lang.OK] = 'OK';
        btns[Lang.Close] = 'Cancel';
        showPopup(_url, showcallback, btns, null, successCallback);
    }
    $(function () {
        //checkAccess(['bank,bankaccount']);
        setClassBank();
        $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.QuestionAndAnswer } }));
    });
    function showDeletedStatus(celDiv, id) {
        var _mode = parseInt($(celDiv).html(), 1);
        if (_mode == 0)
            $(celDiv).html(Lang.MSWaiting);
        else if (_mode == 1)
            $(celDiv).html(Lang.Confirmed);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    dateSelect('.dateSelect');
    run();
}