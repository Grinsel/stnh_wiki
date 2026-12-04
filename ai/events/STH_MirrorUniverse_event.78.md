# Orders

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.78`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.78](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.78)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Orders (text key `STH_MirrorUniverse_event.78.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Captain \[Root.GetLeaderName\]'s recent experience in the parallel universe has instilled a greater loyalty to the \[Root.Owner.GetName\]. Orders are to destroy \[terran_mirrorMirror_colony_planet.GetName\] and its dilithium deposits to ensure that nobody else tries to secure them for themselves.

Commander \[terran_mirrorMirror_first_officer.GetName\]'s loyalty has never faltered and will happily watch as the inhabitants of \[terran_mirrorMirror_colony_planet.GetName\] are exterminated...

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"mirrorMirror_event_loyal"* is set

## Description variant 2 of 2

Captain \[Root.GetLeaderName\]'s recent experience in the parallel universe has instilled a growing dissatisfaction with the \[Root.Owner.GetName\]. Orders are to destroy \[terran_mirrorMirror_colony_planet.GetName\] and its dilithium deposits to ensure that nobody else tries to secure them for themselves.

Although it is the \[Root.GetName\]'s policy to conquer, diplomacy would seem to be a wiser choice in this matter, as this would secure access to the dilithium and allow the \[terran_mirrorMirror_colony_species.GetName\] to survive, albeit as slaves of the \[Root.Owner.GetName\].

Commander \[terran_mirrorMirror_first_officer.GetName\] has come to suspect Captain \[Root.GetLeaderName\]'s change of heart, and believes the only way to achieve their mission will be to lead a mutiny...

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"mirrorMirror_event_influenced"* is set

## Options (2)

1. Bombard the planet
2. Negotiate surrender terms

## Option 1 of 2: Bombard the planet

Button text key: `STH_MirrorUniverse_event.78.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Bombard Planet Surface
    - Location: Event Target:Terran MirrorMirror Colony Planet

## Option 2 of 2: Negotiate surrender terms

Button text key: `STH_MirrorUniverse_event.78.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"mirrorMirror_event_influenced"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.79](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.79.md) after 1 days
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.80](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.80.md) after 1 days

### Triggers events

- [No Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.79.md) (`STH_MirrorUniverse_event.79`)
- [Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.80.md) (`STH_MirrorUniverse_event.80`)

## Triggered By (2)

Events that fire this event:

- [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`) - via option 1 "In every revolution there is one person..."
- [Escaped!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.76.md) (`STH_MirrorUniverse_event.76`) - via option 1 "Long live the \[Root.Owner.GetName\]!"

## Triggers (2)

Events this event fires:

- [No Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.79.md) (`STH_MirrorUniverse_event.79`) - from option 2
- [Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.80.md) (`STH_MirrorUniverse_event.80`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`)
- depth 4: [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
