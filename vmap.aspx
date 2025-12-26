<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="vmap, accounting" %>


<%@ Register Src="controls/GoogleMapForASPNet.ascx" TagName="GoogleMapForASPNet" TagPrefix="uc1" %>
<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="cc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server">
    <asp:ScriptManager ID="ScriptManager1" runat="server">
    </asp:ScriptManager>
    <div id="bar">
    </div>
    <%--<div class="well callout padding-5">
        <input type="hidden" runat="server" id="mQueryBuilder" class="mQueryBuilder" />
        <input type="hidden" runat="server" id="mQueryBuilderSql" class="mQueryBuilderSql" />
        <div class="hidden">
            <asp:DropDownList runat="server" ID="mPersonsDummy" CssClass="mPersonsDummy"></asp:DropDownList>
            <asp:DropDownList runat="server" ID="mCatsDummy" CssClass="mCatsDummy"></asp:DropDownList>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <h5 class="dashed-bottom padding-5-bottom yekan-family">
                    <asp:Label runat="server">Lang.PersonsGroupLable</asp:Label>
                </h5>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-12">
                <div class="ltr builder">
                    <div id="builder"></div>
                </div>
            </div>
        </div>
    </div>--%>
    <div class="well padding-5">
        <div class="row">
            <asp:Panel ID="panelPersons" CssClass="col-xs-12 col-sm-3 form-group-container" runat="server">
                <div class="form-group">
                    <asp:Label ID="Label26" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-one-sixth-aligned">Lang.Person</asp:Label>
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:DropDownList ID="mPersons" runat="server" CssClass="chosen-select chosen-rtl" />
                    </div>
                </div>
            </asp:Panel>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-2 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label1" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.FromDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mFromDate" runat="server" CssClass="T2 dateSelect form-control input-sm"></asp:TextBox>
                        <cc1:maskededitextender id="mex" runat="server" targetcontrolid="mFromDate" mask="9999/99/99"
                            messagevalidatortip="true" onfocuscssclass="MaskedEditFocus" oninvalidcssclass="MaskedEditError"
                            masktype="None" clearmaskonlostfocus="false" displaymoney="None" acceptnegative="None" errortooltipenabled="True" />
                    </div>
                </div>
            </div>
            <div class="col-xs-12 col-sm-6 col-md-4 col-lg-2 form-group-container">
                <div class="form-group">
                    <asp:Label ID="Label2" runat="server" CssClass="left-aligned-label control-label col-xs-12 col-sm-4">Lang.ToDate</asp:Label>
                    <div class="col-xs-12 col-sm-8 form-col-without-padding">
                        <asp:TextBox ID="mToDate" runat="server" CssClass="T2 dateSelect form-control input-sm"></asp:TextBox>
                        <cc1:maskededitextender id="mee1" runat="server" targetcontrolid="mToDate" mask="9999/99/99"
                            messagevalidatortip="true" onfocuscssclass="MaskedEditFocus" oninvalidcssclass="MaskedEditError"
                            masktype="None" clearmaskonlostfocus="false" displaymoney="None" acceptnegative="None" errortooltipenabled="True" />
                    </div>
                </div>
            </div>
<%--            <div class="col-xs-12 col-sm-2 form-group-container" >
                <div class="form-group">
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:CheckBox ID="mShowActualPath" runat="server" Text="Lang.ShowActualPath" Checked="True" />
                    </div>
                </div>
            </div>--%>
