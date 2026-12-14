var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupanlahan_1 = new ol.format.GeoJSON();
var features_tutupanlahan_1 = format_tutupanlahan_1.readFeatures(json_tutupanlahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_1.addFeatures(features_tutupanlahan_1);
var lyr_tutupanlahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_1, 
                style: style_tutupanlahan_1,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
    title: 'tutupan lahan<br />\
    <img src="styles/legend/tutupanlahan_1_0.png" /> empang<br />\
    <img src="styles/legend/tutupanlahan_1_1.png" /> hutan<br />\
    <img src="styles/legend/tutupanlahan_1_2.png" /> kebun<br />\
    <img src="styles/legend/tutupanlahan_1_3.png" /> ladang<br />\
    <img src="styles/legend/tutupanlahan_1_4.png" /> padang rumput<br />\
    <img src="styles/legend/tutupanlahan_1_5.png" /> pemukiman<br />\
    <img src="styles/legend/tutupanlahan_1_6.png" /> permukiman<br />\
    <img src="styles/legend/tutupanlahan_1_7.png" /> sawah<br />\
    <img src="styles/legend/tutupanlahan_1_8.png" /> semak<br />\
    <img src="styles/legend/tutupanlahan_1_9.png" /> tanah kosong<br />\
    <img src="styles/legend/tutupanlahan_1_10.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_tutupanlahan_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_tutupanlahan_1];
lyr_tutupanlahan_1.set('fieldAliases', {'id': 'id', 'jenis tutu': 'jenis tutu', 'nilai cp': 'nilai cp', });
lyr_tutupanlahan_1.set('fieldImages', {'id': 'TextEdit', 'jenis tutu': 'TextEdit', 'nilai cp': 'TextEdit', });
lyr_tutupanlahan_1.set('fieldLabels', {'id': 'no label', 'jenis tutu': 'inline label - always visible', 'nilai cp': 'no label', });
lyr_tutupanlahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});