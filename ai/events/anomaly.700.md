# Wildcat Miners

- **Type:** Event
- **ID:** `anomaly.700`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.700](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.700)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Wildcat Miners (text key `anomaly.700.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_outpost` ([image](https://www.stnewhorizons.org/pictures/outpost.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

A group of wildcat miners from \[Root.Owner.Capital.GetName\] have already established an unauthorized mining operation on \[From.GetName\]. The miners have been taken into custody, and we have seized control of their illegal station.

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- **FROM:**
  - **Create Mining Station:**
    - Owner: ROOT.Owner
- **The owner:**
  - **Give Specimen:**
    - Key: Decayed Satellite
    - Origin: A group of wildcat miners from \[Root.Owner.Capital.GetName\] have already established an unauthorized mining operation on \[From.GetName\]. The miners have been taken into custody, and we have seized control of their illegal station.

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