<%--            <div class="col-xs-12 col-sm-2 form-group-container" >
                <div class="form-group">
                    <div class="col-xs-12 col-five-sixth-aligned form-col-without-padding">
                        <asp:CheckBox ID="mShowPlanPath" runat="server" Text="Lang.ShowPlanPath" Visible="False" />
                    </div>
                </div>
            </div>--%>
            <div class="col-xs-12 col-sm-6 col-md-6 col-lg-4 form-group-container">
                <div class="form-group">
                    <div class="col-xs-12 form-col-without-padding">
                          <input type="checkbox" id="path" name="path" value="path" checked>
                                <asp:Label runat="server" for="path">Lang.ShowActualPath</asp:Label>
                        <input type="button" ID="doShow"  class="btn btn-sm btn-primary padding-15-right padding-15-left doShow" />
                        <input type="button" ID="path"  class="btn btn-sm btn-primary  doPath" />
                        <%--<asp:Button ID="doExcel" runat="server" Text="Lang.GBExcel" CssClass="btn btn-sm btn-primary padding-15-right padding-15-left" OnClick="doExcel_Click" />--%>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--<uc1:GoogleMapForASPNet ID="gMap" runat="server" ShowControls="False" />--%>
    <asp:PlaceHolder runat="server" ID="mLegend" />


    <html lang="en">
  <head>
    <meta charset="utf-8">
    <link rel="stylesheet" href="styles/ol.css" type="text/css">
    <style>
      .map {
        height: 768px;
        width: 1024px;
      }
    </style>
    <script src="js/ol.js"></script>
    <title></title>
  </head>
  <body>

    <div id="map" class="map"></div>

    <script type="text/javascript">
        $('.doShow').val(Lang.Show);
        var featureCollection = [];


        var iconStyle = new ol.style.Style({
            image: new ol.style.Icon({
                anchor: [0.5, 46],
                anchorXUnits: 'fraction',
                anchorYUnits: 'pixels',
                src: 'img/map1.png',
                scale: 0.5
            })

        });
        var labelStyle = new ol.style.Style({
            text: new ol.style.Text({
                font: '16px Calibri,sans-serif',
                overflow: true,
                fill: new ol.style.Fill({
                    color: '#000'
                }),
                stroke: new ol.style.Stroke({
                    color: '#fff',
                    width: 3
                }),
                offsetY: -40
            })
        });

        var style = [iconStyle, labelStyle];

        var vectorLayer = new ol.layer.Vector({
            source: new ol.source.Vector({
                features: featureCollection
            }),
            style: function (feature) {
                labelStyle.getText().setText(feature.get('name'));
                return style;
            }
        });

        const v = new ol.View({
            center: ol.proj.fromLonLat([52.174552, 34.052297]),
            zoom: 6
        });

        var map = new ol.Map({
            target: 'map',
            controls: ol.control.defaults().extend([new ol.control.FullScreen()]),
            layers: [
                new ol.layer.Tile({
                    source: new ol.source.OSM()
                }),
                vectorLayer
            ],
            view: v
        });



        //function AddMarkers() {
        //    //create a bunch of icons and add to source vector
        //    for (var i = 0; i < 50; i++) {
        //        var x = Math.random() * 360 - 180;
        //        var y = Math.random() * 180 - 90;

        //        var iconFeature = new ol.Feature({
        //            geometry: new ol.geom.Point(ol.proj.transform([x, y], 'EPSG:4326', 'EPSG:3857')),
        //            name: 'Marker ' + i
        //        });
        //        markers[i] = ol.proj.transform([x, y], 'EPSG:4326', 'EPSG:3857');
        //        vectorSource.addFeature(iconFeature);
        //    }

        //    //create the style
        //    var iconStyle = new ol.style.Style({
        //        image: new ol.style.Icon(/** @type {olx.style.IconOptions} */({
        //            anchor: [0.5, 46],
        //            anchorXUnits: 'fraction',
        //            anchorYUnits: 'pixels',
        //            opacity: 0.75,
        //            src: 'http://upload.wikimedia.org/wikipedia/commons/a/ab/Warning_icon.png'
        //        }))
        //    });
        //}

        var vectorSource = new ol.source.Vector({
            //create empty vector
        });

        var markers = [];

        var layerLines = new ol.layer.Vector({
            source: new ol.source.Vector({
                features: [new ol.Feature({
                    geometry: new ol.geom.LineString(markers, 'XY'),
                    name: 'Line'
                })]
            })
        });
        
        var row = [];
        $('.doShow').click(function () {
            var personId = $("#<%=mPersons.ClientID %>").val();
            var startDate = $("#<%=mFromDate.ClientID %>").val();
            var endDate = $("#<%=mToDate.ClientID %>").val();
            var url = 'get.aspx?op=Auto&table=VisitorLocation&qd=getvisitorlocations&PID=' + personId + '&startDate=' + startDate + '&endDate=' + endDate + appendTime();
            row.length = 0;
            row = getRowtable(url);
            
            var features = vectorLayer.getSource().getFeatures();
            features.forEach((feature) => {
                vectorLayer.getSource().removeFeature(feature);
            });

            var features2 = layerLines.getSource().getFeatures();
            features2.forEach((feature) => {
                layerLines.getSource().removeFeature(feature);
            });


            for (var i = 0; i < row.length - 1; i++) {
                vectorLayer.getSource().addFeature(new ol.Feature({
                    geometry: new ol.geom.Point(ol.proj.fromLonLat([row[i][4], row[i][3]])),
                    name: row[i][2].substring(0, 5) + "    " + row[i][1],
                }));
            }

            var c = document.getElementById('path');
            if (c.checked) {
                markers = [];
                for (var i = 0; i < row.length - 1; i++) {
                    var x = row[i][4];
                    var y = row[i][3];

                    var iconFeature = new ol.Feature({
                        geometry: new ol.geom.Point(ol.proj.transform([x, y], 'EPSG:4326', 'EPSG:3857')),
                        name: 'Marker ' + i
                    });
                    markers[i] = ol.proj.transform([x, y], 'EPSG:4326', 'EPSG:3857');
                    //vectorSource.addFeature(iconFeature);
                }

                layerLines = new ol.layer.Vector({
                    source: new ol.source.Vector({
                        features: [new ol.Feature({
                            geometry: new ol.geom.LineString(markers, 'XY'),
                            name: 'Line'
                        })]
                    })
                });
                map.addLayer(layerLines);

                var x = vectorLayer.getSource().getExtent();
                x[0] -= 500;
                x[1] -= 500;
                x[2] += 500;
                x[3] += 500;
                map.getView().fit(x, {
                    size: map.getSize(),
                    maxZoom: 20,
                    duration: 1000
                });
                
           
            }
          

        });


        function flyTo(location, done) {
            const duration = 2000;
            const zoom = v.getZoom();
            let parts = 2;
            let called = false;
            function callback(complete) {
                --parts;
                if (called) {
                    return;
                }
                if (parts === 0 || !complete) {
                    called = true;
                    done(complete);
                }
            }
            v.animate(
                {
                    center: location,
                    duration: duration,
                },
                callback
            );
            v.animate(
                {
                    zoom: zoom - 1,
                    duration: duration / 2,
                },
                {
                    zoom: zoom,
                    duration: duration / 2,
                },
                callback
            );
        }

        function tour() {
            var locations = [];
            if (row.length < 2) {
                alert(Lang.NoPathForPerson);
                return;
            }
            for (var i = 0; i < row.length - 1; i++) {
                locations.push(ol.proj.fromLonLat([row[i][4], row[i][3]]));
            }
            let index = -1;
            function next(more) {
                if (more) {
                    ++index;
                    if (index < locations.length) {
                        const delay = index === 0 ? 0 : 750;
                        setTimeout(function () {
                            flyTo(locations[index], next);
                        }, delay);
                    } else {
                        alert(Lang.RouteNavigationCompleted);
                    }
                } else {
                    alert(Lang.RouteNavigationCanceledByUser);
                }
            }
            next(true);
        }
        $('.doPath').val(Lang.RouteNavigation);
        $('.doPath').click(function () {
            tour();
        });


    </script>
            </body>
        </html>


