# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.6`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.6](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:theChase1Target`
- **Picture:** `sth_GFX_evt_theSwordOfKahless2` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless2.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

Our scientists have collated the genetic information gathered from the first archaeological site and has determined that the next site is located on \[theChase1Target.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - The owner exists
    - Is a colony
  - Remember this as target *"theChase1Target"*
  - **The planet:**
    - Set Carrier Flag: TheChase1Target

## Options (1)

1. Dispatch a team quickly.

## Option 1 of 1: Dispatch a team quickly.

Button text key: `sth_chase_dig_site.6.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: TheChase1Target
  - Create Archaeological Site: The Chase

## Triggered By (1)

Events that fire this event:

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.5.md) (`sth_chase_dig_site.5`) - via option 1 "Take research for self.", option 2 "Share research freely.", option 3 "Open fire and get a head start."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.5.md) (`sth_chase_dig_site.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.5.md) (`sth_chase_dig_site.5`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
