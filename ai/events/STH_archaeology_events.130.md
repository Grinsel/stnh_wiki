# Buried Starship

- **Type:** Event
- **ID:** `STH_archaeology_events.130`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.130](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.130)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Buried Starship (text key `STH_archaeology_events.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shipTug` ([image](https://www.stnewhorizons.org/pictures/shipTug.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

The vessel from the future has been completely unearthed from the kilometres of rock it was buried under on \[From.Planet.GetName\], and using the \[Root.GetName\]'s \[Root.Owner.GetTractorBeam\] soon sees it raised into low orbit.

As the ship enters warp alongside a number of tug vessels, \[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] reads the only log entry to be even partially recovered.

\---s log, stardate---. We have detected a te---ral --ortion in the ----- manifold. We are --- but --- must ---andon ship.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. This vessel is a relic that we must study!

## Option 1 of 1: This vessel is a relic that we must study!

Button text key: `STH_archaeology_events.130.a`

### Effects

- **The owner:**
  - Add Relic: Relic Out of Time

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
