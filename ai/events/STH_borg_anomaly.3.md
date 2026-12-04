# Acidic Flora

- **Type:** Event
- **ID:** `STH_borg_anomaly.3`
- **Listed in:** [Events > STH_borg_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-borg-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_anomaly&selectedEvent=STH_borg_anomaly.3](https://www.stnewhorizons.org/events.html?namespace=STH_borg_anomaly&selectedEvent=STH_borg_anomaly.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_anomaly` (faction: borg, category: anomaly, 3 events)
- **Title:** Acidic Flora (text key `STH_borg_anomaly.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_deadBorgJungle` ([image](https://www.stnewhorizons.org/pictures/deadBorgJungle.webp))
- **Source file:** `STH_anomaly_borg_variants.txt`

## Description

It appears that some of \[From.GetName\]'s flora has developed effective defense mechanisms through natural selection. Numerous trees and fungi exude spores that act like a powerful acidic on non-plant organisms.

Leadership node \[Root.GetLeaderName\] successfully determined a countermeasure to the more damaging strands of these spores, making the planet's forests less corrosive to organic tissues, however not before several drones were irreparably damaged.

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

**Tooltip:** *Adds the Acid Jungles modifier to \[From.GetName\]: Noxious Swamp +3 +2 -10 to replace drones* (key `STH_borg_anomaly.3.tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Acid Jungles"** for -1 days
    - Add deposit: **Noxious Swamp**
    - Add deposit: **Noxious Swamp**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
