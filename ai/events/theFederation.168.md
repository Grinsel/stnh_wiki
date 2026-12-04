# theFederation.168

- **Type:** Event
- **ID:** `theFederation.168`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.168](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.168)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Neutral Zone**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"neutralZoneFor:@Prev"* is set
  - Remember this as target *"countryA"*
- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"neutralZoneFor:@Prev"* is set
    - **Not all of these:**
      - Target "countryA" exists
      - Is the same as Target "countryA"
  - Remember this as target *"countryB"*
- **If the following is true:**
  - Target "countryA" exists
  - **Not:** Target "countryB" exists
- **Then do:**
  - **Every System Within Border:**
    - **Where:**
      - Star flag *"neutralFrom:@event_target:countryA"* is set
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "countryA"
  - Destroy country: yes
- **If the following is true:**
  - **Not:** Target "countryA" exists
  - **Not:** Target "countryB" exists
- **Then do:**
  - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [`theFederation.167`](https://www.stnewhorizons.org/ai/events/theFederation.167.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`theFederation.167`](https://www.stnewhorizons.org/ai/events/theFederation.167.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`theFederation.167`](https://www.stnewhorizons.org/ai/events/theFederation.167.md)
- depth 1: [`theFederation.168`](https://www.stnewhorizons.org/ai/events/theFederation.168.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
