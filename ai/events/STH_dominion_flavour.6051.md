# STH_dominion_flavour.6051

- **Type:** Event
- **ID:** `STH_dominion_flavour.6051`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6051](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6051)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Current Situation Approach: Take no additional actions

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Randomly choose one of:**
    - **75:**
    - **25:**
      - **Random Owned Pop Group:**
        - **Where:**
          - Species class is **Gene-Engineered**
          - Has trait **Ketracel-White Addiction**
        - **The owner:**
          - Tiny Fixed Ketracel White Reward: **yes**
        - **The planet:**
          - Remember this as target *"jemhadar_dead_planet"*
        - Kill Single Pop: **yes**
      - **Create Message:**
        - Type: MESSAGE TYPE JEMHADAR KW SHORTAGE
        - Localization: We have received reports that a squadron of Jem'Hadar on $PLANET|Y$, suffering White Withdrawal, have been killed whilst trying to steal our limited Ketracel White supplies.
        - `days = 15`
        - **Target:** event_target:the_dominion
        - **Variable:**
          - Type: Name
          - Localization: planet
          - Scope: Event Target:Jemhadar Dead Planet

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
