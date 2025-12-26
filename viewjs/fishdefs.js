/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-11-12: 
    - file created
*/
function view_fishdefs() {
    document.title = Lang.FishDefs;
    var startupID = -1;
    function doCommand(com, grid) {
        var isNew = com == Lang.GBNew;
        if (!isNew) {
            var btn = $(".fbutton span:contains(" + com + ")");
            if (btn.hasClass('new'))
                isNew = true;
        }
        if (isNew && com != Lang.GBNew) {
            var desiredEntryTaskID = $(".fbutton span:contains(" + com + ")").attr('class').substring('new '.length);
            //alert(desiredEntryTaskID);
            show(-1, null, null, desiredEntryTaskID);
        }
        else
            generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=fishdef'  + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                    { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-100 align-center' },
                    //{ display: Lang.FormName, name: 'FormName', sortable: false, css_class: 'width-100 align-center' },
                    //{ display: Lang.ReportName, name: 'ReportName', sortable: true, css_class: 'width-200 align-center' },
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, hide: hideColumn("sales", "return", "edit"), css_class: 'action-cell' }
                ],
                buttons:
                   [
                       { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                       { name: Lang.Edit, bclass: 'edit', onpress: doCommand },
                       { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                       { separator: true },
                      // { name: Lang.Print, bclass: 'print', onpress: doCommand },
                       { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                   ],
                searchitems: null,
                sortname: "Title",
                sortorder: "asc",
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
                    if (startupID != -1) {
                        show(startupID);
                        startupID = -1;
                    }
                }
            }
            );
    }

    function showcallback(v, m, f) {
        if (v == 'Copy') {
            if (_Context.id > 0) {
                var msg = '<div class="container"><div class="row margin-20-top"><div class="col-xs-12 col-sm-10 col-md-6 col-md-offset-2 form-group-container"><div class="form-group"><label for="FishTitle" class="left-aligned-label control-label col-xs-12 col-sm-4">' + Lang.Name + '</label><div class="col-xs-12 col-sm-8"><input type="text" id="FishTitle" name="FishTitle" class="form-control input-sm" /></div></div></div></div></div>';
                var btns = { کپی: 'ok' };
                btns[Lang.Cancel] = 'Cancel';
                $.prompt(msg, {
                    submit: function (v, m, f) {
                        if (v == 'ok') {
                            var fTitle;
                            if ($('#FishTitle').val() == '') {
                                return;
                            } else {
                                fTitle = $('#FishTitle').val();
                            }
                            var copyID = getServerValue("copyfishdef", "FishDefs", "&ID=" + _Context.id + "&Title=" + fTitle );
                            if (toInt(copyID, 0) > 0) {
                                show(copyID);
                                $("#flexi").flexReload();
                            }
                        }
                        else
                            show(_Context.id);
                    },
                    buttons: btns,
                    focus: 0
                });
            }
            return true;
        }
        var qry = (_Context.id == -1) ? 'fishdefinsert' : 'fishdefupdate';
        return newMastercallback(v, m, f, 'FishDefs', qry, 'FishDefFields'
                , 'fishdeffieldupdate', 'fishdeffieldinsert', 'fishdeffielddelete', 'FieldID', null, show);
    }
    function show(id, celDiv, successCallback, desiredEntryTaskID) {
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=' + _Context.query + '&id=' + id + appendTime();
        var btns = getDefaultButtons(false);
        btns[Lang.Copy] = 'Copy';
        showPopup(_url, showcallback, btns, null, successCallback, true);
    }

    // ------------------------------
    // startup code
    // ------------------------------

    $("#bar").prepend(breadcrumb({ title: _Context.title, grandParent: { title: Lang.MSalary, url: 'menu/salary.aspx' }, parent: { title: Lang.SalaryDefinition, url: 'menu/salarydefinition.aspx' } }));
    run();
}