# Gas Giant Signal

- **Type:** Event
- **ID:** `anomaly.5000`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5000](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Gas Giant Signal (text key `anomaly.5000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_atmospheric_flight` ([image](https://www.stnewhorizons.org/pictures/atmospheric_flight.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

The \[Root.GetName\] has picked up some curious readings from \[From.GetName\]. There are significant pockets of radiation in the gas giant's atmosphere that appear to be the result of intense orbital bombardment. What someone could hope to gain by bombing a gas giant from orbit remains a mystery however.

As the \[Root.GetName\] was preparing to break orbit, Science Officer \[Root.GetLeaderName\] discovered a weak signal coming from the planet's interior. It may be a transmission of some kind, but the gas giant's background radiation makes it difficult to isolate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **FROM:**
    - Set Carrier Flag: Tollok Rong

## Options (2)

1. We should investigate this signal.
2. A sensor malfunction. Ignore it.

## Option 1 of 2: We should investigate this signal.

Button text key: `anomaly.5000.a`

### Effects

- **Enable special project:**
  - Name: Isolate Signal
  - Location: FROM

## Option 2 of 2: A sensor malfunction. Ignore it.

Button text key: `anomaly.5000.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
