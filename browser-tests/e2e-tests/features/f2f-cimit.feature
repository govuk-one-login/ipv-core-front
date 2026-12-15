@PYIC-3595 @QualityGateStackTest
Feature: CIMIT F2F Journeys for Same and Separate Sessions
  As a user who fails KBV with a V03 CI
  I want to be redirected to prove my identity at a Post Office
  So that I can still verify my identity through the F2F flow

  Background: User starts web journey and reaches KBV
    Given the user starts a new journey
    And the user is from the UK
    And the user has valid photo ID for the app
    And the user is on a computer or tablet
    And the user does not have an appropriate device for the app
    And the user needs another way to prove their identity from the app
    And the user has a passport for the web journey

  @Staging @QualityGateRegressionTest
  Scenario: CIMIT V03 same session mitigation - redirect to F2F and pending page
    When the user 'KennethDecerqueiraf2f' adds their passport details on the passport CRI page
    And the user 'KennethDecerqueiraf2f' adds their address details on the address CRI
    And the user completes the fraud CRI check
    And the user does not get PIP
    And the user moves on to answer security questions with Experian KBV
    And the user 'KennethDecerqueiraf2f' 'Unsuccessfully' undergoes the KBV CRI check for 'medium' confidence
    Then the user should see the 'photo-id-web-find-another-way' page with heading 'Sorry, we cannot confirm your identity this way'
    When the user chooses to prove their identity at the Post Office and continues
    And the user 'KennethDecerqueiraf2f' submits their details on the F2F CRI
    Then the user should see the 'page-face-to-face-handoff' page with heading 'Finish proving your identity at a Post Office'
    When the same user starts a new journey
    Then the user should see the 'page-ipv-pending' page with heading 'You have not finished proving your identity'

  @Staging @QualityGateRegressionTest
  Scenario: CIMIT V03 separate session mitigation - redirect to F2F and pending page
    When the user 'KennethDecerqueiraf2f' adds their passport details on the passport CRI page
    And the user 'KennethDecerqueiraf2f' adds their address details on the address CRI
    And the user completes the fraud CRI check
    And the user does not get PIP
    And the user moves on to answer security questions with Experian KBV
    And the user 'KennethDecerqueiraf2f' 'Unsuccessfully' undergoes the KBV CRI check for 'medium' confidence
    # Separate session: start a new journey with the same user
    When the same user starts a new journey
    Then the user should see the 'page-ipv-identity-document-start' page with heading 'Tell us if you have one of the following types of photo ID'
    When the user has valid photo ID for the app
    And the user is on a computer or tablet
    And the user does not have an appropriate device for the app
    And the user needs another way to prove their identity from the app
    Then the user should see the 'photo-id-web-find-another-way' page with heading 'Prove your identity at a Post Office'
    When the user re-attempts identity proving via the post office
    And the user 'KennethDecerqueiraf2f' adds their name and date of birth on the CIC CRI
    And the user 'KennethDecerqueiraf2f' adds their address details on the address CRI
    And the user completes the fraud CRI check
    And the user 'KennethDecerqueiraf2f' submits their details on the F2F CRI
    Then the user should see the 'page-face-to-face-handoff' page with heading 'Finish proving your identity at a Post Office'
    When the same user starts a new journey
    Then the user should see the 'page-ipv-pending' page with heading 'You have not finished proving your identity'
