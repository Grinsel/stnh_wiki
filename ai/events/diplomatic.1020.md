# Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers

- **Type:** Event
- **ID:** `diplomatic.1020`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1020](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers (text key `diplomatic.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_large_fleet` ([image](https://www.stnewhorizons.org/pictures/large_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

Our intelligence assets have gathered more information on the increased \[From.Owner.GetSpeciesName\] naval activity in the \[exercise_system.GetName\] system. The \[From.Owner.GetName\] seems to have gathered a large fleet there to conduct some kind of massive naval exercise on an unprecedented scale.

As of yet there are no signs that this exercise will translate into direct military operations against the \[Root.GetName\], its proximity to our border can only be seen as a deliberate provocation! How should we respond?

## Options (2)

1. Lodge a diplomatic protest!
2. We will ignore their provocations.

## Option 1 of 2: Lodge a diplomatic protest!

Button text key: `diplomatic.1020.a`

**Tooltip:** *We make our displeasure at these exercises known to the \[From.Owner.GetName\].* (key `exercise_diplomatic_protest`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **The owner:**
      - Trigger event [diplomatic.1021](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if
  - Relative power: \[{"who":"from.owner"},{"category":"fleet"},{"value":"overwhelming"}\]
- **More likely (x10)** if
  - Is Domineering To: From.Owner OR Is Unfriendly To: From.Owner OR Is Patronizing To: From.Owner OR Is Dismissive To: From.Owner OR Is hostile to The source -> The owner
- **More likely (x10)** if Is Rival: From.Owner
- **More likely (x10)** if Has **Fanatic Militarist** ethic
- **More likely (x5)** if
  - Relative power: \[{"who":"from.owner"},{"category":"fleet"},{"value":"superior"}\]
- **More likely (x5)** if Has **Militarist** ethic

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)

## Option 2 of 2: We will ignore their provocations.

Button text key: `diplomatic.1020.b`

### Effects

- Apply modifier **"Did Not Protest Maneuvers"** for 1800 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if
  - Relative power: \[{"who":"from.owner"},{"category":"fleet"},{"value":"pathetic"}\]
- **More likely (x10)** if Has **Fanatic Pacifist** ethic
- **More likely (x5)** if
  - Relative power: \[{"who":"from.owner"},{"category":"fleet"},{"value":"inferior"}\]
- **More likely (x5)** if Has **Pacifist** ethic

## Triggered By (1)

Events that fire this event:

- [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md)
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`)
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`)
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`)
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`) <- **this event**
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
