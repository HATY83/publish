function view_copyorder() {
    autoComplete('Personnel', 'staffauto', '#PersonnelName', '#PersonnelID');
    autoComplete('Personnel', 'staffauto', '#ToPersonnelName', '#ToPersonnelID');
    insertValidation();
}