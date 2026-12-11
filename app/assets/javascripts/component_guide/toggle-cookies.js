(function (Modules) {
  class ToggleCookies {
    constructor (module) {
      this.module = module
      this.cookiesAreOn = 'clear cookies'
      this.cookiesAreCleared = 'accept cookies'
    }

    init () {
      const small = document.createElement('small')
      small.classList.add('preview-link')
      const toggle = document.createElement('a')
      toggle.setAttribute('href', '#')
      toggle.classList.add('govuk-link')
      toggle.textContent = this.cookieConsent() ? this.cookiesAreOn : this.cookiesAreCleared
      small.appendChild(toggle)
      this.module.appendChild(small)

      toggle.addEventListener('click', (e) => {
        e.preventDefault()
        const target = e.target
        if (this.cookieConsent()) {
          // decline cookies
          window.GOVUK.setDefaultConsentCookie()
          target.textContent = this.cookiesAreCleared
          window.GOVUK.deleteCookie('cookies_preferences_set')
        } else {
          // consent to cookies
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
  Modules.ToggleCookies = ToggleCookies
})(window.GOVUK.Modules)
