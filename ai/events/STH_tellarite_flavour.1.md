# The Debate

- **Type:** Event
- **ID:** `STH_tellarite_flavour.1`
- **Listed in:** [Events > STH_tellarite_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_tellarite_flavour` (faction: generic, category: misc, 7 events)
- **Title:** The Debate (text key `STH_tellarite_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_tellariteCruiser` ([image](https://www.stnewhorizons.org/pictures/tellariteCruiser.webp))
- **Source file:** `STH_tellarite_flavour_events.txt`

## Description

Captain \[officer.GetName\], you've got big ears, what do you think of allowing alien races to settle on our worlds?' asks the \[Root.GetFleetName\]'s Executive Officer, who has been discussing the merits and failures of interstellar immigration loudly for the past hour with the Science Officer.

Grunting, the Captain turns and talks at length on the economic factors to consider, whilst the Science Officer pulls up statistics that show arguments both for and against the point.

The debate continues for a further two hours, with insults being bandied around and more members of the bridge crew getting involved. Pros and cons are listed on the main screen, and surveys and statistics are twisted and manipulated to serve all sides of the argument as the debates remain varied and heated.

Finally, Captain \[officer.GetName\] clangs a pad on \[officer.GetHerHis\] console and declares:

'We shall create a computer simulation, and that will show us who is right!', silencing the bridge and ordering each Department head to spend a week of their free time working on the programme.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Species class is **Humanoid**
- The leader exists
- **None of the following:**
  - **The leader:**
    - Leader flag *"hadDebate"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. This will settle it!

## Option 1 of 1: This will settle it!

Button text key: `STH_tellarite_flavour.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_tellarite_flavour.2](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.2.md) after 7 days
    - **50:**
      - Trigger event [STH_tellarite_flavour.3](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.3.md) after 7 days
  - **The owner:**
    - Trigger event [STH_tellarite_flavour.0](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.0.md) after 10000 days (random delay up to 4500 days)

### Triggers events

- [`STH_tellarite_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.0.md)
- [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.2.md) (`STH_tellarite_flavour.2`)
- [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.3.md) (`STH_tellarite_flavour.3`)

## Triggered By (1)

Events that fire this event:

- [`STH_tellarite_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.0.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [`STH_tellarite_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.0.md) - from option 1
- [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.2.md) (`STH_tellarite_flavour.2`) - from option 1
- [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.3.md) (`STH_tellarite_flavour.3`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.1.md) (`STH_tellarite_flavour.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.1.md) (`STH_tellarite_flavour.1`) <- **this event**
- depth 1: [`STH_tellarite_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.0.md)
- depth 1: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.2.md) (`STH_tellarite_flavour.2`)
- depth 1: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.3.md) (`STH_tellarite_flavour.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
