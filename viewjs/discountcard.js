function view_discountcard() {
    $("#VendorID").val(_Context.userID);
    autoComplete('Users', 'userauto', '#UserName', '#UserID');
    insertValidation();
    commaInputs();
    monetaryKeys();
}