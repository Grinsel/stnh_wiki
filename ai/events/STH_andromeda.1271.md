# Andromeda Invasion Defeated

- **Type:** Event
- **ID:** `STH_andromeda.1271`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1271](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1271)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Andromeda Invasion Defeated (text key `STH_andromeda.1271.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_andromeda_defeated` ([image](https://www.stnewhorizons.org/pictures/starfleet_32_victory.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

The last vestiges of the Andromedan invaders have been wiped out, hopefully ridding the galaxy of this threat for good.

Species everywhere are celebrating the news of this great victory, safe at last in the knowledge that they won't be eliminated by this vicious attack after all. Perhaps this is the beginning of a new era of galactic cooperation and friendship?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"andromeda_invasion_chain"*
- End event chain: *"andromeda_invasion_chain_2"*
- End event chain: *"andromeda_invasion_chain_3"*
- **If the following is true:**
  - Target "32 united federation of planets" exists
- **Then do:**
  - Trigger event [STH_andromeda.9998](https://www.stnewhorizons.org/ai/events/STH_andromeda.9998.md)
- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Country flag *"andromeda_invaders"* is set
  - End War Effect: **yes**

## Options (9)

1. Our spiritual armor has weathered yet another storm.
2. One day, perhaps we will be the ones invading their realm.
3. Unfortunate that no opportunity to study their dimension presented itself.
4. If only a peaceful solution has been possible.
5. The galactic economy should make a swift recovery.
6. Those creatures made a mistake when they invaded our dimension.
7. They were a fascinating, if dangerous, form of life.
8. A shame they were so aggressive. We could have learned much from each other.
9. Resume previous operations.

## Option 1 of 9: Our spiritual armor has weathered yet another storm.

Button text key: `STH_andromeda.1271.a`

### Shows if

The option is only shown if:

- Has Spiritualist Government: **yes**
- **None of these:**
  - Has **Fanatic Xenophile** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 2 of 9: One day, perhaps we will be the ones invading their realm.

Button text key: `STH_andromeda.1271.b`

### Shows if

The option is only shown if:

- Has Militarist Government: **yes**
- **None of these:**
  - Has **Fanatic Xenophile** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 3 of 9: Unfortunate that no opportunity to study their dimension presented itself.

Button text key: `STH_andromeda.1271.c`

### Shows if

The option is only shown if:

- Has Materialist Government: **yes**
- **None of these:**
  - Has **Fanatic Xenophile** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 4 of 9: If only a peaceful solution has been possible.

Button text key: `STH_andromeda.1271.d`

### Shows if

The option is only shown if:

- Has Pacifist Government: **yes**
- **None of these:**
  - Has **Fanatic Xenophile** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 5 of 9: The galactic economy should make a swift recovery.

Button text key: `STH_andromeda.1271.e`

### Shows if

The option is only shown if:

- Has Government: Megacorporation OR Has Government: Trade League OR Has authority type **Corporate**
- **None of these:**
  - Has **Fanatic Xenophile** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 6 of 9: Those creatures made a mistake when they invaded our dimension.

Button text key: `STH_andromeda.1271.f`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 7 of 9: They were a fascinating, if dangerous, form of life.

Button text key: `STH_andromeda.1271.g`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 8 of 9: A shame they were so aggressive. We could have learned much from each other.

Button text key: `STH_andromeda.1271.h`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophile** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Option 9 of 9: Resume previous operations.

Button text key: `STH_andromeda.1271.i`

### Shows if

The option is only shown if:

- Country flag *"the_borg_collective"* is set

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 48`

## Triggered By (3)

Events that fire this event:

- [Invasion Defeated](https://www.stnewhorizons.org/ai/events/observer.40.md) (`observer.40`) - via option 1 "OK"
- [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md) - via its own effects (not a specific option)
- [`STH_andromeda.1270`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1270.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Future is safe](https://www.stnewhorizons.org/ai/events/STH_andromeda.9998.md) (`STH_andromeda.9998`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md)
- depth 1: [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`) <- **this event**
- depth 2: [The Future is safe](https://www.stnewhorizons.org/ai/events/STH_andromeda.9998.md) (`STH_andromeda.9998`)
- depth 2: [`STH_andromeda.1270`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1270.md)
- depth 2: [Invasion Defeated](https://www.stnewhorizons.org/ai/events/observer.40.md) (`observer.40`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `andromeda_invasion_chain`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_1` (goal ), `andromeda_kills_us_1` (goal ), `andromeda_kills_others_1` (goal ), `andromeda_victims_1` (goal ), `andromeda_planets_1` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (7):** [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`), [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

### `andromeda_invasion_chain_2`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_2` (goal ), `andromeda_kills_us_2` (goal ), `andromeda_kills_others_2` (goal ), `andromeda_victims_2` (goal ), `andromeda_planets_2` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [A second portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1110.md) (`STH_andromeda.1110`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

### `andromeda_invasion_chain_3`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_3` (goal ), `andromeda_kills_us_3` (goal ), `andromeda_kills_others_3` (goal ), `andromeda_victims_3` (goal ), `andromeda_planets_3` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [Third Portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) (`STH_andromeda.1210`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
