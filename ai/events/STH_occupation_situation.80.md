# Subspace Interferences

- **Type:** Event
- **ID:** `STH_occupation_situation.80`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.80](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Subspace Interferences (text key `STH_occupation_situation.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Strange subspace readings have been detected in the capital city of our acquired Bajoran colony. These irregular interferences block a substantial part of our subspace communication channels and thus reduce our ability to engage in trade with the world.

We must find out where the jamming devices are located on the surface to restore channels to central command on Cardassia Prime.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "bajoran republic" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Is Overlord To: Event Target:Bajoran Republic
    - Set country flag *"bajoran_overlords"*
    - Remember this as target *"bajoran_overlords"*
  - Apply modifier **"Jammed Subspace Communications"** for -1 days
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - **For any owned planet where:**
        - Has Carrier Flag: Planet Bajor
    - Set country flag *"bajoran_overlords"*
    - Remember this as target *"bajoran_overlords"*
  - Apply modifier **"Jammed Subspace Communications"** for -1 days

## Options (2)

1. Dispatch a counter-insurgency team.
2. This is not worthy of attention.

## Option 1 of 2: Dispatch a counter-insurgency team.

Button text key: `STH_occupation_situation.80.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_occupation_situation.81](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.81.md) after 120 days (random delay up to 30 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x100)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.81.md) (`STH_occupation_situation.81`)

## Option 2 of 2: This is not worthy of attention.

Button text key: `STH_occupation_situation.80.b`

### Effects

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Planet Bajor
    - Apply modifier **"Heavily Armed Bajoran Resistance Cells"** for -1 days
  - Trigger event [STH_occupation_situation.82](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) after 250 days (random delay up to 60 days)

### Triggers events

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)

## Triggered By (1)

Events that fire this event:

- [A further oppertunity](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.79.md) (`STH_occupation_situation.79`) - via option 1 "Excellent."

## Triggers (2)

Events this event fires:

- [Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.81.md) (`STH_occupation_situation.81`) - from option 1
- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`) - from option 2

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`) <- **this event**

## Flags set by this event

`bajoran_overlords`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
