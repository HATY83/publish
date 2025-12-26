/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-12-04: file created
*/
function view_unittaxpayers() {
    document.title = Lang.MeasurementValue;
    var SID = -1;
    dateSelect('.dateSelect');
    var parentRelatedId = -1;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=UnitTaxpayer&qd=unittaxpayer' + appendTime();
        var btns =
            [
                { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                { name: Lang.Print, bclass: 'print', onpress: doCommand },
                { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
            ];

        $("#flexi").flexigrid
            (
                {
                    url: _url,
                    dataType: 'xml',
                    colModel:
                        [
                            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                            { display: Lang.Code, name: 'Code', hide: false, sortable: true, css_class: 'width-70 align-center' },
                            { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-250' },
                            { display: Lang.Enabled, name: 'Enabled', sortable: true, process: function (celDiv, id) { checkMark(celDiv, id); }, css_class: 'action-cell' }

                        ],
                    buttons: btns,
                    sortname: "ID",
                    sortorder: "DESC",
                    usepager: true,
                    useRp: true,
                    rpOptions: [30, 50, 100, 500, 1000],
                    rp: 100,
                    showTableToggleBtn: gridToggle,
                    width: gridWidth,
                    height: gridHeight, resizable: gridResizable,
                    singleSelect: false,
                    onSuccess: function (grid) {
                        bindCheckBoxClick();
                    }
                }
            );
    }

    function checkMark(celDiv, id) {
        var enabled = toBool($(celDiv).html(), false);
        if (enabled)
            $(celDiv).html('<input type="checkbox" checked="checked" title="' + Lang.Enabled + '" class="enabled" />');
        else
            $(celDiv).html('<input type="checkbox" title="' + Lang.Enabled + '" class="enabled" />');
    }
    function bindCheckBoxClick() {
        $('.enabled').click(function () {
            var elem = $(this);
            var id = elem.parent().parent().parent().attr('id');
            id = id.substring(id.lastIndexOf('row') + 3);
            if (elem.is(":checked")) {
                if (runQuery('unittaxpayerupdate', 'UnitTaxpayer', 'ID=' + id + '&Enabled=1'))
                    Growl.Notice(Lang.Success);
                else
                    Growl.Error(Lang.Error);
            } else {
                if (runQuery('unittaxpayerupdate', 'UnitTaxpayer', 'ID=' + id + '&Enabled=0'))
                    Growl.Notice(Lang.Success);
                else
                    Growl.Error(Lang.Error);
            }
        });
    }

    // ------------------------------
    // startup code
    // ------------------------------
    autoComplete('Units', 'unittaxpayerauto', "#UnitTitle", "#Justforfun"
        , function (e, data) {
            $('#UnitID').val(data[0]);
            $('#UnitCode').val(data[2]);
        }, function (data, i, n, value) {
            return '<div dir=rtl><b>' + data[1] + '</b></div>';
        });
    $('#addUnit').click(function () {
        if (toInt($('#ServiceID').val()) > 0) {
            var res = toInt(getServerValue('unittaxpayerinsert', 'UnitTaxpayer', 'UnitID=' + $('#UnitID').val()), 0);
            if (res > 0) {
                Growl.Notice($('#UnitTitle').val() + ' ' + Lang.Success, 4000);
                $('#UnitTitle').val('');
                $('#UnitID').val('');
                $("#UnitTitle").focus();
                $("#flexi").flexReload();
            }
            else if (res == -1)
                Growl.Error(Lang.Units + ' ' + Lang.Repetitive, 4000);
            else
                Growl.Error(Lang.Error);
        } else {
            Growl.Error(Lang.PleaseChooseAnItem, 4000);
            $("#UnitTitle").focus();
        }

    });
    run();
    setClassBasic();
    checkAccess(['basicdefinitions,units']);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: _Context.title, parentTitle: Lang.Store, parentUrl: 'menu/basicdefinitions.aspx' } }));

}