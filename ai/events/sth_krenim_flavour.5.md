# Year of Hell

- **Type:** Event
- **ID:** `sth_krenim_flavour.5`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.5](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Year of Hell (text key `sth_krenim_flavour.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:probe`
- **Picture:** `sth_GFX_year_of_hell_1` ([image](https://www.stnewhorizons.org/pictures/year_of_hell_1.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

We discovered another Chroniton signature and should send a Temporal Agent.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Event chain *"temp_probe_chain"* is active
  - Country flag *"krenim_imperium"* is set
- **FROM:**
  - Star flag *"temporal_probe_system_3"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remove star flag *"temporal_probe_system_3"*
- **The owner:**
  - Remove Point Of Interest: Temporal Probe Poi.3
- **Create Ambient Object:**
  - Type: Temporal log buoy
  - Location: Solar System
- **Last Created Ambient Object:**
  - Remember this as target *"probe"*
  - **Enable special project:**
    - Name: Examine the buoy
    - Location: This
    - Owner: Root
- **The owner:**
  - Set country flag *"year_of_hell_probe3"*

## Options (1)

1. Very well.

## Option 1 of 1: Very well.

Button text key: `sth_krenim_flavour.5.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `temp_probe_chain`

- **Title:** none in the data
- **Counters:** `probes_searched` (goal 5)
- **Picture:** `sth_GFX_krenim_probe`
- **Source file:** `STH_krenim_event_chains.txt`
- **Other events referring to it (11):** [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.1.md) (`sth_krenim_flavour.1`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.3.md) (`sth_krenim_flavour.3`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.4.md) (`sth_krenim_flavour.4`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.6.md) (`sth_krenim_flavour.6`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.7.md) (`sth_krenim_flavour.7`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)

## Flags set by this event

`year_of_hell_probe3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
