# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.16`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.16](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:theChase2Target`
- **Picture:** `sth_GFX_evt_theSwordOfKahless2` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless2.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

The data from the dig site has been extrapolated and it appears that millions of years ago, the area of space which the signal pointed to was hit by a large shower of comets which could have potentially destroyed the worlds within the system and left them shattered. An investigation of the system has located a fragment that is large enough to contain another ancient facility.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ordered Planet Within Border:**
  - **Where:**
    - Planet class is **Class D (Geomorteus)** OR Planet class is **Class C (Geoinactive)**
    - **Not:** Has Carrier Flag: TheChase1Target
  - Remember this as target *"theChase2Target"*
  - Set Carrier Flag: TheChase2Target

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: TheChase2Target
  - Create Archaeological Site: The Chase

## Triggered By (1)

Events that fire this event:

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.15.md) (`sth_chase_dig_site.15`) - via option 1 "Transmit data."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.15.md) (`sth_chase_dig_site.15`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.15.md) (`sth_chase_dig_site.15`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.16.md) (`sth_chase_dig_site.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
