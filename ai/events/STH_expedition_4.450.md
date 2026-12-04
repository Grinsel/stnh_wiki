# Flagship 3-Year Mission Year 1: SOS

- **Type:** Event
- **ID:** `STH_expedition_4.450`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.450](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.450)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: SOS (text key `STH_expedition.450.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

We have picked up a distress call from an unknown vessel, they are losing life support and have declared that their warp core is heading towards a breach.They are requesting assistance from any vessel within range, we should alter course to offer assistance, but if the vessel explodes with us in range it could destroy our Flagship.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (3)

1. It is our duty as Starfleet officers.
2. It is too risky.
3. They do not deserve our help.

## Option 1 of 3: It is our duty as Starfleet officers.

Button text key: `STH_expedition.450.a`

### Effects

- Trigger event [STH_expedition_4.451](https://www.stnewhorizons.org/ai/events/STH_expedition_4.451.md) after 3 days

### Triggers events

- [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.451.md) (`STH_expedition_4.451`)

## Option 2 of 3: It is too risky.

Button text key: `STH_expedition.450.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- Small Fixed Unity Cost: **yes**
- Trigger event [STH_expedition_4.452](https://www.stnewhorizons.org/ai/events/STH_expedition_4.452.md) after 2 days

### Triggers events

- [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.452.md) (`STH_expedition_4.452`)

## Option 3 of 3: They do not deserve our help.

Button text key: `STH_expedition.450.c`

### Shows if

The option is only shown if:

- Is not Xenophile

### Effects

- Trigger event [STH_expedition_4.452](https://www.stnewhorizons.org/ai/events/STH_expedition_4.452.md) after 2 days

### Triggers events

- [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.452.md) (`STH_expedition_4.452`)

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.451.md) (`STH_expedition_4.451`) - from option 1
- [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.452.md) (`STH_expedition_4.452`) - from option 2, option 3

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md)
- depth 7: [Flagship 3-Year Mission Year 1: SOS](https://www.stnewhorizons.org/ai/events/STH_expedition_4.450.md) (`STH_expedition_4.450`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
