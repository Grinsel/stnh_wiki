# Supernova Part II

- **Type:** Event
- **ID:** `STH_prodigy.117`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.117](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova Part II (text key `STH_prodigy.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_return` ([image](https://www.stnewhorizons.org/pictures/prodigy_return.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With all the efforts completed the fate of the mission now lands with Dal, his crew have done all they can to buy Dal enough time to get the Protostar and its dangerous Construct Virus away from the fleet and away from causing more harm.

With the ship in a critical state it will take all of Dal's skills and abilities as a pilot and captain!

## Description variant 2 of 2

With all the efforts completed the fate of the mission now lands with Dal, his crew have done all they can to buy Dal enough time to get the Protostar and its dangerous Construct Virus away from the fleet and away from causing more harm.

With the ship in a critical state it will take all of Dal's skills and abilities as a pilot and captain, but first Dal must get passed the Diviner who now stands in his way.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **60:**
    - **Modifier:**
      - `factor = 1000`
      - Global flag *"STH_canon_mode_on"* is set
    - **Modifier:**
      - `factor = 10`
      - Country flag *"prodigy_situation_diviner_destroyed"* is set
    - **Modifier:**
      - `factor = 10`
      - Country flag *"prodigy_situation_reinforcements"* is set
    - Set country flag *"prodigy_situation_dal_wins"*
  - **40:**
    - **Modifier:**
      - `factor = 10`
      - Country flag *"prodigy_situation_diviner_alive"* is set
    - **Modifier:**
      - `factor = 10`
      - Country flag *"prodigy_situation_no_reinforcements"* is set
    - Set country flag *"prodigy_situation_dal_lose"*

## Options (2)

1. Go Fast!
2. Go Fast!

## Option 1 of 2: Go Fast!

Button text key: `STH_prodigy.117.a`

### Shows if

The option is only shown if:

- Country flag *"prodigy_situation_dal_wins"* is set

### Effects

- Trigger event [STH_prodigy.118](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md)

### Triggers events

- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md) (`STH_prodigy.118`)

## Option 2 of 2: Go Fast!

Button text key: `STH_prodigy.117.a`

### Shows if

The option is only shown if:

- Country flag *"prodigy_situation_dal_lose"* is set

### Effects

- Trigger event [STH_prodigy.118](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md)

### Triggers events

- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md) (`STH_prodigy.118`)

## Triggered By (11)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) - via option 1 "The Diviner is here."
- [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`) - via option 1 "Understood."
- [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`) - via option 1 "Understood."
- [Jankom Pog to the rescue](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md) (`STH_prodigy.106`) - via option 1 "Understood."
- [Jankom Pog Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md) (`STH_prodigy.107`) - via option 1 "Understood."
- [Zero Successful](https://www.stnewhorizons.org/ai/events/STH_prodigy.109.md) (`STH_prodigy.109`) - via option 1 "Understood."
- [Zero Unsuccessful.](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md) (`STH_prodigy.110`) - via option 1 "Understood."
- [The Diviner Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.112.md) (`STH_prodigy.112`) - via option 1 "Understood."
- [The Diviner Victorious](https://www.stnewhorizons.org/ai/events/STH_prodigy.113.md) (`STH_prodigy.113`) - via option 1 "Understood."
- [Escalation Avoided](https://www.stnewhorizons.org/ai/events/STH_prodigy.115.md) (`STH_prodigy.115`) - via option 1 "Great News."
- [Situation Escalates](https://www.stnewhorizons.org/ai/events/STH_prodigy.116.md) (`STH_prodigy.116`) - via option 1 "This could mean war."

## Triggers (1)

Events this event fires:

- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md) (`STH_prodigy.118`) - from option 1, option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`) <- **this event**

## Flags set by this event

`prodigy_situation_dal_lose`, `prodigy_situation_dal_wins`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
