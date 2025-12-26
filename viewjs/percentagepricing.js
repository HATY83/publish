
function view_percentagepricing() {
    // ------------------------------
    // startup code
    // ------------------------------
    autoComplete('ServiceType', 'servicetypeautobycode', "#ServiceTypeName", "#ServiceTypeCode",
        function (event, data, formatted) {
            $("#ServiceTypeName").val($("#ServiceTypeName").val());
            $("#ServiceTypeCode").val($("#ServiceTypeCode").val());
        },
        function (data, i, n, value) {
            return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Code + ': ' + data[0] + '</div>';
        }
    );
    autoComplete('Grouping', 'servicegroupingauto', "#GroupingMemberName", "#GroupingMemberCode",
        function (event, data, formatted) {
            $("#GroupingMemberName").val($("#GroupingMemberName").val());
            $("#GroupingMemberCode").val($("#GroupingMemberCode").val());
        },
        function (data, i, n, value) {
            return '<div dir=rtl><b>' + data[1] + '</b><br />' + Lang.Code + ': ' + data[0] + '</div>';
        }
    );
    //insertValidation();
}