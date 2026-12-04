# Race to find the Tin Man

- **Type:** Event
- **ID:** `STH_gomtuu.2`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.2](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Race to find the Tin Man (text key `STH_gomtuu.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Our scientists have been scouring the last known coordinates of the location of the creature known as Tin Man.

Worryingly it looks like we are not the only people tracking the creature - the race is on...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is owned by The root scope
  - **The planet:**
    - Set Carrier Flag: Sth Gomtuu Planet3 Flag 1
  - Remember this globally as target *"sth_gomtuu_planet3_flag_1"*

## Options (2)

1. Send a starship.
2. Send the flagship.

## Option 1 of 2: Send a starship.

Button text key: `STH_gomtuu.2.a`

### Effects

- **Enable special project:**
  - Name: On the trail of Gomtuu
  - Location: Event Target:Sth Gomtuu Planet3 Flag 1

## Option 2 of 2: Send the flagship.

Button text key: `STH_gomtuu.2.b`

### Shows if

The option is only shown if:

- **For any owned fleet where:**
  - Fleet flag *"flag_ship"* is set
- **For any owned leader where:**
  - Is Heroic Leader: **yes**

### Effects

- **Enable special project:**
  - Name: On the trail of Gomtuu
  - Location: Event Target:Sth Gomtuu Planet3 Flag 1
- **Enable special project:**
  - Name: On the trail of Gomtuu
  - Location: Event Target:Sth Gomtuu Planet3 Flag 1
- **Enable special project:**
  - Name: On the trail of Gomtuu
  - Location: Event Target:Sth Gomtuu Planet3 Flag 1

## Triggered By (1)

Events that fire this event:

- [The Tin Man Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) (`STH_gomtuu.1`) - via option 1 "Exciting!"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md)
- depth 1: [`STH_gomtuu.1001`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md)
- depth 2: [The Tin Man Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) (`STH_gomtuu.1`)
- depth 3: [Race to find the Tin Man](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) (`STH_gomtuu.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
