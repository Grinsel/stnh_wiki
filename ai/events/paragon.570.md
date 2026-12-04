# Servitude in Death

- **Type:** Event
- **ID:** `paragon.570`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.570](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.570)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** Servitude in Death (text key `paragon.570.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit_2` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit_2.webp))
- **Source file:** `paragon_events.txt`

## Description

\[From.GetTitle\] \[From.GetName\] has broken down after \[From.GetYearsOfService\] of reliable service. Our scientists have backed up their files to preserve important data.

An intelligent hologram based on \[From.GetName\] has been installed in our ship systems to serve as a virtual advisor. They will continue to aid in our mission.

## Options (1)

1. Death is no longer an obstacle.

## Option 1 of 1: Death is no longer an obstacle.

Button text key: `paragon.570.a`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

### Effects

- Apply modifier **"Virtual Advisor"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Servitude in Death](https://www.stnewhorizons.org/ai/events/paragon.570.md) (`paragon.570`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
