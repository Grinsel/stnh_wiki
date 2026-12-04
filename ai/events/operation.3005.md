# \[fromfrom.GetAdj\] Smear Campaign

- **Type:** Event
- **ID:** `operation.3005`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.3005](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.3005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** \[fromfrom.GetAdj\] Smear Campaign (text key `operation.3005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_bad` ([image](https://www.stnewhorizons.org/pictures/diplomacy_bad.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The word is out; our exaggerated truth about the \[from.target.GetName\] is now working its way through \[smear_campaign_recipient.GetAdj\] diplomatic channels. This insult to the \[smear_campaign_recipient.GetName\] is sure to strain their relationship, and worsen any distrust they may already hold for the \[from.target.GetName\].

**Condition** (this text is used if):

- **The source -> Target:**
  - Is not a Gestalt Consciousness
- **Target "smear campaign recipient":**
  - Country flag *"smear_campaign_insulted"* is set
  - *@root = true*

## Description variant 2 of 4

The word is out; our exaggerated truth about the \[from.target.GetName\] is now working its way through \[smear_campaign_recipient.GetAdj\] diplomatic channels. Our operatives have worked to ensure those in the \[from.target.GetName\] will have a hard time regaining any trust they might have earned.

**Condition** (this text is used if):

- **The source -> Target:**
  - Is not a Gestalt Consciousness
- **Target "smear campaign recipient":**
  - Country flag *"smear_campaign_deceived"* is set
  - *@root = true*

## Description variant 3 of 4

The word is out; our exaggerated truth about the \[from.target.GetName\] is now working its way through \[smear_campaign_recipient.GetAdj\] diplomatic channels.

Our operatives have fabricated evidence that the \[from.target.GetName\] are guilty of espionage against the \[smear_campaign_recipient.GetName\]. We shall see how they respond to such a politically damaging allegation.

**Condition** (this text is used if):

- **The source -> Target:**
  - Is not a Gestalt Consciousness
- **Target "smear campaign recipient":**
  - Country flag *"smear_campaign_espionage"* is set
  - *@root = true*

## Description variant 4 of 4

The word is out; our exaggerated truth about the \[from.target.GetName\] is now working its way through \[smear_campaign_recipient.GetAdj\] diplomatic channels. Any such allegation of attempting to manipulate their gestalt consciousness is bound to cause upset. Our operatives have worked to ensure the sting will be felt for some time yet.

**Condition** (this text is used if):

- **The source -> Target:**
  - Is a Gestalt Consciousness

## Trigger Conditions

The event can only fire if:

- Target "smear campaign recipient" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"operation"*
- Remember this as target *"smear_campaign_instigator"*
- **Target "smear campaign recipient":**
  - **Depending on:**
    - Trigger: Has Country Flag
    - `smear_campaign_insulted = true`
    - **@Root:**
      - Remove Smear Campaign Flags Insulted: **yes**
    - `smear_campaign_deceived = true`
    - **@Root:**
      - Remove Smear Campaign Flags Deceived: **yes**
    - `smear_campaign_espionage = true`
    - **@Root:**
      - Remove Smear Campaign Flags Espionage: **yes**
- **The source -> Target:**
  - Remember this as target *"smear_campaign_target"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source -> Spynetwork:**
  - -20 Add Spy Network Level
- ***Behind the scenes:***
  - **Target "smear campaign recipient":**
    - **Depending on:**
      - Trigger: Has Country Flag
      - `smear_campaign_espionage = true`
      - **@Root:**
        - **If the following is true:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.7
        - **Then do:**
          - Trigger event [operation.3010](https://www.stnewhorizons.org/ai/events/operation.3010.md) after 1 days
        - **Otherwise:**
          - **The source -> Target:**
            - Remember this as target *"hostile_infiltration_country"*
          - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md) after 1 days
          - Remove country flag *"smear_campaign_espionage"*
          - *@root = true*
      - `smear_campaign_insulted = true`
      - **@Root:**
        - **If the following is true:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.5
        - **Then do:**
          - Trigger event [operation.3011](https://www.stnewhorizons.org/ai/events/operation.3011.md) after 1 days
        - **Otherwise:**
          - **The source -> Target:**
            - Remember this as target *"scandalous_insult_country"*
          - Trigger event [envoy_events.100](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) after 1 days
          - Remove country flag *"smear_campaign_insulted"*
          - *@root = true*
      - `smear_campaign_deceived = true`
      - **@Root:**
        - **If the following is true:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.6
        - **Then do:**
          - Trigger event [operation.3012](https://www.stnewhorizons.org/ai/events/operation.3012.md) after 1 days
        - **Otherwise:**
          - **If the following is true:**
            - Has Active Spynetwork: **yes**
          - **Then do:**
            - **The source -> Target:**
              - Remember this as target *"insidious_plot_country"*
            - Trigger event [espionage.1080](https://www.stnewhorizons.org/ai/events/espionage.1080.md) after 1 days
          - **Otherwise:**
            - **The source -> Target:**
              - Remember this as target *"hostile_infiltration_country"*
            - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md) after 1 days
            - Remove country flag *"smear_campaign_deceived"*
            - *@root = true*
  - **If the following is true:**
    - **The owner:**
      - **Not:** Country flag *"operation_complete_smear_campaign"* is set
  - **Then do:**
    - **The owner:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"operation_complete_smear_campaign"*
- Destroy Espionage Operation: From

### Triggers events

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) (`envoy_events.100`)
- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md)
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3010.md) (`operation.3010`)
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3011.md) (`operation.3011`)
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3012.md) (`operation.3012`)

### Flags set

`operation_complete_smear_campaign`

## Triggers (6)

Events this event fires:

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) (`envoy_events.100`) - from option 1
- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - from option 1
- [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md) - from option 1
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3010.md) (`operation.3010`) - from option 1
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3011.md) (`operation.3011`) - from option 1
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3012.md) (`operation.3012`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`) <- **this event**
- depth 1: [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) (`envoy_events.100`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 1: [`espionage.1080`](https://www.stnewhorizons.org/ai/events/espionage.1080.md)
- depth 1: [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3010.md) (`operation.3010`)
- depth 1: [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3011.md) (`operation.3011`)
- depth 1: [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3012.md) (`operation.3012`)
- depth 2: [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) (`envoy_events.101`)
- depth 2: [No Longer Covert](https://www.stnewhorizons.org/ai/events/espionage.1071.md) (`espionage.1071`)
- depth 2: [Allegations of Espionage](https://www.stnewhorizons.org/ai/events/espionage.1072.md) (`espionage.1072`)
- depth 2: [Extorted for Espionage](https://www.stnewhorizons.org/ai/events/espionage.1073.md) (`espionage.1073`)
- depth 2: [Insidious Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1081.md) (`espionage.1081`)
- depth 2: [Suspect Plot Uncovered](https://www.stnewhorizons.org/ai/events/espionage.1082.md) (`espionage.1082`)
- depth 2: [Smear Campaign Exposed](https://www.stnewhorizons.org/ai/events/operation.3020.md) (`operation.3020`)
- depth 2: [Implicated in a Plot](https://www.stnewhorizons.org/ai/events/espionage.1085.md) (`espionage.1085`)
- depth 2: [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`)
- depth 2: [Operative Defects](https://www.stnewhorizons.org/ai/events/operation.5045.md) (`operation.5045`)
- depth 2: [Grisly Countermeasures](https://www.stnewhorizons.org/ai/events/operation.5050.md) (`operation.5050`)
- depth 3: [Successful Cover-Up](https://www.stnewhorizons.org/ai/events/operation.5036.md) (`operation.5036`)
- depth 3: [Operation Exposed](https://www.stnewhorizons.org/ai/events/operation.5037.md) (`operation.5037`)

## Flags set by this event

`operation_complete_smear_campaign`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
