# A Ledger of Survivors

- **Type:** Event
- **ID:** `STH_lembatta_dig.2`
- **Listed in:** [Events > STH_lembatta_dig](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta-dig.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.2](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta_dig` (faction: generic, category: misc, 6 events)
- **Title:** A Ledger of Survivors (text key `STH_lembatta_dig.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_dig_site_events.txt`

## Description

The recovered records show that the Acheron survivors did not merely flee the radiation lanes. They organized an evacuation network, guiding damaged craft toward the Sable Moon while deciding which of their discoveries could safely be carried onward. Their caution preserved evidence that would otherwise have been lost.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Reconstruct the evacuation record.

## Option 1 of 1: Reconstruct the evacuation record.

Button text key: `STH_lembatta_dig.2.a`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
