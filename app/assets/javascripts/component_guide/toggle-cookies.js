(function (Modules) {
  class ToggleCookies {
    constructor (module) {
      this.module = module
      this.cookiesAreOn = 'clear cookies'
      this.cookiesAreCleared = 'accept cookies'
    }

    init () {
      const small = document.createElement('small')
      small.classList.add('toggle-link')
      this.toggle = document.createElement('a')
      this.toggle.setAttribute('href', '#')
      this.toggle.classList.add('govuk-link')
      this.updateText()
      small.appendChild(this.toggle)
      this.module.appendChild(small)

      this.toggle.addEventListener('click', (e) => {
        e.preventDefault()
        this.updateConsent()
        window.GOVUK.triggerEvent(window, 'guide-consent')
      })
      window.addEventListener('guide-consent', () => this.updateText())
    }

    updateText () {
      this.toggle.textContent = this.cookieConsent() ? this.cookiesAreOn : this.cookiesAreCleared
    }

    updateConsent () {
      if (this.cookieConsent()) {
        // decline cookies
        window.GOVUK.setDefaultConsentCookie()
        window.GOVUK.deleteCookie('cookies_preferences_set')
        this.reload()
      } else {
        // consent to cookies
        window.GOVUK.approveAllCookieTypes()
        window.GOVUK.cookie('cookies_preferences_set', 'true', { days: 365 })
        window.GOVUK.triggerEvent(window, 'cookie-consent')
      }
    }

    cookieConsent () {
      var consentCookie = window.GOVUK.getConsentCookie()
      if (consentCookie && consentCookie.usage) {
        return true
      } else {
        return false
      }
    }

    // separate so we can block it during testing
    reload () {
      window.location.reload()
    }
  }
  Modules.ToggleCookies = ToggleCookies
})(window.GOVUK.Modules)
