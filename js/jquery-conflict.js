        var $jQuery1_8 = jQuery.noConflict(true);

        key.unbind('ctrl+space');
        key('ctrl+space', function () {
            $jQuery1_8("#myModal").modal();

            $jQuery1_8("#myModal").on("shown.bs.modal", function () {
                $jQuery1_8("#quickLaunch").val("");
                $jQuery1_8(this).find("[autofocus]:first").focus();
            });
        });