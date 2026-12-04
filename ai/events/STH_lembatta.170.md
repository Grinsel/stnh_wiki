# A Voice from the Acheron

- **Type:** Event
- **ID:** `STH_lembatta.170`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.170](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.170)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** A Voice from the Acheron (text key `STH_lembatta.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

A narrow-band Acheron transmission is still crossing the outer lanes, delayed for decades by the cluster's lensing effects. It contains technical observations of the radiation veil, but also the final personnel log of a crew who understood that no rescue would come.

## Options (2)

1. Decode the transmission.
2. Commit the crew's final words to history.

## Option 1 of 2: Decode the transmission.

Button text key: `STH_lembatta.170.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
  - Set country flag *"lembatta_acheron_transmission_studied"*

### Flags set

`lembatta_acheron_transmission_studied`

## Option 2 of 2: Commit the crew's final words to history.

Button text key: `STH_lembatta.170.b`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**
  - Set country flag *"lembatta_acheron_transmission_memorialized"*

### Flags set

`lembatta_acheron_transmission_memorialized`

## Flags set by this event

`lembatta_acheron_transmission_memorialized`, `lembatta_acheron_transmission_studied`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
