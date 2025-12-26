function view_smscollection() {
    autoComplete('Grouping', 'grouppersonauto', "#GroupingName", "#GroupingID"
           , autoPostPack
           , function (data, i, n, value) {
               return data[1];
           });
    function autoPostPack(event, data, formatted) {
        $(event.target).next().val(data[0]); // ID
    }
}