# Praxis Mining Operations

- **Type:** Event
- **ID:** `STH_klingon_flavour.7`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.7](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Praxis Mining Operations (text key `STH_klingon_flavour.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_praxis2` ([image](https://www.stnewhorizons.org/pictures/praxis2.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

Disaster!

Praxis has exploded. Years of overmining had left the moon's core unstable until at last an accident in an industrial fusion reactor caused a cascade reaction, destroying all facilities on the surface.

Praxis is broken, and debris rains down on Qo'nos. The damage from this cataclysm could take generations to undo...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: QonosSystemPraxis
  - Remember this as target *"qonosSystemPraxis"*
- Set country flag *"qonosSystemPraxisDestroyed"*
- **Target "qonosSystemPraxis":**
  - **Create Ambient Object:**
    - Type: Explosion Particle Object
    - Location: This
    - +10 Duration
    - Use 3d Location: **yes**
    - **Entity Offset:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Angle:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Height:**
      - `min = 0`
      - `max = 0`
    - Entity Scale To Size: **yes**
    - +100 Scale
  - Change Pc: Broken Planet

## Options (1)

1. This is terrible!

## Option 1 of 1: This is terrible!

Button text key: `STH_klingon_flavour.7.a`

### Effects

- **The root scope -> The capital planet:**
  - Apply modifier **"Praxis Debris"** for 36000 days

## Triggered By (2)

Events that fire this event:

- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`) - via option 1 "Intensify mining operations."
- [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md)
- depth 1: [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) (`STH_klingon_flavour.7`) <- **this event**
- depth 2: [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`)

## Flags set by this event

`qonosSystemPraxisDestroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
