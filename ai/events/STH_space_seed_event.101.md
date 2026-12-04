# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.101`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.101](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.101)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_4` ([image](https://www.stnewhorizons.org/pictures/spaceSeed4.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

Lieutenant McGivers is in Medical, at the decompression chamber tells the guard there to watch the captain very closely to see if \[leader.GetSheHe\] may co-operate. As the guard turns she injects him with a strong sedative, incapacitating him. She frees the captain and pleads for \[leader.GetHerHim\] to spare Khan. With the help of the First Officer and the Lieutenant they are able to incapacitate the rest of the ship except for Khan. Khan escapes to engineering and seals it off from environmental controls and begins to overload the warp core. Captain \[Root.GetLeaderName\] heads to engineering to stop the ship from destroying itself.

As the Captain enters engineering Khan attacks \[leader.GetHerHim\]. A struggle ensues with Khan gaining the upper hand time and time again. In desperation Captain \[Root.GetLeaderName\] grabs a piece of piping and beats Khan into unconsciousness and stops the ship from overloading.

'Captains log, supplemental. Control of the \[Root.GetFleetName\] has been regained. Now what to do with Khan and his people, they are a threat to the Federation but they can also be beneficial in dealing with the Klingons.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (2)

1. Attempt to recruit Khan.
2. The risk is too great, convene a Court-Martial.

## Option 1 of 2: Attempt to recruit Khan.

Button text key: `STH_space_seed_event.101.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - Trigger event [STH_space_seed_event.11](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.11.md) after 2 days
    - **85:**
      - Trigger event [STH_space_seed_event.12](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.12.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.11.md) (`STH_space_seed_event.11`)
- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.12.md) (`STH_space_seed_event.12`)

## Option 2 of 2: The risk is too great, convene a Court-Martial.

Button text key: `STH_space_seed_event.101.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.13](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.13.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.13.md) (`STH_space_seed_event.13`)

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`) - via option 1 "What happened?"

## Triggers (3)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.11.md) (`STH_space_seed_event.11`) - from option 1
- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.12.md) (`STH_space_seed_event.12`) - from option 1
- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.13.md) (`STH_space_seed_event.13`) - from option 2

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`)
- depth 8: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
