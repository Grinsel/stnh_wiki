# STH_tng.22

- **Type:** Event
- **ID:** `STH_tng.22`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.22](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is at war with The root scope
  - Remember this as target *"enemyCountry"*
  - **For every country:**
    - **Where:**
      - Country flag *"tngNeutralZoneFor:@Root"* is set
      - Country flag *"tngNeutralZoneFor:@event_target:enemyCountry"* is set
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"tngNzFrom:@Root"* is set
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Root
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"tngNzFrom:@event_target:enemyCountry"* is set
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "enemyCountry"
    - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
