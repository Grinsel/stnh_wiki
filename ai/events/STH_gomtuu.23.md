# Gomtuu departs alone

- **Type:** Event
- **ID:** `STH_gomtuu.23`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.23](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu departs alone (text key `STH_gomtuu.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:GomtuuPlanet`
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Gomtuu transmits one final message via \[gomtuu_leader.GetName\], they explain that this is the start of a new voyage and that it realises there is still much to be seen and new worlds having been inspired by meeting us. \[gomtuu_leader.GetName\] explains that Gomtuu would like to leave a final gift to say thank you for reminding them of what life has to offer. With that complete, the ship spins up its bio-drive and just like that is gone.

Having been forced to remain, it is clear that \[gomtuu_leader.GetName\] is not happy with the decision made on their behalf and they no longer have the motivation to progress at their previous rate, it is unlikely they will live up to their full potential.

## Options (1)

1. This is a shame.

## Option 1 of 1: This is a shame.

Button text key: `STH_gomtuu.23.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"gomtuu_leader"* is set
  - Gain trait: **Arrested Development**
- **The owner:**
  - Gain Engineering Research +5000, Physics Research +1000
- Set country flag *"sth_gomtuu_complete"*
- **Target "gomtuu fleet":**
  - Trigger event [STH_gomtuu.100](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) after 7 days
  - Set Event Locked: **no**

### Triggers events

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md)

### Flags set

`sth_gomtuu_complete`

## Triggered By (1)

Events that fire this event:

- [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`) - via option 4 "We insist they stay with us."

## Triggers (1)

Events this event fires:

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 4: [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`)
- depth 5: [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.23.md) (`STH_gomtuu.23`) <- **this event**

## Flags set by this event

`sth_gomtuu_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
