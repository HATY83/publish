<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="deviation, accounting" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
    <script src="js/jquery-1.4.1-vsdoc.js" language="javascript" type="text/javascript"></script>
    <script src="js/plugins.js" language="javascript" type="text/javascript"></script>

    <script src="js/site.js" language="javascript" type="text/javascript"></script>


</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <input type="hidden" runat="server" id="mMsg" class="mMsg" />
    <div>
        <div id='tabPrice' class='tab_content'>
            <div class="row  align-center">
                <p class="productinfo"></p>
            </div>
            <br />
            <br />
            <div id="HiddenInputs" class="display-none">
            </div>
            <table id="tablePrice" class="table-with-border awesome-table">
            </table>
            <br />
            <br />
            <div class="row align-center">
                <div class="col-xs-12 col-sm-12 col-md-12 col-lg-12 form-group-container">
                    <div class="form-group">
                        <div class="col-xs-12 col-sm-12 form-col-without-padding">
                            <input type="Button" id="Print" class="btn btn-primary print" style="height: 35px" />
                            <a href="#" onclick="$('#tablePrice').tableExport({type:'excel',escape:'false'});" class="btn btn-primary" style="height: 35px">XLS</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <script type="text/javascript" src="js/jsexport/tableExport.js"></script>
    <script type="text/javascript" src="js/jsexport/jquery.base64.js"></script>
    <script type="text/javascript" src="js/jsexport/html2canvas.js"></script>
    <script type="text/javascript" src="js/jsexport/sprintf.js"></script>
    <script type="text/javascript" src="js/jsexport/jspdf.js"></script>
    <script type="text/javascript" src="js/jsexport/base64.js"></script>
        <script>
            var buildOrderItemId = -1, buildOrderId = -1, storeServiceId = -1;
            function handlePrice() {
                var head = "<thead><tr class='th'>";
                head += "<th class='width-150  align-center'><Label>" + Lang.Service + "</Label><input  type='text' id='sfilter' placeholder='filter' /></th>";
                head += "<th class='width-90  align-center buyprice'><Label>" + Lang.BOMAmount + "</Label></th>";
                head += "<th class='width-90  align-center'><Label>" + Lang.MainAmount + "</Label></th>";
                head += "<th class='width-90  align-center'><Label>" + Lang.DeviationPercent + "</Label></th>";
                head += '</tr></thead><tbody">';
                $('#tablePrice').append(head);

                var cnt = 1;
                function addDeviation(node) {

                    deviationPercent = ((getNodeVal(node, "MainAmount") / (getNodeVal(node, "BOMAmount")) * 100) - 100).toFixed(2).replace('.00', '');

                    var serviceName = getNodeVal(node, "ServiceName");
                    var row = '<tr>';

                    if (getNodeVal(node, "BOMAmount") != getNodeVal(node, "MainAmount")) {
                        row = '<tr  class="lightcoral">';
                    }

                    row += '<td class="align-center">' + serviceName + '</td>';
                    row += '<td class="align-center"><input type="text" name="BOMAmount" readonly="readonly" value="' + getNodeVal(node, "BOMAmount") + '" class="bomamount monetary form-control align-center input-sm" /></td>';
                    row += '<td class="align-center"><input type="text" name="MainAmount" readonly="readonly" value="' + getNodeVal(node, "MainAmount") + '" class="mainamount monetary form-control align-center input-sm" /></td>';
                    row += '<td class="align-center"><input type="text" name="DeviationPercent" readonly="readonly" value="' + deviationPercent + ' %" class="deviationpercent monetary form-control align-center input-sm" /></td>';
                    row += '</tr>';
                    return row; //.replace(/\.0000/g, '');
                }
                fillTable("get.aspx?op=GetXml&qd=getdeviation&BuildOrderItemID=" + buildOrderItemId, '#tablePrice', addDeviation);
                $('#tablePrice').append('</tbody>');
                cnt = 1;
            }
            $(function () {
                buildOrderItemId = $.urlParam('BIId');
                buildOrderId = $.urlParam('Id');
                storeServiceId = $.urlParam('SSId');
                buildOrderNo = $.urlParam('No');
                var serviceName = getServerValues('get.aspx?op=Auto&qd=getbuildorderinfo&table=StoreServices&ID=' + storeServiceId + '&BuildOrderItemID=' + buildOrderItemId + '&time=' + appendTime);
                $(".productinfo").html(Lang.ProductInfo1 + ' ' + serviceName[1] + ' ' + Lang.Units + ' "' + serviceName[0] + '" ' + Lang.ProductInfo2
                    + '  ' + "<a target='blank' href='list.aspx?table=BuildOrder&id=" + buildOrderId + "'>" + buildOrderNo + "</a>" + ' ' + Lang.StoreDraft
                    + '  ' + "<a target='blank' href='list.aspx?table=StoreDraft&id=" + serviceName[3] + "'>" + serviceName[2] + "</a>" + ' ' + Lang.BOM
                    + '  ' + "<a target='blank' href='list.aspx?table=BOM&id=" + serviceName[4] + "'>" + serviceName[5] + "</a>");

                var head = Lang.ProductInfo1 + ' ' + serviceName[1] + ' ' + Lang.Units + ' "' + serviceName[0] + '" ' + Lang.ProductInfo2
                    + '  ' + buildOrderNo + ' ' + Lang.StoreDraft
                    + '  ' + serviceName[2] + ' ' + Lang.BOM
                    + '  ' + serviceName[5];

                // $('#filter').attr('class', 'display-none');            
                $('#Print').attr('value', Lang.Print);
                $('#Print').click(function () {
                    $('#sfilter').hide();
                    printTable('#tablePrice', '', head);
                    $('#sfilter').show();
                });

                $('.sidebar').addClass('collapsed');
                tabify();
                dateSelect('.dateSelect');
                $('#Show').val(Lang.Display);
                $('.datelable').text(Lang.Date);

                handlePrice();
            });
    </script>
</asp:Content>
