# Unknown Vessel

- **Type:** Event
- **ID:** `STH_space_seed_event.2000`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.2000](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.2000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Unknown Vessel (text key `STH_space_seed_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

While in the vicinity of \[From.From.GetName\] Captain \[Root.GetLeaderName\] turns to the Science Officer and asks for his opinion about the origins of the vessel they are approaching fast. The Science Officer replies that the vessels origin is unknown, noting that it could hardly be an Earth ship. The Communication officer announces that she is receiving a signal, an old Morse code call signal! Captain \[Root.GetLeaderName\] turns to the Science Officer and comments about the ship not possibly being an Earth vessel.

The ship appears on screen and the Captain states that it is an old DY-500 class ship. The Science Officer postulates to the Captain suggesting it might be an older DY-100 ship, the last such vessel built was centuries ago, in the 1990s.

Captain \[Root.GetLeaderName\] has the ship go to full alert, not wanting to be caught off guard if the derelict vessel is being used by aliens.

## Options (2)

1. Leave it, it is to dangerous.
2. Come alongside of the vessel.

## Option 1 of 2: Leave it, it is to dangerous.

Button text key: `STH_space_seed_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.2](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) after 2 days

### Triggers events

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`)

## Option 2 of 2: Come alongside of the vessel.

Button text key: `STH_space_seed_event.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_space_seed_event.2001](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) after 1 days
    - **25:**
      - Trigger event [STH_space_seed_event.6](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) after 1 days

### Triggers events

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) (`STH_space_seed_event.6`)
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) (`STH_space_seed_event.2001`)

## Triggers (3)

Events this event fires:

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`) - from option 1
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) (`STH_space_seed_event.6`) - from option 2
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) (`STH_space_seed_event.2001`) - from option 2

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2000.md) (`STH_space_seed_event.2000`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
