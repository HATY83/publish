/// <reference path="~/js/jquery-1.4.1-vsdoc.js" />
/// <reference path="~/js/plugins.js" />
/// <reference path="~/js/site.js" />
/// <reference path="~/js/lang/fa.js" />

/*
    92-11-23: file created
*/
function view_drugstoreconfig() {
    var TypeEnum =
    {
        Text: 0,
        storedraftWorkflowTask: 15,
        purcasetWorkflowTask: 16
    }
    var mType = TypeEnum.Text;
    // ------------------------------
    // startup code
    // ------------------------------

    if (toInt($('#NotRemovable').val(), 0) == 1) {
        $('#Name').attr('readonly', 'readonly');
    }
    $('#DisplayValue').hide();
    $('#Value').show();
    mType = toInt($('#Type').val(), 0);
    if (mType == TypeEnum.storedraftWorkflowTask) {
        $('#DisplayValue').show();
        $('#Value').hide();
        autoCompleteFree('Task', 'starttaskauto', "#DisplayValue", "#Value"
            , null
            , function (data, i, n, value) {
                return data[1];
            }, null, null, null, null, 'Type=6');

    } else if (mType == TypeEnum.purcasetWorkflowTask) {
        $('#DisplayValue').show();
        $('#Value').hide();
        autoCompleteFree('Task', 'starttaskauto', "#DisplayValue", "#Value"
            , null
            , function (data, i, n, value) {
                return data[1];
            }, null, null, null, null, 'Type=2');
    }



    autoCompleteFree('Task', 'starttaskauto', "#PurchaseWorkflowTaskName", "#PurchaseWorkflowTaskID"
        , null
        , function (data, i, n, value) {
            return data[1];
        }, null, null, null, null, 'Type=2');
    insertValidation();
}