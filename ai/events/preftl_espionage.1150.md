# preftl_espionage.1150

- **Type:** Event
- **ID:** `preftl_espionage.1150`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1150](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a regular empire
- Is player-controlled
- Has Spynetwork: **yes**
- **Any Spynetwork:**
  - **The owner:**
    - Is the same as The root scope
  - Is Spynetwork Level: more than 0
  - **Target:**
    - Country type is **Primitive**
    - Is Pre Industrial: **yes**
    - **None of these:**
      - **Is Broken Shackles Pre Ftl To Scope:**
        - SCOPE: Root
      - Has authority type **Hive Mind**
      - **The capital planet:**
        - Has building **Great Pyramid**
- **None of these:**
  - Country flag *"ongoing_preftl_espionage_chain"* is set
  - Country flag *"great_pyramid_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - Is Spynetwork Level: more than 0
    - **Target:**
      - Country type is **Primitive**
      - Is Pre Industrial: **yes**
      - **None of these:**
        - **Is Broken Shackles Pre Ftl To Scope:**
          - SCOPE: Root
        - Has authority type **Hive Mind**
        - **The capital planet:**
          - Has building **Great Pyramid**
  - **Target:**
    - **The capital planet:**
      - Build: **Great Pyramid**
      - Remember this as target *"great_pyramid_planet"*
    - Remember this as target *"great_pyramid_country"*
  - Remember this as target *"great_pyramid_spynetwork"*
- Set country flag *"great_pyramid_chain"*
- Trigger event [preftl_espionage.1155](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md)

## Triggers (1)

Events this event fires:

- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md) <- **this event**
- depth 1: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`)
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`)
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) (`preftl_espionage.1165`)

## Flags set by this event

`great_pyramid_chain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
