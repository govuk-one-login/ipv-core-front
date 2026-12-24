@QualityGateStackTest
Feature: Expired DL

  @Build @PYIC-8830 @QualityGateRegressionTest
  Scenario: DL Expired User - Reprove Their Identity upon relogin to OL
    Given the user starts a new journey
    And the user is from the UK
    And the user has valid photo ID for the app
    And the user is on a computer or tablet
    And the user has an iphone
    When the user submits 'kennethD' 'drivingPermit' 'success' details to the app with the document expired 182 days ago
    And the user returns from the app to core-front
    Then the continue button should be enabled within 15 seconds
    When the user chooses to continue
    And the user submits 'kenneth-decerqueira-driving-licence' 'driving-licence' details to the CRI
    When the user chooses to continue
    And the user submits 'kenneth-decerqueira-driving-licence' 'address' details to the CRI
    And the user submits 'kenneth-decerqueira-driving-licence' 'fraud' details to the CRI
    And the user continues to the RP after successfully proving their identity
    Then the user should have a 'P2' identity
    When the user starts a new journey
    Then the user should see the 'reprove-identity-start' page
