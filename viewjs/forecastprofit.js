
function view_forecastprofit() {
    document.title = Lang.ForecastProfitByAI;
    $("#bar").prepend(breadcrumb({
        title: Lang.ForecastProfitByAI,
        parent: {
            title: Lang.Reports,
            url: 'menu/reports.aspx'
        }
    }));

    $('#ForecastProfit').click(function () {
        $("#WaitingMessage").show();
        $(".loader-gif").show();
        $('#MeanProfitAmount').html('');
        $.ajax({
            url: "service.asmx/ForecastProfit",
            type: 'GET',
            async: true,
            success: function (result) {
                try {
                    let data = JSON.parse(result);
                    show_plot(data);
                    $('#MeanProfitAmount').html('<h4><b>' + Lang.AverageExpectedProfitForTheNextMonth + ': ' + numberWithCommas(data.forecast_mean) + '</b></h4>');
                } catch (e) {
                    
                } finally {
                    $("#WaitingMessage").hide();
                    $(".loader-gif").hide();
                }
            },
            error: function () {
                $("#WaitingMessage").hide();
                $(".loader-gif").hide();
            }
        });
    });

    function show_plot(data) {
        var past_dates, forecast_dates;
        if (_options.dateType == 'fa') {
            past_dates = data.plot_details.past_dates.map(date =>
                moment(date, 'YYYY/MM/DD').locale('fa').format('YYYY/MM/DD')
            );
            forecast_dates = data.plot_details.forecast_dates.map(date =>
                moment(date, 'YYYY/MM/DD').locale('fa').format('YYYY/MM/DD')
            );
        } else {
            past_dates = data.plot_details.past_dates;
            forecast_dates = data.plot_details.forecast_dates;
        }
        const pastTrace = {
            x: past_dates,
            y: data.plot_details.past_profits,
            mode: 'lines+markers',
            name: '<b>' + Lang.ProfitOfTheLastThreeMonths + '</b>',
            line: { color: 'black', width: 2 },
            hovertemplate: '%{y:,.2f}<extra></extra>'
        };
        const forecastTrace = {
            x: forecast_dates,
            y: data.plot_details.forecast_values,
            mode: 'lines+markers',
            name: '<b>' + Lang.ProjectedProfitForNextMonth + '</b>',
            line: { color: data.plot_details.forecast_color, dash: 'dash', width: 2 },
            hovertemplate: '%{y:,.2f}<extra></extra>'
        };

        const allDates = past_dates.concat(forecast_dates);
        const step = 5;
        const tickvals = allDates.map((_, i) => i).filter(i => i % step === 0);
        const ticktext = allDates.filter((_, i) => i % step === 0);

        const layout = {
            title: {
                text: '<b>' + Lang.ProfitAndLossForecastChart + '</b>',
                font: {
                    size: 20
                }
            },
            xaxis: {
                title: {
                    text: '<b>' + Lang.Date + '</b>',
                    standoff: 60
                },
                tickangle: -45, tickvals: tickvals,
                ticktext: ticktext
            },
            yaxis: {
                title: {
                    text: '<b>' + Lang.ProfitOrLoss + '</b>',
                    standoff: 60,
                    textangle: 0
                },
                tickformat: ',d',
                automargin: true
            },
            margin: { t: 60, b: 120, l: 60, r: 60 }
        };

        Plotly.newPlot('Chart', [pastTrace, forecastTrace], layout, { responsive: true });
    }
}