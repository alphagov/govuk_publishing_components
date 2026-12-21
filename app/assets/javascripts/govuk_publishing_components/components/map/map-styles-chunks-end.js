// Puts back the shared webpack chunk list. See map-styles-chunks-start.js.
(function (root) {
    root.webpackChunkdefra_DefraMap = root.GOVUK.defraMapChunks
    delete root.GOVUK.defraMapChunks
})(window)
