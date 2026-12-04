# Voices From the Past

- **Type:** Event
- **ID:** `anomaly.110`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.110](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.110)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Voices From the Past (text key `anomaly.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

In an abandoned fortress on the surface of \[From.GetName\], evidently the stronghold of some long-dead race of \[Owner.GetPreFTLLowerPlural\], a golden disc rests on a pedestal beneath a thick covering of spore-dust.

First designated to be stowed away as an alien artifact of minor, possibly xeno-religious significance, an archival computer soon identifies it as the golden phonograph record originally launched with the Voyager probe.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"found_voyager"*

## Options (1)

1. Play it back. Now.

## Option 1 of 1: Play it back. Now.

Button text key: `anomaly.110.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Flags set by this event

`found_voyager`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
