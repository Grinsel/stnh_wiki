# Rescue mission failed

- **Type:** Event
- **ID:** `STH_synthetics.16`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.16](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.16)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Rescue mission failed (text key `STH_synthetics.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_LaSirena2` ([image](https://www.stnewhorizons.org/pictures/la_sirena2.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The slavers were not so easily fooled and were able to detect \[synth_fail_ship.GetName\] in orbit. They were quickly able to erect a transport blocker and smuggle a small thermal detonator into the transport stream, which exploded on materialisation causing damage to the ship. We must try again and ensure that the La Sirena is used in the rescue mission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +45 Reduce Hp Percent
- Remember this as target *"synth_fail_ship"*

## Options (1)

1. Rearrange the meeting.

## Option 1 of 1: Rearrange the meeting.

Button text key: `STH_synthetics.16.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Recruit Synthetics Expert
    - Location: FROM
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.15`](https://www.stnewhorizons.org/ai/events/STH_synthetics.15.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_synthetics.15`](https://www.stnewhorizons.org/ai/events/STH_synthetics.15.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_synthetics.15`](https://www.stnewhorizons.org/ai/events/STH_synthetics.15.md)
- depth 1: [Rescue mission failed](https://www.stnewhorizons.org/ai/events/STH_synthetics.16.md) (`STH_synthetics.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
