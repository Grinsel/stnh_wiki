# Tunnel Collapse

- **Type:** Event
- **ID:** `STH_archaeology_events.4`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.4](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Tunnel Collapse (text key `STH_archaeology_events.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] has heroically saved the lives of dozens of crew following collapse of a portion of the tunnel network near the excavation site on \[From.Planet.GetName\], but severely injured \[Root.Leader.GetHerHim\]self in the process. The \[Root.Owner.GetCaptainTitle\] was maimed by falling debris while trying to keep a series of structural integrity generators online long enough for the crew to escape.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_archaeology_events.4.a`

### Effects

- **The leader:**
  - Gain trait: **Maimed**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
