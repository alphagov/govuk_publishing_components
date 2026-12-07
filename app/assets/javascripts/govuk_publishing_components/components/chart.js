//= require chartkick
/* istanbul ignore next */
/* global Chartkick */
(function (Modules) {
  function Chart (module) {
    this.module = module
    this.chartId = module.getAttribute('data-chart-id')
  }

  // When loading a page in mobile and resizing back to tablet/desktop the chart doesn't show any labels. Redrawing the chart on resize fixes this.
  Chart.prototype.init = function () {
    window.addEventListener('resize', () => {
      clearTimeout(this.resizeTimer)
      this.resizeTimer = setTimeout(() => {
        Chartkick.eachChart((chart) => {
          if (chart.element.id === this.chartId) {
            chart.redraw()
          }
        })
      }, 200)
    })

    if (window.innerWidth <= 640) {
      this.module.querySelector(`.gem-c-details`).setAttribute('open', '')
    }
  }
  Modules.Chart = Chart
})(window.GOVUK.Modules)
