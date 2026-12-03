require "spec_helper"

RSpec.describe GovukPublishingComponents::AppHelpers::WelshHelper do
  describe ".connector" do
    it "returns option zero if last item starts with a consonant" do
      items = ["Department of rock", "Department of metal"]
      expected_value = I18n.t("components.metadata.and", locale: :cy).split("|")[0]

      expect(described_class.connector(items, "components.metadata.and")).to eq(expected_value)
    end

    it "returns option one if last item starts with a welsh vowel (aeiouwy)" do
      items = ["Department of rock", "Welsh ministry"]
      expected_value = I18n.t("components.metadata.and", locale: :cy).split("|")[1]

      expect(described_class.connector(items, "components.metadata.and")).to eq(expected_value)
    end
  end
end
