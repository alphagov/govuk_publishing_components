/* this is a separate file so we can exclude it from test coverage in nycrc */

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

// Every @defra/interactive-map UMD bundle shares one webpack chunk list
// (webpackChunkdefra_DefraMap) and installs the modules of every chunk added
// to it. Module ids are only unique within a bundle and in 0.0.63-alpha the
// Map Styles chunk and the MapLibre framework chunk both define module 868, so
// sharing the list breaks the map (“setWorkerUrl is not a function”). The
// start and end files give the Map Styles bundle a list of its own while it loads.
//= require ./map-styles-chunks-start.js
//= require @defra/interactive-map/plugins/map-styles/dist/umd/index.js
//= require @defra/interactive-map/plugins/map-styles/dist/umd/im-map-styles-plugin.js
//= require ./map-styles-chunks-end.js
//= require @defra/interactive-map/plugins/map-styles/dist/umd/index.js
