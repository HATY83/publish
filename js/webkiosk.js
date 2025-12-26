function numberWithCommas(x) {
    var parts = x.toString().replace(/,/g, "").split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (parts.length > 1 && parseInt(parts[1], 10) == 0)
        return parts[0];
    if (parts[1]) {
        parts[1] = parts[1].replace(/0*$/, '');
        if (parts[1] == '')
            return parts[0];
    }
    return parts.join(".");
}
function getServerValues_WebKiosk(_url) {
    var returnValue = null;
    $.ajax({
        // try to leverage ajaxQueue plugin to abort previous requests
        mode: "abort",
        url: _url,
        async: false,
        success: function (data) {
            var rows = data.split("\n");
            for (var i = 0; i < rows.length; i++) {
                var row = $.trim(rows[i]);
                if (row) {
                    returnValue = row.split("|");
                    break;
                }
            }
        }
    });
    return returnValue;
}
function getSettings_WebKiosk(title) {
    return getServerValue_WebKiosk('getsetting', 'Config', 'Name=' + title);
}

function getServerValue_WebKiosk(qry, table, more) {
    table = table;
    if (more && (more.indexOf('&') != 0))
        more = '&' + more;
    var _url ="get.aspx?op=GetValue&qd=" + qry + "&table=" + table + more + appendTime();
    // alert("_url-->" + _url);
    var returnValue = null;
    $.ajax({
        type: "POST",
        url: _url,
        async: false,
        success: function (html) {
            //  alert("html-->" + html);
            if (html.indexOf('Error:') != 0 && html.indexOf('خطا:') != 0) {
                //    alert("returnValue" + returnValue);
                returnValue = html;
            }
            else {
                //    alert("returnValue-->" + returnValue);
                //displayError(html);
            }
        },
        error: function () {
            //postSuccess = false;
        }
    });
    return returnValue;
}


function appendTime() {
    return "&time=" + (new Date().valueOf());
}

function toInt(val, defaultVal) {
    defaultVal = defaultVal | 0;
    if (!val || val.length == 0)
        return defaultVal;
    try {
        var res = parseInt(val.replace(/,/g, ""), 10);
        if (isNaN(res))
            return defaultVal;
        return res;
    }
    catch (e) {
        //alert(val);
        return val;
    }
}
function toFloat(val, defaultVal) {
    if (!val)
        return defaultVal;
    val = '' + val;
    if (val.length == 0)
        return defaultVal;
    var res = parseFloat(val.replace(/,/g, ""));
    if (isNaN(res))
        return defaultVal;
    return res;
}
function toBool(val, defaultVal) {
    defaultVal = defaultVal | 0;
    if (!val || val.length == 0)
        return defaultVal;
    if (val == '0' || val.toLowerCase() == 'false')
        return false;
    return true;
}

function runQuery(qry, table, more, scalar) {
    table = table;
    if (more && (more.indexOf('&') != 0))
        more = '&' + more;
    var _url = "set.aspx?op=RunQuery&qd=" + qry + "&table=" + table + more + appendTime();
    if (scalar)
        _url = "set.aspx?op=RunScalar&qd=" + qry + "&table=" + table + more + appendTime();
    var postSuccess = false;
    $.ajax({
        type: "POST",
        url: _url,
        async: false,
        success: function (html) {
            if (html.indexOf('Error:') != 0 && html.indexOf('خطا:') != 0) {
                //message(html);
                postSuccess = true;
            }
            else {
                postSuccess = false;
            }
        },
        error: function () {
            postSuccess = false;
        }
    });
    return postSuccess;
}
function getCookie(c_name) {
    if (document.cookie.length > 0) {
        c_start = document.cookie.indexOf(c_name + "=");
        if (c_start != -1) {
            c_start = c_start + c_name.length + 1;
            c_end = document.cookie.indexOf(";", c_start);
            if (c_end == -1) {
                c_end = document.cookie.length;
            }
            return unescape(document.cookie.substring(c_start, c_end));
        }
    }
    return "";
}