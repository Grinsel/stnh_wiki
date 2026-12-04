# Supernova

- **Type:** Event
- **ID:** `STH_prodigy.114`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.114](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova (text key `STH_prodigy.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_return` ([image](https://www.stnewhorizons.org/pictures/prodigy_return.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[prodigy_hero_leader.GetName\] wakes up onboard the Protostar's sickbay, unsure of how long they have been unconscious they head towards the ship's bridge.

On reaching the command deck \[prodigy_hero_leader.GetName\] notices a Vau N'Akat general lying prone on the floor, but crucially an open communication back to Solum urging the rest of the fleet to join the battle and open up a wormhole right into the heart of \[Root.GetName\] space. This could be the last chance to appeal to the Vau N'Akat to abandon their plans for revenge.

## Description variant 2 of 2

\[prodigy_hero_leader.GetName\] wakes up onboard the Protostar's sickbay, unsure of how long they have been unconscious they head towards the ship's bridge.

On reaching the command deck \[prodigy_hero_leader.GetName\] they are attacked by the Diviner, who appeared to have been trying to open a Wormhole back to Solum via the same anomaly in the Proto-Drive that started this adventure.

If the Captain can reach the panel they might be able to convince the Vau N'Akat that \[Root.GetName\] does not threaten them.

## Options (1)

1. Attempt to de-escalate the situation.

## Option 1 of 1: Attempt to de-escalate the situation.

Button text key: `STH_prodigy.114.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_prodigy.115](https://www.stnewhorizons.org/ai/events/STH_prodigy.115.md)
    - **20:**
      - Trigger event [STH_prodigy.116](https://www.stnewhorizons.org/ai/events/STH_prodigy.116.md)

### Triggers events

- [Escalation Avoided](https://www.stnewhorizons.org/ai/events/STH_prodigy.115.md) (`STH_prodigy.115`)
- [Situation Escalates](https://www.stnewhorizons.org/ai/events/STH_prodigy.116.md) (`STH_prodigy.116`)

## Triggered By (9)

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

## Triggers (2)

Events this event fires:

- [Escalation Avoided](https://www.stnewhorizons.org/ai/events/STH_prodigy.115.md) (`STH_prodigy.115`) - from option 1
- [Situation Escalates](https://www.stnewhorizons.org/ai/events/STH_prodigy.116.md) (`STH_prodigy.116`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
