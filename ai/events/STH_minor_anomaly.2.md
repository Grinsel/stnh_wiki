# Objects In Space

- **Type:** Event
- **ID:** `STH_minor_anomaly.2`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.2](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Objects In Space (text key `STH_minor_anomaly.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_alienProbe` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

The tachyon burst successfully reveals the object. It appears to be similar in function to a \[Root.Owner.GetSpeciesAdj\] probe, complete with some sort of cloaking technology to hide it from most attempts at detection.

Upon sensing that it has been discovered the probe attempts to activate a self-destruct mechanism - no doubt a safety measure to prevent acquisition. The quick thinking of the \[Root.GetName\]'s Tactical Officer however, places a low-intensity \[Root.Owner.GetMainEnergyWeapon\] discharge into the source of the power spike sufficient to disable but not destroy the probe.

The probe is tractored into the cargo hold where the \[Root.GetName\]'s Science and Engineering teams can examine it.

After several hours, they believe they have accessed its main memory core and the data contained within. The probe itself appears to be ancient, so much so that the species that launched it may no longer exist.

The data is corrupted and heavily fragmented but the crew is able to piece together a portion of the probe's navigational memory.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_minor_anomaly.2.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research

## Triggered By (1)

Events that fire this event:

- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.1.md) (`STH_minor_anomaly.1`) - via option 1 "Activate the beam."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.1.md) (`STH_minor_anomaly.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.1.md) (`STH_minor_anomaly.1`)
- depth 1: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.2.md) (`STH_minor_anomaly.2`) <- **this event**
- depth 1: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.5.md) (`STH_minor_anomaly.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
