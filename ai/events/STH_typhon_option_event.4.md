# STH_typhon_option_event.4

- **Type:** Event
- **ID:** `STH_typhon_option_event.4`
- **Listed in:** [Events > STH_typhon_option_event](https://www.stnewhorizons.org/ai/events/groups/sth-typhon-option-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_typhon_option_event&selectedEvent=STH_typhon_option_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_typhon_option_event&selectedEvent=STH_typhon_option_event.4)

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
    - Country flag *"breen_confederacy"* is set
    - Is AI-controlled
  - End Rivalry: Event Target:Tholian Assembly
  - End Rivalry: Event Target:Tzenkethi Coalition
  - End Rivalry: Event Target:Romulan Star Empire
  - End Rivalry: Event Target:Gorn Empire
  - End Rivalry: Event Target:KinshayaHolyOrder
- **Pick a random country:**
  - **Where:**
    - Country flag *"tzenkethi_coalition"* is set
    - Is AI-controlled
  - End Rivalry: Event Target:Tholian Assembly
  - End Rivalry: Event Target:Breen Confederacy
  - End Rivalry: Event Target:Romulan Star Empire
  - End Rivalry: Event Target:Gorn Empire
  - End Rivalry: Event Target:KinshayaHolyOrder
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
    - Is AI-controlled
  - End Rivalry: Event Target:Tholian Assembly
  - End Rivalry: Event Target:Tzenkethi Coalition
  - End Rivalry: Event Target:Breen Confederacy
  - End Rivalry: Event Target:Gorn Empire
  - End Rivalry: Event Target:KinshayaHolyOrder
- **Pick a random country:**
  - **Where:**
    - Country flag *"gorn_empire"* is set
    - Is AI-controlled
  - End Rivalry: Event Target:Tholian Assembly
  - End Rivalry: Event Target:Tzenkethi Coalition
  - End Rivalry: Event Target:Breen Confederacy
  - End Rivalry: Event Target:Romulan Star Empire
  - End Rivalry: Event Target:KinshayaHolyOrder
- **Pick a random country:**
  - **Where:**
    - Country flag *"kinshaya_holy_order"* is set
    - Is AI-controlled
  - End Rivalry: Event Target:Tholian Assembly
  - End Rivalry: Event Target:Tzenkethi Coalition
  - End Rivalry: Event Target:Breen Confederacy
  - End Rivalry: Event Target:Gorn Empire
  - End Rivalry: Event Target:Romulan Star Empire

## Triggered By (1)

Events that fire this event:

- [`STH_typhon_option_event.3`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.3.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_typhon_option_event.3`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_typhon_option_event.3`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.3.md)
- depth 1: [`STH_typhon_option_event.4`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.4.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
