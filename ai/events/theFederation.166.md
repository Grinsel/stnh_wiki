# theFederation.166

- **Type:** Event
- **ID:** `theFederation.166`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.166](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.166)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is at war with The root scope
  - Remember this as target *"enemyCountry"*
  - **For every country:**
    - **Where:**
      - Country flag *"neutralZoneFor:@Root"* is set
      - Country flag *"neutralZoneFor:@event_target:enemyCountry"* is set
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"neutralFrom:@Root"* is set
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Root
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"neutralFrom:@event_target:enemyCountry"* is set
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
