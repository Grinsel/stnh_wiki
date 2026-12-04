# No Longer Covert

- **Type:** Event
- **ID:** `espionage.1071`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1071](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1071)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** No Longer Covert (text key `espionage.1071.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cover_blown` ([image](https://www.stnewhorizons.org/pictures/cover_blown.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our recent targets of espionage, the \[from.GetName\], have not only seen through our scheme but have chosen to expose us for our actions!

It's possible that no verifiable evidence backs up these claims - few may choose to believe them. The accusation alone may be damaging enough, however.

**Condition** (this text is used if):

- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe

## Description variant 2 of 2

Our recent targets of espionage, the \[from.GetName\], have not only seen through our scheme but have decided to expose us for our actions against them.

It's possible that they hold no actual evidence for this - they may simply try to bluff their way to insulting us or earning favor with their galactic neighbors.

**Condition** (this text is used if):

- Is Unfriendly: OR Is Xenophobe

## Options (2)

1. Curses!
2. Two can play at that game.

## Option 1 of 2: Curses!

Button text: Curses! (key `CURSES`)

This button text is used if:

- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

## Option 2 of 2: Two can play at that game.

Button text key: `espionage.1071.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50

### Shows if

The option is only shown if:

- **None of these:**
  - Is Unfriendly: **yes**

### Effects

- Small Fixed Influence Cost: **yes**
- **The root scope:**
  - Apply opinion modifier *"opinion_exposed_espionage"* towards The source
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - via option 5 "Somebody must be held accountable."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [No Longer Covert](https://www.stnewhorizons.org/ai/events/espionage.1071.md) (`espionage.1071`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
