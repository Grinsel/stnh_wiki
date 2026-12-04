# Flagship 3-Year Mission Year 1: First Contact

- **Type:** Event
- **ID:** `STH_expedition_4.435`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.435](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.435)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: First Contact (text key `STH_expedition.435.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

After a long session talking it is clear that our hosts are fascinated with all that we have told them. The meeting could only be described as a success and provides the Captain and crew with new experience and skills and after sharing cultural gifts and stories it is time to move on with the expedition.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Send our diplomats.

## Option 1 of 1: Send our diplomats.

Button text key: `STH_expedition.433.a`

### Effects

- **Target "sth expedition hero Leader 1":**
  - +250 Add Experience
  - Gain trait: **First Contact Specialist**

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) (`STH_expedition_4.434`) - via option 1 "Let the talks begin."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.433.md) (`STH_expedition_4.433`)
- depth 8: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.434.md) (`STH_expedition_4.434`)
- depth 9: [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.435.md) (`STH_expedition_4.435`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
