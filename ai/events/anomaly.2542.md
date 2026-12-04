# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2542`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2542](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2542)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

\[Owner.GetScientistCapital\] \[Root.GetLeaderName\] has managed to partially translate the alien mural discovered on \[From.From.GetName\]. The text contains a staggering amount of data, and the mural evidently serves as some sort of low-tech library. It describes, in broad terms, the collected technological knowledge of an alien civilization that dominated this region of the galaxy some 80 million years ago.

A lot of it is already known to us, but the data does contain several promising leads for technologies we had yet to consider. There is enough data here to keep our scientists busy for decades, but we will need an orbital research facility to continue the translation efforts.

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `INTRIGUING`

### Effects

- ***Behind the scenes:***
  - **FROMFROM:**
    - Apply modifier **"Alien Mural"** for -1 days
- **FROMFROM:**
  - Add deposit: **Ancient Ruins**
  - Add deposit: **Ancient Wreckage**
  - Add deposit: **Anomalous Readings**
- **The leader:**
  - +200 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
