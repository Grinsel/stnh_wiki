# leader.300

- **Type:** Event
- **ID:** `leader.300`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.300](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `leader_events_2.txt`

## Trigger Conditions

The event can only fire if:

- **Has Tier1or2or3 In Council:**
  - TRAIT: Opportunist

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned leader:**
  - **Where:**
    - Is Councilor: **yes**
    - Has trait **Opportunist**
  - **The root scope:**
    - **Every Envoy:**
      - **Where:**
        - **Has Envoy Task:**
          - Task: Improve Relations
        - **The root scope:**
          - **Num Favors:**
            - **Target:** prev.envoy_location_country
            - Value: fewer than 10
      - **Randomly choose one of:**
        - **25:**
          - **The root scope:**
            - **Add Favors:**
              - **Target:** prev.envoy_location_country
              - `value = 1`
            - **Create Message:**
              - Type: MESSAGE FAVOR GAINED TRADITION
              - Localization: Thanks to the skill of our envoys, we have managed to gain a Favor from the $WHO|Y$.
              - `days = 30`
              - **Target:** prev.envoy_location_country.capital_scope
              - **Variable:**
                - Type: Name
                - Localization: WHO
                - Scope: Prev.Envoy Location Country
        - **9975:**
- **For every owned leader:**
  - **Where:**
    - Is Councilor: **yes**
    - Has trait **Ambassador Favor Maker 2**
  - **The root scope:**
    - **Every Envoy:**
      - **Where:**
        - **Has Envoy Task:**
          - Task: Improve Relations
        - **The root scope:**
          - **Num Favors:**
            - **Target:** prev.envoy_location_country
            - Value: fewer than 10
      - **Randomly choose one of:**
        - **50:**
          - **The root scope:**
            - **Add Favors:**
              - **Target:** prev.envoy_location_country
              - `value = 1`
            - **Create Message:**
              - Type: MESSAGE FAVOR GAINED TRADITION
              - Localization: Thanks to the skill of our envoys, we have managed to gain a Favor from the $WHO|Y$.
              - `days = 30`
              - **Target:** prev.envoy_location_country.capital_scope
              - **Variable:**
                - Type: Name
                - Localization: WHO
                - Scope: Prev.Envoy Location Country
        - **9950:**
- **For every owned leader:**
  - **Where:**
    - Is Councilor: **yes**
    - Has trait **Ambassador Favor Maker 2**
  - **The root scope:**
    - **Every Envoy:**
      - **Where:**
        - **Has Envoy Task:**
          - Task: Improve Relations
        - **The root scope:**
          - **Num Favors:**
            - **Target:** prev.envoy_location_country
            - Value: fewer than 10
      - **Randomly choose one of:**
        - **100:**
          - **The root scope:**
            - **Add Favors:**
              - **Target:** prev.envoy_location_country
              - `value = 1`
            - **Create Message:**
              - Type: MESSAGE FAVOR GAINED TRADITION
              - Localization: Thanks to the skill of our envoys, we have managed to gain a Favor from the $WHO|Y$.
              - `days = 30`
              - **Target:** prev.envoy_location_country.capital_scope
              - **Variable:**
                - Type: Name
                - Localization: WHO
                - Scope: Prev.Envoy Location Country
        - **9900:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
