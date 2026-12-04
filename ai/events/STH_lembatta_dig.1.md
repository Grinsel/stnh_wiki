# The Field Archive

- **Type:** Event
- **ID:** `STH_lembatta_dig.1`
- **Listed in:** [Events > STH_lembatta_dig](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta-dig.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.1](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta_dig` (faction: generic, category: misc, 6 events)
- **Title:** The Field Archive (text key `STH_lembatta_dig.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_dig_site_events.txt`

## Description

The sensor core recovered from the Sable Moon contains more than navigational data. Beneath its outer shell is a protected Acheron field archive, sealed when the survivors abandoned the shelters. The archive's first logs are fragmented, but they may explain how the team endured long enough to construct the Ashen Veil.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Open the sealed archive.

## Option 1 of 1: Open the sealed archive.

Button text key: `STH_lembatta_dig.1.a`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
