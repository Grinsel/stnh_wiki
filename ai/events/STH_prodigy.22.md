# Fugitive Zero

- **Type:** Event
- **ID:** `STH_prodigy.22`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.22](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Fugitive Zero (text key `STH_prodigy.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crashed` ([image](https://www.stnewhorizons.org/pictures/prodigy_crashed.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As Dal and Gwyn make their way down the mine tunnel, a strange voice fills Dal's mind.

Don't be alarmed my name is Zero, I am a Medusan, and on the run from the Diviner. He would use my appearance as a Medusan to punish those who displeased him, I had no choice but to escape.

## Description variant 2 of 2

As Dal makes his way down the mine tunnel, a strange voice fills Dal's mind.

Don't be alarmed my name is Zero, I am a Medusan, and on the run from the Diviner. He would use my appearance as a Medusan to punish those who displeased him, I had no choice but to escape.

## Options (2)

1. Agree to meet Zero on the ship.
2. Refused to help Zero.

## Option 1 of 2: Agree to meet Zero on the ship.

Button text key: `STH_prodigy.22.a`

### Effects

- Trigger event [STH_prodigy.23](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) after 3 days
- Set country flag *"prodigy_lostfound_zero"*

### Triggers events

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`)

### Flags set

`prodigy_lostfound_zero`

## Option 2 of 2: Refused to help Zero.

Button text key: `STH_prodigy.22.b`

### Effects

- Trigger event [STH_prodigy.23](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) after 3 days
- Set country flag *"prodigy_lostfound_no_zero"*

### Triggers events

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`)

### Flags set

`prodigy_lostfound_no_zero`

## Triggered By (1)

Events that fire this event:

- [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`) - via option 4 "Go with Gwyn, escape will come later.", option 5 "Insist on going alone, it will be easier to escape."

## Triggers (1)

Events this event fires:

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`) - from option 1, option 2

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- depth 6: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`)
- depth 7: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`)
- depth 8: [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`) <- **this event**

## Flags set by this event

`prodigy_lostfound_no_zero`, `prodigy_lostfound_zero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
