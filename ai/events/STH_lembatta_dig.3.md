# The Last Safe Cache

- **Type:** Event
- **ID:** `STH_lembatta_dig.3`
- **Listed in:** [Events > STH_lembatta_dig](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta-dig.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.3](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta_dig` (faction: generic, category: misc, 6 events)
- **Title:** The Last Safe Cache (text key `STH_lembatta_dig.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_dig_site_events.txt`

## Description

At the archive's heart is a final engineering register. It identifies buried stores of field equipment, deliberately abandoned rather than risk transporting contaminated material through the Veil. The equipment is now inert, but its recovery completes a more personal record of the people who made Lembatta's quarantine possible.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Preserve the Acheron legacy.

## Option 1 of 1: Preserve the Acheron legacy.

Button text key: `STH_lembatta_dig.3.a`

### Effects

- **The owner:**
  - Set country flag *"lembatta_sable_moon_digsite_complete"*
  - Medium Artifacts Reward: **yes**
- **The source -> The planet:**
  - Add deposit: **Acheron Field Cache**

### Flags set

`lembatta_sable_moon_digsite_complete`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Flags set by this event

`lembatta_sable_moon_digsite_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
