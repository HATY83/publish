/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />

/*
    95-12-27: file created
*/
function view_rootstoredrafts() {
    document.title = Lang.RootStoreDraftTitle;
    var more = ' ISNULL(ConfirmCheck, 0) = 0';
    function doCommand(com, grid) {
        if (com == Lang.Display + ' ' + Lang.All) //
        {
            if ($('.showAll').hasClass('glyphicon-ok')) {
                $('.showAll').removeClass('glyphicon glyphicon-ok');
            } else {
                $('.showAll').toggleClass('glyphicon glyphicon-ok');
            }
            more = ' ISNULL(ConfirmCheck, 0) = 0';
            if ($('.showAll').hasClass('glyphicon-ok')) {
                more = '';
            }
            var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&more=' + more + appendTime();
            $("#flexi").flexOptions({ url: _url });
            $('#fRefresh').click();
            return;
        }
        generalCommand(com, grid, show);
    };
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&more=' + more + appendTime();
        $("#flexi").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'center', hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.Code, name: 'NoSerial', sortable: true, css_class: 'width-90 align-center' },
                            { display: Lang.Title, name: 'Title', sortable: true },
                            { display: Lang.CreationDate, name: 'CreateDate', sortable: true, css_class: 'date-cell' },
                            { display: Lang.DistAgent, name: 'DistAgentName', sortable: true, css_class: 'width-200 align-center' },
                            { display: Lang.Driver, name: 'DriverName', sortable: true, css_class: 'width-200 align-center' },
                            { display: Lang.FromDate, name: 'StartDate', sortable: true, css_class: 'date-cell' },
                            { display: Lang.ToDate, name: 'EndDate', sortable: true, css_class: 'date-cell' },
                            { display: Lang.Confirm + ' ' + Lang.Exit, name: 'ConfirmCheck', sortable: true, process: function (celDiv, id) { checkMark(celDiv, id); }, css_class: 'width-90 align-center' },
                            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
                            { display: Lang.Print, name: 'Print', sortable: false, process: print, css_class: 'action-cell' }
                        ],
                    buttons:
                        [
                            { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                            { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                            { separator: true },
                            { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand },
                            { name: Lang.Display + ' ' + Lang.All, bclass: 'showAll', onpress: doCommand }
                        ],
                    searchitems: null,
                    sortname: "CreateDate",
                    sortorder: "desc",
                    usepager: true,
                    useRp: true,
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
                        $('.confirmcheckbox').each(function () {
                            if ($(this).attr('checked') == 'checked') {
                                $(this).parent().parent().parent().find('td').addClass('trconfirmed');
                            }
                        });
                        $('.confirmcheckbox').click(function () {
                            var id = $(this).attr('dataid');
                            if ($(this).attr('checked') == 'checked') {
                                $(this).parent().parent().parent().find('td').addClass('trconfirmed');
                                runQuery('rootstoredraftconfirmcheck', 'RootStoreDraft', '&ConfirmCheck=1&ID=' + id);
                            }
                            else {
                                $(this).parent().parent().parent().find('td').removeClass('trconfirmed');
                                runQuery('rootstoredraftconfirmcheck', 'RootStoreDraft', '&ConfirmCheck=0&ID=' + id);
                            }
                            //$('#fRefresh').click();
                        });
                    }
                });
    }


    function checkMark(celDiv, id) {
        var val = toInt($(celDiv).html(), 0);
        if (val == 1)
            $(celDiv).html('<input type="checkbox" id="Checkbox' + id + '" checked="checked" dataid="' + id + '" class="checkmark confirmcheckbox"  />');
        else
            $(celDiv).html('<input type="checkbox" id="Checkbox' + id + '" dataid="' + id + '" class="checkmark confirmcheckbox"  />');
    }

    function print(celDiv, id) {
        $(celDiv).html('<a href="LoadDistribute.aspx?RID=' + id + '"><img src="img/task_icon.jpg" /></a>');
    }

    function showcallback(v, m, f) {

        var qry = 'rootstoredraftupdate';

        return newMasterscallback(v, m, f, 'RootStoreDraft', qry, 'StoreDraft'
            , 'rootstoredraftitemupdate', 'rootstoredraftitemupdate', 'rootstoredraftitemdelete'
            , 'StoreDraftID'
            , null, null, show);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        if (id <= 0) {
            window.location.href = "LoadDistribute.aspx";
            return;
        }
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        showPopup(_url, showcallback, getButtons(), null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    checkAccess(['distribution,rootstoredraft']);
    $("#bar").prepend(breadcrumb({
        title: Lang.RootStoreDraftTitle,
        parent: {
            title: Lang.MDistribution,
            url: 'menu/Distribution.aspx'
        }
    }));
    setClassDistribution();
    run();
}