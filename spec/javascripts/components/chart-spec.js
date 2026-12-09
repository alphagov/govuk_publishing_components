/* eslint-env jasmine */
/* global GOVUK Chartkick Event */

describe('Chart component', function () {
  var chart
  var container
  var pageWidth
  var html = `
    <div class="gem-c-chart" data-module="chart" data-chart-id="1">
      <details class="gem-c-details">Hello World</details>
      <div id="1"><div>
    </div>
  `

  beforeAll(function () {
    pageWidth = window.innerWidth
  })

  beforeEach(function () {
    jasmine.clock().install()
    container = document.createElement('div')
    container.innerHTML = html
    document.body.appendChild(container)
    chart = document.querySelector('.gem-c-chart')
  })

  afterEach(function () {
    document.body.removeChild(container)
    window.innerWidth = pageWidth
    jasmine.clock().uninstall()
  })

  it('expands details elements on mobile on load', function () {
    window.innerWidth = 640
    new GOVUK.Modules.Chart(chart).init()
    expect(document.querySelectorAll('.gem-c-details[open]').length).toEqual(1)
  })

  it('does not expand details elements on tablet/desktop on load', function () {
    window.innerWidth = 641
    new GOVUK.Modules.Chart(chart).init()
    expect(document.querySelectorAll('.gem-c-details[open]').length).toEqual(0)
  })

  it('calls redrawChart on resize', function () {
    var chartComponent = new GOVUK.Modules.Chart(chart)
    chartComponent.init()

    spyOn(chartComponent, 'redrawChart')

    // Stub Chartkick.eachChart to execute its callback with a matching chart
    spyOn(Chartkick, 'eachChart').and.callFake(function (fn) {
      fn({
        element: { id: chartComponent.chartId },
        redraw: jasmine.createSpy('redraw')
      })
    })

    window.dispatchEvent(new Event('resize'))

    // Skip over the 200ms setTimeout
    jasmine.clock().tick(200)

    expect(chartComponent.redrawChart).toHaveBeenCalledTimes(1)
  })
})
