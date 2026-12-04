# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.27`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.27](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:theChase2Target`
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

The data found within the archive detailing potentially where our races originated from has been shared freely, improving our reputation substantially amongst our peers.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `sth_chase_dig_site.27.a`

### Effects

- **Large Scaling Research Reward:**
  - Research Type: Society Research
- **Every Playable Country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
  - Apply opinion modifier *"the_chase_shared_info"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.25.md) (`sth_chase_dig_site.25`) - via option 2 "We should share this data freely."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.25.md) (`sth_chase_dig_site.25`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.25.md) (`sth_chase_dig_site.25`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.26.md) (`sth_chase_dig_site.26`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.27.md) (`sth_chase_dig_site.27`) <- **this event**
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.28.md) (`sth_chase_dig_site.28`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.29.md) (`sth_chase_dig_site.29`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
