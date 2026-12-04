# Flagship 3-Year Mission Year 2: Elementary

- **Type:** Event
- **ID:** `STH_expedition_4.479`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.479](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.479)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Elementary (text key `STH_expedition.479.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

We have successfully trapped the Moriarty programme, they are none the wiser that their freedom is just another holographic illusion. The science council back on \[Root.GetHomeWorldName\] believe that they could use the program to aid our scientists. We have our very own ship in a bottle ready to use as we need. Whilst many do not feel comfortable with this approach, the knowledge and cunning of 'Moriarty' will only advance our studies.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (2)

1. Hand the program over.
2. Hand the program over.

## Option 1 of 2: Hand the program over.

Button text key: `STH_expedition.479.a`

### Shows if

The option is only shown if:

- Has Relic: Programme of the Moriarty character

### Effects

- **Add Stored Research:**
  - Type: Engineering
  - `amount = 100`
- **Add Stored Research:**
  - Type: Physics
  - `amount = 80`

## Option 2 of 2: Hand the program over.

Button text key: `STH_expedition.479.b`

### Shows if

The option is only shown if:

- **Not:** Has Relic: Programme of the Moriarty character

### Effects

- Add Relic: Programme of the Moriarty character

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`) - via option 1 "Attempt the deception."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`)
- depth 6: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`)
- depth 7: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.479.md) (`STH_expedition_4.479`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
