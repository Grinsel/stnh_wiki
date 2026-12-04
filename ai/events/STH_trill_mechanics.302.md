# STH_trill_mechanics.302

- **Type:** Event
- **ID:** `STH_trill_mechanics.302`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.302](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.302)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - Has trait **Joined Trill**
  - **None of the following:**
    - **The species:**
      - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned leader:**
  - **Where:**
    - Has trait **Joined Trill**
    - **None of the following:**
      - **The species:**
        - Species class is **Humanoid**
  - Lose trait: **Joined Trill**
  - Remove leader flag *"trill_host_joined"*
  - Remove leader flag *"symbiont_host_joined"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
