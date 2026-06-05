var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_pendidikansemarangpusat_1 = new ol.format.GeoJSON();
var features_pendidikansemarangpusat_1 = format_pendidikansemarangpusat_1.readFeatures(json_pendidikansemarangpusat_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pendidikansemarangpusat_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pendidikansemarangpusat_1.addFeatures(features_pendidikansemarangpusat_1);
var lyr_pendidikansemarangpusat_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pendidikansemarangpusat_1, 
                style: style_pendidikansemarangpusat_1,
                popuplayertitle: 'pendidikan semarang pusat',
                interactive: true,
                title: '<img src="styles/legend/pendidikansemarangpusat_1.png" /> pendidikan semarang pusat'
            });

lyr_OSMStandard_0.setVisible(true);lyr_pendidikansemarangpusat_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_pendidikansemarangpusat_1];
lyr_pendidikansemarangpusat_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_pendidikansemarangpusat_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_pendidikansemarangpusat_1.set('fieldLabels', {'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'building': 'header label - visible with data', });
lyr_pendidikansemarangpusat_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});