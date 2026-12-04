# The Orb of the Emissary

- **Type:** Event
- **ID:** `STH_site_bajoran_orbs.6`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.6](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.6)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Orb of the Emissary (text key `STH_site_bajoran_orbs.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_orb_of_emissary_2` ([image](https://www.stnewhorizons.org/pictures/orb_of_emissary_2.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

With a gasp of triumph \[Leader.GetName\] holds aloft a boxed Bajoran Orb.. the Orb of the Emissary has been found.

With that \[Leader.GetName\] seems to return to normal with their role complete... for now.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. The Orb has been rediscovered.

## Option 1 of 1: The Orb has been rediscovered.

Button text key: `STH_site_bajoran_orbs.6.a`

### Effects

- **The leader:**
  - +230 Add Experience
  - **If the following is true:**
    - **Not:** Has trait **Emissary of the Prophets**
  - **Then do:**
    - Gain trait: **Emissary of the Prophets**
- **The owner:**
  - Add Relic: Orb of the Emissary
  - Trigger event [STH_site_bajoran_orbs.7](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.7.md) after 4 days
- **The source -> The planet:**
  - Add deposit: **Bajoran Temple**
  - **Create Pop Group:**
    - Species: Event Target:BajoranSpecies

### Triggers events

- [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.7.md) (`STH_site_bajoran_orbs.7`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.7.md) (`STH_site_bajoran_orbs.7`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.6.md) (`STH_site_bajoran_orbs.6`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.6.md) (`STH_site_bajoran_orbs.6`) <- **this event**
- depth 1: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.7.md) (`STH_site_bajoran_orbs.7`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
