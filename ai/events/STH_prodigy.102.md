# Supernova

- **Type:** Event
- **ID:** `STH_prodigy.102`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.102](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova (text key `STH_prodigy.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_return` ([image](https://www.stnewhorizons.org/pictures/prodigy_return.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Rok-Tahk and Murf head toward the Protostar's computer core in an attempt to scrap the core and with it the Living Construct, as the pair reach the core the terrifying sight of a Drednok robotic warrior stands between the pair and their destination.

The warrior launches an attack on the pair, Rok-Tahk uses her impressive strength to hold off the Drednok's first attack, but even the Brikarian strength is no match for the war machine.

Just as Rok-Tahk is about to be defeated, Murf untangles himself and launches themselves at the Drednok with lighting fast speed and agility, driving the Drednok back and away from the computer core... allowing Rok-Tahk to reach the panel, the damage to the control panel was significant. Turning Rok-Tahk joins Murf in facing their robotic foe.

## Description variant 2 of 2

Rok-Tahk heads toward the Protostar's computer core in an attempt to scrap the core and with it the Living Construct, as she reaches the core the terrifying sight of a Drednok robotic warrior stands between Rok and the computer core control panel.

The warrior launches an attack on Rok-Tahk using her impressive strength to hold off the Drednok's first attack just about keeps Rok safe, but the more powerful Drednok begins to overwhelm even the powerful Brikarian, Rok-Tahk knows that the only way to reach the Computer Core is to defeat the robotic warrior.

## Options (1)

1. Must stop the Drednok.

## Option 1 of 1: Must stop the Drednok.

Button text key: `STH_prodigy.102.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - **Modifier:**
        - `factor = 2`
        - Country flag *"prodigy_murf_lives"* is set
      - Trigger event [STH_prodigy.103](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md)
    - **10:**
      - **Modifier:**
        - `factor = 10`
        - Country flag *"prodigy_murf_died"* is set
      - Trigger event [STH_prodigy.104](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md)

### Triggers events

- [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`)
- [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`)

## Triggered By (1)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) - via option 1 "The Diviner is here."

## Triggers (2)

Events this event fires:

- [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`) - from option 1
- [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.102.md) (`STH_prodigy.102`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
