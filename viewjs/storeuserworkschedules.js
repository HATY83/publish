/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />
function view_storeuserworkschedules() {

    function run(parameters) {
        //var _url = 'service.asmx/GetList?table=VisitorPlan&qd=visitorplan' + appendTime();
        //$("#flexi").flexigrid
        //    (
        //    {
        //        url: _url,
        //        dataType: 'xml',
        //        colModel:
        //        [
        //            { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
        //            { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
        //            { display: Lang.Visitor, name: 'VisitorName', sortable: true, css_class: 'width-200 align-center' },
        //            { display: Lang.StartDate, name: 'StartDate', sortable: true, css_class: 'date-cell' },
        //            { display: Lang.EndDate, name: 'EndDate', sortable: true, css_class: 'date-cell' },
        //            { display: Lang.Comments, name: 'Description', sortable: true },
        //            { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' },
        //            { display: Lang.Days, name: 'VisitorPlanDays', sortable: false, process: visitorPlanDaysDefination, css_class: 'width-50 align-center' }
        //        ],
        //        buttons:
        //        [
        //           { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
        //           { name: Lang.RepeatPlan, bclass: 'RepeatPlan', onpress: doCommand },
        //           { name: Lang.ColDel, bclass: 'delete', onpress: doCommand},
        //           { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand}
        //        ],
        //        sortname: "VisitorName",
        //        sortorder: "asc",
        //        usepager: true,
        //        useRp: true,
        //        rp: gridRp,
        //        showTableToggleBtn: gridToggle,
        //        width: gridWidth,
        //        height: gridHeight, resizable: gridResizable,
        //        singleSelect: false
        //    });
    }

// ------------------------------
    // startup code
    // ------------------------------
    
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.SetupWorkSchedule } }));
    
    run();
}