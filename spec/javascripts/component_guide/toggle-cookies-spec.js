/* eslint-env jasmine */
/* global GOVUK */

describe('Toggle cookies', function () {
  var container, module

  function initialise () {
    container = document.createElement('div')
    document.body.appendChild(container)
    module = new GOVUK.Modules.ToggleCookies(container)
    spyOn(module, 'reload') // spying blocks the method, stops the page reloading every time
    module.init()
  }

  afterEach(function () {
    container.remove()
  })

  describe('when cookies are not set', function () {
    beforeEach(function () {
      GOVUK.cookie('cookies_policy', null)
      GOVUK.cookie('cookies_preferences_set', null)
      initialise()
    })

    it('adds an "accept cookies" toggle element', function () {
      expect(container.innerHTML).toEqual('<small class="toggle-link"><a href="#" class="govuk-link">accept cookies</a></small>')
    })

    it('accepts cookies when the link is clicked', function () {
      container.querySelector('a').click()
      expect(window.GOVUK.getConsentCookie()).toEqual({ essential: true, settings: true, usage: true, campaigns: true })
      expect(window.GOVUK.getCookie('cookies_preferences_set')).toEqual('true')
    })

    it('changes the text appropriately when the link is clicked', function () {
      container.querySelector('a').click()
      expect(container.innerHTML).toEqual('<small class="toggle-link"><a href="#" class="govuk-link">clear cookies</a></small>')
    })
  })

  describe('when cookies are already accepted', function () {
    beforeEach(function () {
      GOVUK.cookie('cookies_policy', '{"essential":true,"settings":true,"usage":true,"campaigns":true}')
      GOVUK.cookie('cookies_preferences_set', 'true')
      initialise()
    })

    it('adds a "clear cookies" toggle element', function () {
      expect(container.innerHTML).toEqual('<small class="toggle-link"><a href="#" class="govuk-link">clear cookies</a></small>')
    })

    it('rejects cookies when the link is clicked', function () {
      container.querySelector('a').click()
      expect(module.reload).toHaveBeenCalled()
      expect(window.GOVUK.getConsentCookie()).toEqual({ essential: true, settings: false, usage: false, campaigns: false })
      expect(window.GOVUK.getCookie('cookies_preferences_set')).toEqual(null)
    })

    it('changes the text appropriately when the link is clicked', function () {
      container.querySelector('a').click()
      expect(module.reload).toHaveBeenCalled()
      expect(container.innerHTML).toEqual('<small class="toggle-link"><a href="#" class="govuk-link">accept cookies</a></small>')
    })
  })
})
