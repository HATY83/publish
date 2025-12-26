function view_benefit() {
    // ------------------------------
    // startup code
    // ------------------------------
    $('.popupTitle').html(_Context.title);
    setValue("#MaritalStatus");
    autoComplete('Marital', 'enumauto','#MaritalStatusName', '#MaritalStatus');
    insertValidation();
}