function view_doctor() {
    setValue('#SpecialityType')

    var autourl = 'get.aspx?op=Auto&table=Specialty&qd=specialtyauto' + appendTime();
    autoComplete('Specialty', 'specialtyauto', '#SpecialtyName', '#SpecialtyID', null, null, null, null, autourl);

    insertValidation();
}