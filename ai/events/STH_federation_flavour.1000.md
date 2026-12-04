# STH_federation_flavour.1000

- **Type:** Event
- **ID:** `STH_federation_flavour.1000`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.1000](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.1000)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Current Stage: Cultural Integration Phase.
- **Then do:**
  - **The owner:**
    - **Fire On Action:**
      - On Action: On Ufp Membership 1 Event
      - **Scopes:**
        - From: Root.Target
        - Fromfrom: Root
  - Reroll Random: **yes**
- **If the following is true:**
  - Current Stage: Military and Planetary Integration.
- **Then do:**
  - **The owner:**
    - **Fire On Action:**
      - On Action: On Ufp Membership 2 Event
      - **Scopes:**
        - From: Root.Target
        - Fromfrom: Root
  - Reroll Random: **yes**
- **If the following is true:**
  - Current Stage: Finalising the details.
- **Then do:**
  - **The owner:**
    - **Fire On Action:**
      - On Action: On Ufp Membership 3 Event
      - **Scopes:**
        - From: Root.Target
        - Fromfrom: Root
  - Reroll Random: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