<script>
    $(function () {
        dateSelect('.dateSelect');
        $("#bar").prepend(breadcrumb({
            title: Lang.ShowPath
        }));
        setClassReports();

        var cats = {};
        $('.mPersonsDummy option').each(function () {
            cats[$(this).attr('value')] = $(this).text();
        });
        var pcats = {};
        $('.mCatsDummy option').each(function () {
            pcats[$(this).attr('value')] = $(this).text();
        });
        $jQuery1_8('#builder').queryBuilder({
            filters: [
                {
                    id: 'category',
                    label: Lang.PersonsGroupLable,
                    type: 'integer',
                    input: 'select',
                    values: cats,
                    operators: ['equal', 'not_equal']
                },
                {
                    id: 'pcat',
                    label: Lang.PersonnelGroup,
                    type: 'integer',
                    input: 'select',
                    values: pcats,
                    operators: ['equal', 'not_equal']
                }
            ]
        });

        // save rules before post back
        $('.doShow').click(function () {
            var rules = $jQuery1_8('#builder').queryBuilder('getRules');
            var rulesStr = JSON.stringify(rules);
            // alert(rulesStr);
            $('.mQueryBuilder').val(rulesStr);
            $('.mQueryBuilderSql').val($jQuery1_8('#builder').queryBuilder('getSQL', false, false).sql);
        });
        //reload saved rules
        $jQuery1_8('#builder').queryBuilder('reset');
        var ruleStr = $('.mQueryBuilder').val();
        if (ruleStr !== '{}' && ruleStr != '') {
            var rule = eval("(" + ruleStr + ")");
            try {
                $jQuery1_8('#builder').queryBuilder('setRules', rule);
            } catch (e) {
            }
        }
        $jQuery1_8('#builder').on('afterCreateRuleInput.queryBuilder', function (rule) {
            makeChosen();
        });
    });
    </script>
</asp:Content>

