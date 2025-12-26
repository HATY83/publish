
function view_fixedpricecorrection() {
    checkAccess(['production,fixedpricecorrection', 'stores,fixedpricecorrection']);
    document.title = Lang.FixedPriceCorrection;
    $("#bar").prepend(breadcrumb({
        title: Lang.FixedPriceCorrection,
        parent: {
            title: Lang.MProduction,
            url: 'menu/production.aspx'
        }
    }));
    documentHeight = $(document).height() - 450;
  //  setClassProduction()

    //$("#ServersStatus").text(Lang.MultiChecksShopWating);
    //$(".loader-gif").show();
    $("#ServersStatus").hide();

    $('#FixedPriceCorrection').click(function () {
        doConfirm(function () {
            // hide message popup
            $('.jqi').hide();
            $("#ServersStatus").show();
            $("#ServersStatus").text(Lang.MultiChecksShopWating);
            $(".loader-gif").show();
            //var ok = getServerValue('fixedpricecorrection', 'StoreDraft');
            //if (toInt(ok, 0) > 0) {
            //    $("#ServersStatus").attr('class', 'alert alertsuccess alert-dismissible');
            //    $("#ServersStatus").text(Lang.Success);
            //} else {
            //    $("#ServersStatus").attr('class', 'alert alertdanger alert-dismissible');
            //    $("#ServersStatus").text(Lang.Error);
            //}

            var _url = "get.aspx?op=GetValue&qd=fixedpricecorrection&table=StoreDraft" + appendTime();
            $.ajax({
                type: "POST",
                url: _url,
                async: true,
                success: function (html) {
                    $(".loader-gif").hide();
                    //  alert("html-->" + html);
                    if (html.indexOf('Error:') != 0 && html.indexOf('خطا:') != 0) {
                        $("#ServersStatus").attr('class', 'alert alertsuccess alert-dismissible');
                        $("#ServersStatus").text(Lang.Success);
                    }
                    else {
                        $("#ServersStatus").attr('class', 'alert alertdanger alert-dismissible');
                        $("#ServersStatus").text(Lang.Error);
                    }
                },
                error: function () {
                    $(".loader-gif").hide();
                    $("#ServersStatus").attr('class', 'alert alertdanger alert-dismissible');
                    $("#ServersStatus").text(Lang.Error);
                }
            });
           
        }, Lang.FixedPriceCorrectionConfirmation);
    });
   // Growl.Notice(Lang.MultiChecksShopWating, 3000);
    //setTimeout(function () {
    //    //var ok = getServerValue('fixedpricecorrection', 'StoreDraft');
    //    var ok = 1;
    //    if (toInt(ok, 0) > 0) {
    //        $("#ServersStatus").attr('class', 'alert alertsuccess alert-dismissible');
    //        $("#ServersStatus").text(Lang.Success);
    //        $(".loader-gif").hide();
    //    } else {
    //        $("#ServersStatus").text(Lang.Error);
    //        $("#ServersStatus").attr('class', 'alert alertdanger alert-dismissible');
    //        $(".loader-gif").hide();
    //    }
    //}, 20);

}