# Sins of a Sun

- **Type:** Event
- **ID:** `anomaly.4040`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4040](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4040)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Sins of a Sun (text key `anomaly.4040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The ionizing radiation on \[From.GetName\] is off the charts. The \[From.GetPlanetMoon\] seems to either have been bombarded with nuclear warheads quite recently or been exposed to a concentrated beam of cosmic rays, perhaps from a nearby supernova. How the latter could ever be achieved is beyond Science Officer \[Root.GetLeaderName\].

## Options (1)

1. Curious.

## Option 1 of 1: Curious.

Button text key: `CURIOUS`

**Tooltip:** *Adds the Irradiated Wasteland modifier to \[From.GetName\]: Radioactive Wasteland +6 Physics Research from Jobs: +10%* (key `anomaly.4040.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Irradiated Wasteland"** for -1 days
    - Add deposit: **Radioactive Wasteland**
    - Add deposit: **Radioactive Wasteland**
    - Add deposit: **Radioactive Wasteland**
    - Add deposit: **Anomalous Readings**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
