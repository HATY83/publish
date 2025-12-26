function view_assetreform() {
    autoCompleteTreePath('#ReformDueTreePathName', '#ReformDueTreePath', '#ReformDueTreeSel');
    dateSelect('.dateSelect');
    commaInputs('#subDetailForm');
    insertValidation('#subDetailForm');
}