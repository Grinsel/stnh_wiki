# sth_pulse.2001

- **Type:** Event
- **ID:** `sth_pulse.2001`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2001](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 125
- Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Playable Country:**
  - **Where:**
    - Is Major Country: OR Country flag *"significant_power"* is set OR Is Medium Country:
  - Remove modifier **"STNH Lore Map"**
  - Apply modifier **"STNH Lore Map"** for mult: trigger:num_sectors

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
