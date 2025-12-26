<%@ page title="" language="C#" masterpagefile="~/Master.master" autoeventwireup="true" inherits="map, accounting" %>

<%@ Register Src="controls/GoogleMapForASPNet.ascx" TagName="GoogleMapForASPNet" TagPrefix="uc1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="cnt" runat="Server"  >
<%--    <asp:ScriptManager ID="ScriptManager1" runat="server" Visible ="false">
    </asp:ScriptManager>
            <uc1:GoogleMapForASPNet ID="gMap" runat="server" ShowControls="False" />
    <asp:UpdatePanel runat="server" Visible="false">
        <ContentTemplate>
            <asp:Timer ID="Timer1" runat="server" Interval="30000" OnTick="Timer1_Tick">
            </asp:Timer>
        </ContentTemplate>
    </asp:UpdatePanel>--%>

<html lang="en">
  <head>
    <meta charset="utf-8">
    <link rel="stylesheet" href="styles/ol.css" type="text/css">
    <style>
      .map {
        height: 768px;
        width: 1024px;
        margin-top: 15px;
        margin-right: 15px;
      }
    </style>
    <script src="js/ol.js"></script>
    <title></title>
  </head>
  <body>
    <%--<h2>Visitors Location</h2>--%>
    <div id="map" class="map"></div>

    <script type="text/javascript">

        var featureCollection = [];
        var url = 'get.aspx?op=Auto&table=Personnel&qd=getallvisitorslocation' + appendTime();
        var row = getRowtable(url);

        for (var i = 0; i < row.length-1 ; i++) {
        featureCollection.push( new ol.Feature({
            geometry: new ol.geom.Point(ol.proj.fromLonLat([row[i][5], row[i][4]])),
            name: row[i][1]+"\n"+row[i][3].substring(0,5)+"    "+row[i][2],
        }));


        }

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

        var map = new ol.Map({
            target: 'map',
            controls: ol.control.defaults().extend([new ol.control.FullScreen()]),
            layers: [
            new ol.layer.Tile({
                source: new ol.source.OSM()
            }),

            vectorLayer
            ],
            view: new ol.View({
                center: ol.proj.fromLonLat([52.174552, 34.052297]),
            zoom: 6
            })
        });

        setInterval(updateLocation, 30000);

        function updateLocation() {

            var features = vectorLayer.getSource().getFeatures();
            features.forEach((feature) => {
                vectorLayer.getSource().removeFeature(feature);
            });
            row = getRowtable(url);
           
            for (var i = 0; i < row.length-1; i++) {
                vectorLayer.getSource().addFeature(new ol.Feature({
                    geometry: new ol.geom.Point(ol.proj.fromLonLat([row[i][5], row[i][4]])),
                    name: row[i][1] + "\n" + row[i][3].substring(0, 8) + "    " + row[i][2],
                }));
            }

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

        window.onload = function () {
            updateLocation();
        };
    </script>
  </body>
    </html>

</asp:Content>




