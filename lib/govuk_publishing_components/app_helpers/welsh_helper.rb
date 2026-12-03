module GovukPublishingComponents
  module AppHelpers
    class WelshHelper
      STARTS_WITH_VOWEL = /\A[AEIOUWY]/

      def self.connector(items, connector_key)
        value = I18n.t(connector_key, locale: :cy)
        return value unless value.include?("|")

        options = value.split("|")
        items.last.upcase =~ STARTS_WITH_VOWEL ? options[1] : options[0]
      end
    end
  end
end
