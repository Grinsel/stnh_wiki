# Chroniton Radiation Exposure

- **Type:** Event
- **ID:** `STH_archaeology_events.141`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.141](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.141)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Chroniton Radiation Exposure (text key `STH_archaeology_events.141.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

A substantial number of crew have been killed by exposure to chroniton radiation while attempting to gain access to the vessel buried on \[From.Planet.GetName\].

Initial investigations suggest the chroniton radiation inoculations provided to the crew were in fact tachyon radiation inoculations, created following a failure in the medical replication suite.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_archaeology_events.141.a`

### Effects

- **The owner:**
  - Moderate Crew Cost: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
