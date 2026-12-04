# Romulan Ministry of Science

- **Type:** Event
- **ID:** `STH_science.2020`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.2020](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.2020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Romulan Ministry of Science (text key `STH_science.2020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

This department is responsible for setting a research focus which provides our scientists with important research bonus which last for a considerable time. However whilst we are focusing, we are unable to work on any other projects.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_science_diplomacy_engaged"*

## Options (4)

1. Focus on boosting physics research.
2. Focus on boosting society research.
3. Focus on boosting engineering research.
4. Back.

## Option 1 of 4: Focus on boosting physics research.

Button text key: `STH_science.20.a`

### Effects

- Apply modifier **"Physics Research Focus"** for 720 days
- Set country flag *"naval_science_researching"* (30 days)

### Flags set

`naval_science_researching`

## Option 2 of 4: Focus on boosting society research.

Button text key: `STH_science.20.b`

### Effects

- Apply modifier **"Society Research Focus"** for 720 days
- Set country flag *"naval_science_researching"* (30 days)

### Flags set

`naval_science_researching`

## Option 3 of 4: Focus on boosting engineering research.

Button text key: `STH_science.20.c`

### Effects

- Apply modifier **"Engineering Research Focus"** for 720 days
- Set country flag *"naval_science_researching"* (30 days)

### Flags set

`naval_science_researching`

## Option 4 of 4: Back.

Button text key: `STH_science.10.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_science.2010](https://www.stnewhorizons.org/ai/events/STH_science.2010.md)
  - Remove country flag *"naval_science_diplomacy_engaged"*

### Triggers events

- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`) - via option 3 "Set Research Focus."

## Triggers (1)

Events this event fires:

- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [`STH_science.1`](https://www.stnewhorizons.org/ai/events/STH_science.1.md)
- depth 11: [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`)
- depth 12: [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2020.md) (`STH_science.2020`) <- **this event**

## Flags set by this event

`naval_science_diplomacy_engaged`, `naval_science_researching`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
