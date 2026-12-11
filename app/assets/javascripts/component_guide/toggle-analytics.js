(function (Modules) {
  class ToggleAnalytics {
    constructor (module) {
      this.module = module
      this.cookiesAreOn = 'clear cookies'
      this.cookiesAreCleared = 'accept cookies'
    }

    init () {
      const small = document.createElement('small')
      small.classList.add('preview-link')
      const toggle = document.createElement('a')
      toggle.classList.add('govuk-link')
      toggle.setAttribute('href', '#')
      toggle.textContent = this.cookieConsent() ? this.cookiesAreOn : this.cookiesAreCleared
      small.appendChild(toggle)
      this.module.appendChild(small)
      console.log('cookie consent is', this.cookieConsent())

      toggle.addEventListener('click', (e) => {
        e.preventDefault()
        const cookies = this.cookieConsent()
        const target = e.target
        console.log('cookie consent is', cookies)
        if (cookies) {
          // decline cookies
          console.log('declining cookies')
          window.GOVUK.setDefaultConsentCookie()
          target.textContent = this.cookiesAreCleared
          window.GOVUK.deleteCookie('cookies_preferences_set')
        } else {
          // consent to cookies
          console.log('accepting cookies')
          window.GOVUK.approveAllCookieTypes()
          target.textContent = this.cookiesAreOn
          window.GOVUK.cookie('cookies_preferences_set', 'true', { days: 365 })
          window.GOVUK.triggerEvent(window, 'cookie-consent')
        }
      })
    }

    cookieConsent () {
      var consentCookie = window.GOVUK.getConsentCookie()
      if (consentCookie && consentCookie.usage) {
        return true
      } else {
        return false
      }
    }
  }
  Modules.ToggleAnalytics = ToggleAnalytics
})(window.GOVUK.Modules)
