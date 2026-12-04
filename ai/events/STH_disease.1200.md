# \[FromFrom.GetPlagueName\] outbreak ends on \[FromFrom.Planet.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1200`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1200](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1200)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[FromFrom.GetPlagueName\] outbreak ends on \[FromFrom.Planet.GetName\] (text key `STH_disease.1200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

The efforts of the \[Root.GetFleetName\] and \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] have prevented the outbreak of \[FromFrom.GetPlagueName\] from spreading further.

Better still, a cure to the particular strain of \[FromFrom.GetPlagueName\] affecting the colony was discovered in time to save the lives of those infected.

The outbreak has officially been declared over.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_disease.1200.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Every Owned Pop Group:**
      - Remove Plagues: **yes**
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 18`
    - `min = 250`
    - `max = 1500`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
