# Year of Hell

- **Type:** Event
- **ID:** `sth_krenim_flavour.11`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.11](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Year of Hell (text key `sth_krenim_flavour.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_krenim_4` ([image](https://www.stnewhorizons.org/pictures/krenim_4.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

"Captain's log. Captain Janeway. Stardate 51289.8. Thanks to the Temporal Shields developed by Seven, we can now protect ourselves against the chroniton torpedoes of the Krenim. This had an unexpected effect. Lt. Kim detected a temporal shockwave at a distance of 20 light-years. The Krenim Warship we encountered transformed into a much smaller ship. I have the sensor data transferred to the Astrometric Laboratory for further investigation."

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Temp Probe Chain
    - Counter: Logbooks recorded
    - `amount = 1`

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Destroy Ambient Object: This
  - **The owner:**
    - **If the following is true:**
      - **Has Completed Event Chain Counter:**
        - Event Chain: Temp Probe Chain
        - Counter: Logbooks recorded
    - **Then do:**
      - Trigger event [sth_krenim_flavour.13](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md)

### Triggers events

- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)

## Triggers (1)

Events this event fires:

- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`)
- depth 1: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`) <- **this event**
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `temp_probe_chain`

- **Title:** none in the data
- **Counters:** `probes_searched` (goal 5)
- **Picture:** `sth_GFX_krenim_probe`
- **Source file:** `STH_krenim_event_chains.txt`
- **Other events referring to it (11):** [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.1.md) (`sth_krenim_flavour.1`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.3.md) (`sth_krenim_flavour.3`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.4.md) (`sth_krenim_flavour.4`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.5.md) (`sth_krenim_flavour.5`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.6.md) (`sth_krenim_flavour.6`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.7.md) (`sth_krenim_flavour.7`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
