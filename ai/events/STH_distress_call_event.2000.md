# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2000`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2000](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_romulanScoutShip` ([image](https://www.stnewhorizons.org/pictures/romulanScoutShip.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Arriving at \[From.GetName\], the source of the distress call appears to be the aperture of a small wormhole.

Attempts by the \[Root.GetFleetName\] to make contact with the originating vessel are hampered by extreme verteron interference. Worse, the wormhole itself is under half a metre in diameter, preventing even a shuttle from traversing it to its indeterminable exit point.

Wormhole experts aboard the \[Root.GetFleetName\] believe a polarised verteron beam might be configurable in such a way as to allow the wormhole to be stabilized enough to initiate communications, but cannot guarantee that the technique will be perfected before the wormhole dissipates.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"distressLocation"*
- **Create Ambient Object:**
  - Type: Micro Wormhole
  - Location: Event Target:DistressLocation
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: EyeOfTheNeedleWormhole
  - Remember this globally as target *"eyeOfTheNeedleWormhole"*
- Set global flag *"eyeOfTheNeedleAnomaly"*

## Options (1)

1. Study the wormhole.

## Option 1 of 1: Study the wormhole.

Button text key: `STH_distress_call_event.2000.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Eye of the Needle
    - Owner: This
    - Location: Event Target:EyeOfTheNeedleWormhole

## Flags set by this event

`eyeOfTheNeedleAnomaly`, `eyeOfTheNeedleWormhole`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
