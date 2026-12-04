# Interphase Cloaking

- **Type:** Event
- **ID:** `STH_dangerous_technology.21`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.21](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Interphase Cloaking (text key `STH_dangerous_technology.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

The \[Root.GetName\] has been outfitted with the experimental interphase cloaking device, and is going to attempt to phase through a solid object. Sensor buoys will track and examine all aspects of the cloak to ensure it works correctly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"distressinterphaseLocation"*
- **Create Ambient Object:**
  - Type: Interphase Cloak Test Site
  - Location: Event Target:DistressinterphaseLocation
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Interphase Location
  - Remember this globally as target *"interphaseLocation"*

## Options (1)

1. Proceed.

## Option 1 of 1: Proceed.

Button text key: `STH_dangerous_technology.21.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Interphase Cloaking Test
    - Owner: This
    - Location: Event Target:InterphaseLocation

## Flags set by this event

`interphase_location`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
