/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-11: file created
*/
function view_boms() {
    var startupID = -1;
    document.title = Lang.BOM;
    var startupID = -1;
    function doCommand(com, grid) {
            generalCommand(com, grid, show);
    }
    function run() {
        var _url = 'service.asmx/GetList?table=' + _Context.table + '&qd=' + _Context.query + '&Type=0' + appendTime();
        $("#flexi").flexigrid
            (
            {
                url: _url,
                dataType: 'xml',
                colModel:
                [
                    { display: 'ID', name: 'ID', width: 10, sortable: false, align: 'left', hide: true },
                    { display: Lang.Row, name: 'ZeilNummer', sortable: false, css_class: 'row-cell' },
                        { display: Lang.Name, name: 'Title', sortable: true, css_class: 'width-200' },
                        { display: Lang.ProductName, name: 'ServiceName', sortable: true, css_class: 'width-200' },
                        { display: Lang.FromDate, name: 'StartDate', sortable: true, css_class: 'date-cell' },
                        { display: Lang.ToDate, name: 'EndDate', sortable: true, css_class: 'date-cell' },
                    { display: Lang.ProductionLine, name: 'ProductionLineName', sortable: true, css_class: 'width-200' },
                    { display: Lang.Store, name: 'StoreName', sortable: true},
                    { display: Lang.Edit, name: 'Edit', sortable: false, process: function (celDiv, id) { editLink(celDiv, id, show); }, css_class: 'action-cell' }

                ],
                buttons: [
                { name: Lang.GBNew, bclass: 'new', onpress: doCommand },
                { name: Lang.ColDel, bclass: 'delete', onpress: doCommand },
                { separator: true },
                { name: Lang.Print, bclass: 'print', onpress: doCommand },
                { name: Lang.GBExcel, bclass: 'excel', onpress: doCommand }
                ],
                searchitems: null,
                sortname: "ServiceName",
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
                onSuccess: function (grid) {    
                        if (startupID != -1) {
                            show(startupID);
                            startupID = -1;
                        }
                    }
            });
    }

    function show(id, celDiv, successCallback) {
        var btns = getDefaultButtons();
        btns[Lang.Copy] = 'Copy';
        btns[Lang.GBExcel] = 'Excel';
        _Context.id = id;
        var _url = 'get.aspx?op=GetHtml&table=BOM&qd=bom&id=' + id;
        showPopup(_url, showcallback, btns, null, successCallback);
    }
    
    function showcallback(v, m, f) {
        if (v == 'Print') {
            printSubform();
            return false;
        }
        if (v == 'Copy') {
            var copyID = getServerValue("duplicatebom", "BOM", "&ID=" + _Context.id);
            if (toInt(copyID, 0) > 0) {
                show(copyID);
                $("#flexi").flexReload();
                Growl.Notice(Lang.CopyFinished);
            }
            return true;
        }
        if (v == 'Excel') {
            debugger;
            exportFormToExcel(f.Title);
            return false;
        }
        if (v == 'Cancel')
            return false;
        var qry = (_Context.id == -1) ? 'bominsert' : 'bomupdate';
        //if (v != 'OK' && v != 'New') {
        //    var taskMsg = f.ConfirmTaskMsg;
        //    //var taskMsg = prompt(Lang.ConfirmTaskMsg, '');
        //    //if (taskMsg == null)
        //    //    return false;
        //    _Context.success = false;
        //    generalMastercallback('OK', m, f, 'PurchaseRequest', qry, 'PurchaseRequestItems'
        //        , 'purchaserequestitemupdate', 'purchaserequestiteminsert', 'purchaserequestitemdelete', 'Amount', null, purchaserequestshow, true, 'purchaserequest2purchase');
        //    if (!_Context.success)
        //        return;

        //    var more = '&RelatedID=' + f.MasterID + '&NextTaskID=' + v + '&UserID=' + _Context.userID + '&Type=' + WorkflowTypeEnum.PurchaseRequest
        //        + '&Msg=' + encodeURIComponent(taskMsg) + '&FileName=' + encodeURIComponent(f.FileName);
        //    if (runQuery('dotransition', 'TaskImpl', more)) {
        //        runQuery('purchaserequest2purchase', 'PurchaseRequest', '&MasterID=' + f.MasterID, true);
        //        $("#flexi").flexReload();
        //        return true;
        //    }
        //    return false;
        //}

        //return newMastercallback(v, m, f, 'BOM', qry, 'BOMItems', 'bomitemsupdate', 'bomitemsinsert', 'bomitemsdelete'
        //    , 'StoreServiceID', null, show, false);

        return newMasterscallback(v, m, f, 'BOM', qry, 'BOMItems,BOMSalaryAndOverhead'
            , 'bomitemsupdate,bomsalaryandoverheadupdate ', 'bomitemsinsert,bomsalaryandoverheadinsert', 'bomitemsdelete,bomsalaryandoverheaddelete', 'StoreServiceID,SalaryAndOverheadID', null, null, show);
    }

    // ------------------------------
    // startup code
    // ------------------------------
    startupID = $.urlParam('id');
    if (!startupID)
        startupID = -1;
    checkAccess(['production,bom']);
    //checkLevel(2);
    $("#bar").prepend(breadcrumb({ pageInfo: { pageTitle: Lang.BOM, parentTitle: Lang.MProduction, parentUrl: 'menu/production.aspx'} }));
    setClassProduction();
    dateSelect('.dateSelect');
    run();
}