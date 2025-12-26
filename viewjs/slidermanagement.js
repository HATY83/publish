function view_slidermanagement() {
    setChecked("#Enabled");
    //upload Picture
    var vendorId = _Context.userID;
    setFile("#Picture",false,true);
    var path = "slider/" + vendorId;
    var imageUpload = $('#ImageUpload');
    FileUploadEvents(imageUpload, path,true,true);
}