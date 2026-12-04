# Klingons call for aid

- **Type:** Event
- **ID:** `STH_klingon_story.2004`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2004](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Klingons call for aid (text key `STH_klingon_story.2004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] the Klingon Empire has called for aid in defending the Khitomer system from attack, it is rare that the Empire seeks help from outsiders, so the situation must be dire. A fleet and one of our finest leaders must be sent to the system at once.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"khitomer_attack_rescuer"* is set
  - Remember this as target *"rescueCountry_borders"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - Remember this as target *"khitomer_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer V
  - Remember this as target *"khitomer_system"*
- **Target "klingon empire":**
  - **Set Closed Borders:**
    - Who: Event Target:RescueCountry Borders
    - Status: **no**
    - +5 Forced

## Options (1)

1. Dispatch the fleet.

## Option 1 of 1: Dispatch the fleet.

Button text key: `STH_klingon_story.2004.a`

### Effects

- **Enable special project:**
  - Name: Investigate the Khitomer System
  - Owner: Root
  - Location: Event Target:Khitomer System

## Triggered By (1)

Events that fire this event:

- [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`) - via option 1 "Accept the offer."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) (`STH_klingon_story.2002`)
- depth 2: [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`)
- depth 3: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`) <- **this event**
- depth 3: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)
- depth 4: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2005.md) (`STH_klingon_story.2005`)
- depth 5: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
