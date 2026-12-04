# Flagship 3-Year Mission Year 3: Mission from home

- **Type:** Event
- **ID:** `STH_expedition.487`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.487](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.487)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Flagship 3-Year Mission Year 3: Mission from home (text key `STH_expedition.487.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alienProbe` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

\[sth_expedition_Leader_flag.GetName\] has been contacted by the admiralty back in Starfleet HQ, asking the flagship to retrieve one of our old probes 'Friendship Two' a follow up to the Friendship One mission that was sent out so many years ago.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Proceed.

## Option 1 of 1: Proceed.

Button text key: `STH_expedition.487.a`

### Effects

- **Target "sth expedition Leader flag":**
  - +1000 Add Experience
- Trigger event [STH_expedition.600](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) after 360 days (random delay up to 40 days)

### Triggers events

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)

## Triggers (1)

Events this event fires:

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Mission from home](https://www.stnewhorizons.org/ai/events/STH_expedition.487.md) (`STH_expedition.487`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
