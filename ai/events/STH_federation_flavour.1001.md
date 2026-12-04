# STH_federation_flavour.1001

- **Type:** Event
- **ID:** `STH_federation_flavour.1001`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.1001](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.1001)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Are Story Events Allowed: **yes**
  - **Not:** Country flag *"situation_federation_membership_event_cooldown"* is set
- Current Stage: Military and Planetary Integration.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Fire On Action:**
    - On Action: On Ufp Membership 1 Event
    - **Scopes:**
      - From: Root.Target
      - Fromfrom: Root
- Reroll Random: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
