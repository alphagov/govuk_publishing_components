// Gives the Map Styles plugin its own webpack chunk list. See defra-map.js.
// Remove this once @defra/interactive-map gives each UMD bundle its own list
(function (root) {
    root.GOVUK = root.GOVUK || {}
    root.GOVUK.defraMapChunks = root.webpackChunkdefra_DefraMap
    root.webpackChunkdefra_DefraMap = []
})(window)
