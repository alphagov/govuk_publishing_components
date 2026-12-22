require "rails_helper"
require "percy/capybara"
require "uri"
require "yaml"
require_relative "all_components_config"

# rubocop:disable RSpec/NoExpectationExample
describe "visual regression test runner Percy", :visual_regression do
  before do
    Capybara.current_driver = :selenium_chrome_headless
  end

  after do
    Capybara.use_default_driver
  end

  def visit_component(path)
    visit(path)
    page.find(:css, "body", wait: 10)
  end

  def component_name
    title.gsub(/(: Default|) preview - Component Guide/, "")
  end

  it "takes a screenshot of each component" do
    # Freeze time for consistency
    travel_to Time.zone.local(2020, 12, 1, 6, 0, 0)

    visit("/component-guide")

    component_links = find_by_id("list-all-components-in-the-gem")
      .all("a")
      .map do |link|
        URI("#{link[:href]}/preview")
      end

    # The public layout component has two previews - one with multiple versions
    # as part of the component guide, and another one at `/public`.
    component_links << URI("/public")

    # Baseline Snapshots (All Variants)
    component_links.each do |link|
      next if VisualRegressionConfig::SKIP_COMPONENTS.include?(link.path)

      if link.to_s.end_with? "/component-guide/map/preview"
        Capybara.default_max_wait_time = 15
        map = YAML.load_file(Pathname.new("app/views/govuk_publishing_components/components/docs/map.yml"))
        map_example_count = map["examples"].count

        Capybara.using_driver(:selenium_chrome_map_headless) do
          visit_component("/component-guide/map/preview?percy_tests=true")
          page.assert_selector("[data-map-loaded]", minimum: map_example_count)
          page.percy_snapshot(component_name)
        end
        next
      else
        Capybara.default_max_wait_time = 2
        visit_component(link)
      end
      page.percy_snapshot(component_name)
    end

    # Interactive Snapshots (Selected Components)
    VisualRegressionConfig::INTERACTIVE_COMPONENTS.each do |path, interactions|
      interactions.each do |interaction|
        # Visit a fresh path for each action
        visit_component(path)

        next unless page.has_css?(interaction[:toggle_selector], wait: 0)

        toggle_button = page.find(interaction[:toggle_selector])
        toggle_button.click

        # Wait for the element to become visible
        page.has_css?(interaction[:wait_selector], visible: true, wait: 5)

        # Snapshot the active state
        page.percy_snapshot("#{component_name} - #{interaction[:state_name]}")
      end
    end

    travel_back
  end
end
# rubocop:enable RSpec/NoExpectationExample
