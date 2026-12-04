# The Prince

- **Type:** Event
- **ID:** `anomaly.3085`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3085](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3085)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Prince (text key `anomaly.3085.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

In gentle orbit around the massive \[From.GetName\] floats a portable databank. Scooped up by the \[Root.GetName\], it is found to contain text in some alien language. The vocabulary is not wholly unfamiliar, but the syntax is disconcertingly complex.

Science Officer \[Root.GetLeaderName\] recommends a more thorough study to decipher the text's contents and origins.

## Options (2)

1. Analyze it on \[Root.Owner.Capital.GetName\].
2. Leave it.

## Option 1 of 2: Analyze it on \[Root.Owner.Capital.GetName\].

Button text key: `anomaly.3085.a`

### Effects

- **The owner:**
  - **The capital planet:**
    - **Enable special project:**
      - Name: The Prince
      - Location: This
      - Owner: Root.Owner

## Option 2 of 2: Leave it.

Button text key: `anomaly.3085.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
