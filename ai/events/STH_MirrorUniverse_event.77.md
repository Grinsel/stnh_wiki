# Orders

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.77`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.77](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.77)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Orders (text key `STH_MirrorUniverse_event.77.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With the previous captain of the \[Root.GetName\] dead, its new commanding officer, Captain \[Root.GetLeaderName\] reviews the orders from \[Root.Owner.GetName\] Fleet Command to bombard \[terran_mirrorMirror_colony_planet.GetName\] and the dilithium deposits on the planet, to ensure that nobody else tries to secure them for themselves.

Recent events have only strengthened Captain \[Root.GetLeaderName\]'s loyalty and \[leader.GetSheHe\] has no qualms sentencing the \[terran_mirrorMirror_colony_species.GetName\] natives to death.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"mirrorMirror_event_loyal"* is set

## Description variant 2 of 2

With the previous captain of the \[Root.GetName\] dead, its new commanding officer, Captain \[Root.GetLeaderName\] reviews the orders from \[Root.Owner.GetName\] Fleet Command to bombard \[terran_mirrorMirror_colony_planet.GetName\] and the dilithium deposits on the planet, to ensure that nobody else tries to secure them for themselves.

Recent events, however, have clouded Captain \[Root.GetLeaderName\]'s thoughts and although it is the \[Root.GetName\]'s policy to conquer, diplomacy would seem to be a wiser choice in this matter, as this would secure access to the dilithium and allow the \[terran_mirrorMirror_colony_species.GetName\] to live, albeit as slaves of the \[Root.Owner.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"mirrorMirror_event_influenced"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (2)

1. Bombard the planet.
2. Negotiate surrender terms.

## Option 1 of 2: Bombard the planet.

Button text key: `STH_MirrorUniverse_event.77.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Bombard Planet Surface
    - Location: Event Target:Terran MirrorMirror Colony Planet

## Option 2 of 2: Negotiate surrender terms.

Button text key: `STH_MirrorUniverse_event.77.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"mirrorMirror_event_influenced"* is set

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Negotiate Surrender
    - Location: Event Target:Terran MirrorMirror Colony Planet

## Triggered By (2)

Events that fire this event:

- [Another Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) (`STH_MirrorUniverse_event.74`) - via option 1 "In every revolution there is one person..."
- [Necessary Measures](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.75.md) (`STH_MirrorUniverse_event.75`) - via option 1 "Long live the \[Root.Owner.GetName\]!"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Another Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) (`STH_MirrorUniverse_event.74`)
- depth 4: [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) (`STH_MirrorUniverse_event.77`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
