/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
92-10-28: file created
*/
function view_servicecommissiontargetings() {
    document.title = Lang.ServiceCommissionTargeting;
    var targetingId = 0;
    function doCommand(com, grid) {
        generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&TargetingID=' + targetingId + appendTime();
        //alert(_url);
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell'},
                        { display: Lang.Name, name: 'ServiceName', sortable: false, css_class: 'align-center' },
                        { display: Lang.CurrencyTargetAmount, name: 'TargetAmount', sortable: true, process: displayNum, css_class: 'width-300 align-center' },
                        { display: Lang.VolumetricTargetAmount, name: 'VolumetricTargetAmount', sortable: true, process: displayNum, css_class: 'width-300 align-center' }
                    
                ],
                buttons:
                [
                    { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                    { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                    { separator: true },
                    { name: Lang.Print, bclass: 'print', onpress: doCommand },
                    { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "ServiceName",
                sortorder: "asc",
                usepager: true,
                //title: _Context.title,
                useRp: true,
                rp: gridRp,
                showTableToggleBtn: _options.gridToggle,
                width: _options.gridWidth,

                height: _options.gridHeight, resizable: _options.gridResizable,
                    singleSelect: false,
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

    function displayNum(celDiv, id) {
        $(celDiv).html(numberWithCommas($(celDiv).html()));
    }

    function showFinanceYearStatus(celDiv, id) {
        //0:New,1:Paid
        var status = toInt($(celDiv).html(), 0);
        displayFinanceYearStatus(celDiv, status);
    }
   
    function showcallback(v, m, f) {
        return newShowcallback(v, m, f, 'servicecommissiontargetinginsert', 'servicecommissiontargetinginsert', _Context.table, null, show, null, '', null);
    }
    function show(id, celDiv, successCallback) {
        _Context.id = id;
        saveSelectedRows('#flexi');
        var _url = 'get.aspx?op=GetHtml&table=' + _Context.table + '&qd=servicecommissiontargeting&id=' + id + '&TargetingID=' + targetingId + appendTime();
        showPopup(_url, showcallback, null, null, successCallback);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    $("#bar").prepend(breadcrumb({
        title: Lang.ServiceCommissionTargeting,
        grandParent: {
            title: Lang.MDistribution,
            url: 'menu/distribution.aspx'
        },
        parent: {
            title: Lang.CalculatePursant,
            url: 'CalculatePursant.aspx'
        },
        parent: {
            title: Lang.Targeting,
            url: 'list.aspx?table=targeting&view=targetings'
        }
    }));
    targetingId = toInt($.urlParam('TargetingID'), -1);
    setClassDistribution();
    run();
}