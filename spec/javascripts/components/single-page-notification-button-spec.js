/* eslint-env jasmine */
/* global GOVUK, DOMException, AbortController */

describe('Single page notification component', function () {
  var container

  function createFixture (dataAttributes = '') {
    container = document.createElement('div')
    container.innerHTML = `
      <div class="gem-c-single-page-notification-button js-personalisation-enhancement" data-module="single-page-notification-button" ${dataAttributes}>
        <form action="/email/subscriptions/single-page/new" method="POST">
          <input type="hidden" name="base_path" value="/current-page-path">
          <button class="gem-c-button__outline gem-c-button__outline--notification" type="submit">Get emails about this page</button>
        </form>
      </div>
    `
    document.body.appendChild(container)
    return container
  }

  afterEach(function () {
    var containers = document.querySelectorAll('[data-module=single-page-notification-button]')
    containers.forEach(container => {
      container.remove()
    })

    if (window.GOVUK.Modules.SinglePageNotificationButton._resetSharedFetchPromise) {
      window.GOVUK.Modules.SinglePageNotificationButton._resetSharedFetchPromise()
    }
  })

  it('calls the personalisation API on load', async function () {
    createFixture()
    stubSuccessfulFetch()
    await initButton()

    expect(window.fetch).toHaveBeenCalledWith(
      '/api/personalisation/check-email-subscription?base_path=/current-page-path', {
        headers: { Accept: 'application/json' },
        signal: new AbortController().signal
      }
    )
  })

  it('includes button_location in the call to the personalisation API when button_location is specified', async function () {
    createFixture('data-button-location="top"')
    stubSuccessfulFetch()
    await initButton()

    expect(window.fetch).toHaveBeenCalledWith(
      '/api/personalisation/check-email-subscription?base_path=/current-page-path&button_location=top', {
        headers: { Accept: 'application/json' },
        signal: new AbortController().signal
      }
    )
  })

  it('renders the button visible when API response is received', async function () {
    createFixture()
    stubSuccessfulFetch({ base_path: '/current-page-path', active: false })
    await initButton()

    var button = document.querySelector('.gem-c-single-page-notification-button')
    expect(button).toHaveClass('gem-c-single-page-notification-button--visible')
  })

  it('renders custom subscribe button text when API response is received if "data-button-text-subscribe" and "data-button-text-unsubscribe" are set', async function () {
    createFixture(`
      data-button-text-subscribe="Start getting emails about this stuff"
      data-button-text-unsubscribe="Stop getting emails about this stuff"
    `)
    stubSuccessfulFetch({ base_path: '/current-page-path', active: false })
    await initButton()

    var button = document.querySelector('button.gem-c-button__outline--notification')
    expect(button.textContent).toBe('Start getting emails about this stuff')
  })

  it('renders custom unsubscribe button text when API response is received if "data-button-text-subscribe" and "data-button-text-unsubscribe" are set', async function () {
    createFixture(`
      data-button-text-subscribe="Start getting emails about this stuff"
      data-button-text-unsubscribe="Stop getting emails about this stuff"
    `)
    stubSuccessfulFetch({ base_path: '/current-page-path', active: true })
    await initButton()

    var button = document.querySelector('button.gem-c-button__outline--notification')
    expect(button.textContent).toBe('Stop getting emails about this stuff')
  })

  it('should remain unchanged if the active state is not a boolean value', async function () {
    createFixture(`
      data-button-text-subscribe="Start getting emails about this stuff"
      data-button-text-unsubscribe="Stop getting emails about this stuff"
    `)
    stubSuccessfulFetch({ base_path: '/current-page-path', active: 'inactive' })
    await initButton()

    var button = document.querySelector('button.gem-c-button__outline--notification')
    expect(button.textContent).toBe('Get emails about this page')
    expect(GOVUK.Modules.SinglePageNotificationButton.prototype.getCustomButtonText('inactive', 'Start getting emails about this stuff', 'Stop getting emails about this stuff')).toBeUndefined()
  })

  it('button should use default text and be visible if the endpoint fails', async function () {
    createFixture(`
      data-button-text-subscribe="Start getting emails about this stuff"
      data-button-text-unsubscribe="Stop getting emails about this stuff"
    `)
    stubServerErrorFetch()
    await initButton()

    var button = document.querySelector('button.gem-c-button__outline--notification')
    expect(button.textContent).toBe('Get emails about this page')
    var buttonWrapper = document.querySelector('.gem-c-single-page-notification-button')
    expect(buttonWrapper).toHaveClass('gem-c-single-page-notification-button--visible')
  })

  it('should throw an error if the fetch request times out', async function () {
    createFixture(`
      data-button-text-subscribe="Start getting emails about this stuff"
      data-button-text-unsubscribe="Stop getting emails about this stuff"
    `)

    var element = document.querySelector('[data-module=single-page-notification-button]')
    const singlePageButton = new GOVUK.Modules.SinglePageNotificationButton(element)
    await expectAsync(singlePageButton.getPersonalisationData(0)).toBeRejectedWith(new DOMException('Timeout', 'AbortError'))
  })

  it('should only send a single fetch request when using multiple button instances', async function () {
    const container1 = createFixture()
    const container2 = createFixture()

    stubSuccessfulFetch({ base_path: '/current-page-path', active: false })

    const module1 = new GOVUK.Modules.SinglePageNotificationButton(container1.querySelector('[data-module]'))
    const module2 = new GOVUK.Modules.SinglePageNotificationButton(container2.querySelector('[data-module]'))

    await Promise.all([module1.init(), module2.init()])

    expect(window.fetch).toHaveBeenCalledTimes(1)
  })

  const stubSuccessfulFetch = (personalisationData) => {
    spyOn(window, 'fetch').and.returnValue(Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve(personalisationData)
    }))
  }

  const stubServerErrorFetch = () => {
    spyOn(window, 'fetch').and.returnValue(Promise.resolve({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ error: 'Internal server error' })
    }))
  }

  async function initButton () {
    var element = document.querySelector('[data-module=single-page-notification-button]')
    return await new GOVUK.Modules.SinglePageNotificationButton(element).init()
  }
})
