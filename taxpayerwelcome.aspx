<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="taxpayerwelcome, accounting" %>


<asp:Content ID="Content2" ContentPlaceHolderID="cnt" Runat="Server">
    
    <h2>📈 داشبورد</h2>
    <hr />
    
    <div class="row">
        <div class="col-lg-2 col-md-4 col-sm-6">
            <div class="panel panel-danger">
                <div class="panel-heading" id="notSentHead"></div>
                <div class="panel-body text-center">
                    <h3 runat="server" style="color:black !important;" id="lblUnsentInvoices">0</h3>
                </div>
            </div>
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6">
            <div class="panel panel-success">
                <div class="panel-heading" id="sentHead"></div>
                <div class="panel-body text-center">
                    <h3 runat="server" style="color:black !important;" id="lblSentInvoices">0</h3>
                </div>
            </div>
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6">
            <div class="panel panel-primary">
                <div class="panel-heading" id="saleHead"></div>
                <div class="panel-body text-center">
                    <h3 runat="server" style="color:black !important;" id="lblTotalSales">0</h3>
                </div>
            </div>
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6">
            <div class="panel panel-info">
                <div class="panel-heading" id="wageHead"></div>
                <div class="panel-body text-center">
                    <h3 runat="server" style="color:black !important;" id="lblTotalWage">0</h3>
                </div>
            </div>
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6">
            <div class="panel panel-warning">
                <div class="panel-heading" id="profitHead"></div>
                <div class="panel-body text-center">
                    <h3 runat="server" style="color:black !important;" id="lblTotalProfit">0</h3>
                </div>
            </div>
        </div>
        <div class="col-lg-2 col-md-4 col-sm-6">
            <div class="panel panel-default">
                <div class="panel-heading" id="vatHead"></div>
                <div class="panel-body text-center">
                    <h3 runat="server" style="color:black !important;" id="lblTotalVAT">0</h3>
                </div>
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-md-12">
            <div class="panel panel-default">
                <div class="panel-heading" id="chartHead"></div>
                <div class="panel-body">
                    <div id="invoicePlot"></div>
                </div>
            </div>
        </div>
    </div>
        
    <script>
        $(document).ready(function () {
            $('#notSentHead').text(Lang.Num + " " + Lang.Factors + " " + Lang.NotSend);
            $('#sentHead').text(Lang.Num + " " + Lang.Factors + " " + Lang.SmsStatusSent);
            $('#saleHead').text(Lang.Total + " " + Lang.Sale);
            $('#wageHead').text(Lang.Total + " " + Lang.Hire);
            $('#profitHead').text(Lang.Total + " " + Lang.SellerProfit);
            $('#vatHead').text(Lang.Total + " " + Lang.ValueAdded);
            $('#chartHead').text(Lang.Chart + " " + Lang.Num + " " + Lang.Factors + " " + Lang.SmsStatusSent + " " + Lang.Based + " " + Lang.Date);

            // دریافت داده‌ها از متغیر C#
            var chartJsonData = <%= ChartJsonData %>;

            if (chartJsonData && chartJsonData.length > 0) {
                var labels = chartJsonData.map(item => item.JalaliDate);
                var counts = chartJsonData.map(item => item.Count);

                // **تعریف داده‌ها برای Plotly**
                var data = [{
                    x: labels, // تاریخ‌های شمسی در محور X
                    y: counts, // تعداد فاکتورها در محور Y
                    type: 'bar', // نوع نمودار: میله‌ای
                    marker: {
                        color: 'rgba(54, 162, 235, 0.7)',
                        width: 0.4
                    },
                    name: Lang.Num + " " + Lang.Factors
                }];

                // **تعریف طرح‌بندی (Layout) برای Plotly**
                var layout = {
                    title: {
                        text: Lang.Num + " " + Lang.Factors + " " + Lang.SmsStatusSent,
                        font: { family: 'peyvand' }
                    },
                    xaxis: {
                        title: { text: Lang.Date, font: { family: 'peyvand' } },
                        tickfont: { family: 'peyvand' } // برای نمایش درست تاریخ شمسی
                    },
                    yaxis: {
                        title: { text: Lang.Num, font: { family: 'peyvand' } },
                        rangemode: 'tozero' // شروع از صفر
                    },
                    margin: { t: 50, r: 20, l: 40, b: 60 },
                    // برای پشتیبانی از RTL، جهت متن را روی RTL تنظیم می‌کنیم
                    // Plotly به طور خودکار محورها را در RTL تنظیم می‌کند.
                    direction: 'rtl'
                };
                var config = {
                    // این ویژگی نوار ابزار (شامل زوم، جابجایی و دانلود) را کاملاً مخفی می‌کند
                    displayModeBar: false,
                    responsive: true
                };

                // **رسم نمودار در المان 'invoicePlot'**
                Plotly.newPlot('invoicePlot', data, layout, config);
            }
        });
    </script>
</asp:Content>