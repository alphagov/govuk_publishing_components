/* this is a separate file so we can exclude it from test coverage in nycrc */

/*
* Defra interactive-map
*
* The core, provider, interact and dataset files are required in full below.
*
* The map styles plugin is differnt: only it's entry file (index.js) is
* required here. The entry fetches it's own chunk at runtime from the same
* folder as this bundle so the chunk must NOT be concatenated in here as well.
* It runs twice if you do and breaks the map.
*/




//= require @defra/interactive-map/dist/umd/index.js
//= require @defra/interactive-map/dist/umd/im-core.js

//= require @defra/interactive-map/providers/maplibre/dist/umd/index.js
//= require @defra/interactive-map/providers/maplibre/dist/umd/im-maplibre-framework.js
//= require @defra/interactive-map/providers/maplibre/dist/umd/im-maplibre-provider.js

//= require @defra/interactive-map/plugins/interact/dist/umd/index.js
//= require @defra/interactive-map/plugins/interact/dist/umd/im-interact-plugin.js

//= require @defra/interactive-map/plugins/datasets/dist/umd/index.js
//= require @defra/interactive-map/plugins/datasets/dist/umd/im-datasets-ml-adapter.js
//= require @defra/interactive-map/plugins/datasets/dist/umd/im-datasets-ol-adapter.js
//= require @defra/interactive-map/plugins/datasets/dist/umd/im-datasets-plugin.js

//= require @defra/interactive-map/plugins/map-styles/dist/umd/index.js
