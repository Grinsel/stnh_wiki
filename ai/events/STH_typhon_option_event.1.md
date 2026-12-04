# STH_typhon_option_event.1

- **Type:** Event
- **ID:** `STH_typhon_option_event.1`
- **Listed in:** [Events > STH_typhon_option_event](https://www.stnewhorizons.org/ai/events/groups/sth-typhon-option-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_typhon_option_event&selectedEvent=STH_typhon_option_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_typhon_option_event&selectedEvent=STH_typhon_option_event.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_typhon_option_event` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_typhon_pact_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Set country flag *"typhon_option_enabled_rom"*
  - Establish Communications: Event Target:Breen Confederacy
  - Establish Communications: Event Target:Tzenkethi Coalition
  - Establish Communications: Event Target:Tholian Assembly
  - Establish Communications: Event Target:Gorn Empire
  - Establish Communications: Event Target:KinshayaHolyOrder
  - **Add Intel Report:**
    - Category: Diplomacy
    - +3 Level
    - `days = -1`
    - Who: Event Target:Breen Confederacy
  - **Add Intel Report:**
    - Category: Diplomacy
    - +3 Level
    - `days = -1`
    - Who: Event Target:Tzenkethi Coalition
  - **Add Intel Report:**
    - Category: Diplomacy
    - +3 Level
    - `days = -1`
    - Who: Event Target:Tholian Assembly
  - **Add Intel Report:**
    - Category: Diplomacy
    - +3 Level
    - `days = -1`
    - Who: Event Target:Gorn Empire
  - **Add Intel Report:**
    - Category: Diplomacy
    - +3 Level
    - `days = -1`
    - Who: Event Target:KinshayaHolyOrder
  - End Rivalry: Event Target:Breen Confederacy
  - End Rivalry: Event Target:Tzenkethi Coalition
  - End Rivalry: Event Target:Tholian Assembly
  - End Rivalry: Event Target:Gorn Empire
  - End Rivalry: Event Target:KinshayaHolyOrder
  - Trigger event [STH_typhon_option_event.2](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.2.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"tholian_assembly"* is set
  - Set country flag *"ap_typhon_option_enabled"*
  - *Log: "STH_typhon_option_event.1 Romulan"*

## Triggers (1)

Events this event fires:

- [`STH_typhon_option_event.2`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.2.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_typhon_option_event.1`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_typhon_option_event.1`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.1.md) <- **this event**
- depth 1: [`STH_typhon_option_event.2`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.2.md)

## Flags set by this event

`ap_typhon_option_enabled`, `typhon_option_enabled_rom`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
