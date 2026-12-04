# Communication from \[From.GetName\]

- **Type:** Event
- **ID:** `fallen_empires.6`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.6](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires` (faction: generic, category: misc, 12 events)
- **Title:** Communication from \[From.GetName\] (text key `fallen_empires.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `fallen_empire_events.txt`

## Description

\[Root.GetSpeciesName\] barbarians! Your crimes have not gone unnoticed. The enslavement and butchery that you are so wantonly engaging threatens the future of the entire galaxy. We present you with a choice: end your barbarous practices, or prepare to face our righteous might.

## Options (2)

1. We have no choice but to accept...
2. The \[Root.GetName\] will not be bullied!

## Option 1 of 2: We have no choice but to accept...

Button text key: `fallen_empires.6.a`

**Tooltip:** *Slavery policy will be set to Prohibited. Purge policy will be set to Prohibited.* (key `fallen_empires.6.a.tooltip`)

### Effects

- **The source:**
  - Remember this as target *"fallen_empire_humiliator"*
- Fallen Empire Stop Atrocities Effect: **yes**
- Fallen Empire Humiliate Effect: **yes**
- ***Behind the scenes:***
  - Remove country flag *"fe_demand_made"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 90`
- **Blocked** if
  - Fleet power: more than 100000

## Option 2 of 2: The \[Root.GetName\] will not be bullied!

Button text key: `fallen_empires.6.b`

**Tooltip:** *\[From.GetName\] will be very angry, and are likely to attack us.* (key `fallen_empire_refuse_tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply opinion modifier *"opinion_refused_fallen_empire_demand"* towards The root scope
  - Remove country flag *"fe_demand_made"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Triggered By (1)

Events that fire this event:

- [`fallen_empires.3`](https://www.stnewhorizons.org/ai/events/fallen_empires.3.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`fallen_empires.3`](https://www.stnewhorizons.org/ai/events/fallen_empires.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fallen_empires.3`](https://www.stnewhorizons.org/ai/events/fallen_empires.3.md)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.4.md) (`fallen_empires.4`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.5.md) (`fallen_empires.5`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.6.md) (`fallen_empires.6`) <- **this event**
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.7.md) (`fallen_empires.7`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.8.md) (`fallen_empires.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
