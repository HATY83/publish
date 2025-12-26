function view_content() {
    makeChosen();
    setChecked("#Enabled");
    setValue('#Type');
    dateSelect('.dateSelect');
    tinyMCE.remove();
    tinyMCE.init({
        plugins: 'print preview paste importcss searchreplace autolink autosave save directionality code visualblocks visualchars fullscreen image link media template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists wordcount imagetools textpattern noneditable help charmap quickbars emoticons',
        menubar: 'file edit view insert format tools table help',
        toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media template link anchor codesample | ltr rtl',
        toolbar_sticky: true,
        selector: 'textarea',
        directionality: 'rtl',
        setup: function (editor) {
            editor.on('change', function () {
                tinyMCE.triggerSave(true, true);
            });
        }
    });
    //upload Picture
    var vendorId = _Context.userID;
    setFile("#Picture",false,true);
    var path = "content/" + vendorId;
    var imageUpload = $('#ImageUpload');
    FileUploadEvents(imageUpload,path,true,true);
}