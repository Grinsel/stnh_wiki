# Crash Site

- **Type:** Event
- **ID:** `STH_dominion_flavour.2021`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2021](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2021)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Crash Site (text key `STH_dominion_flavour.2021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[changelingEmpire.GetName\] warship recovery effort is progressing at a rapid pace, however matters have been complicated by the appearance of a \[changelingEmpire.GetName\] representative demanding the return of the vessel and the withdrawal of our assets, in flagrant violation of \[Root.Owner.GetName\] sovereignty.

**Condition** (this text is used if):

- Target "changelingEmpire" exists
- **Target "changelingEmpire":**
  - Has communications with The root scope -> The owner

## Description variant 2 of 2

The warship recovery effort has progressed at a rapid pace, with the vessel being successfully towed into orbit.

Despite some damage, it appears capable of entering active service.

**Condition** (this text is used if):

- **Not all of these:**
  - Target "changelingEmpire" exists
  - **Target "changelingEmpire":**
    - Has communications with The root scope -> The owner

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
    - Has communications with The root scope -> The owner
  - Remember this as target *"changelingEmpire"*

## Options (3)

1. Reject \[changelingEmpire.GetName\]'s demands.
2. Surrender the ship.
3. Excellent.

## Option 1 of 3: Reject \[changelingEmpire.GetName\]'s demands.

Button text key: `STH_dominion_flavour.2021.a`

### Requires

The option can only be picked if:

- Target "changelingEmpire" exists

### Shows if

The option is only shown if:

- Target "changelingEmpire" exists

### Effects

- **Randomly choose one of:**
  - **75:**
    - ***Behind the scenes:***
      - Trigger event [STH_dominion_flavour.2022](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) after 30 days (random delay up to 7 days)
  - **25:**
    - ***Behind the scenes:***
      - Trigger event [STH_dominion_flavour.2023](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) after 30 days (random delay up to 7 days)
- **Target "changelingEmpire":**
  - Trigger event [STH_dominion_flavour.2025](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md)
  - Apply opinion modifier *"opinion_outraged"* towards The root scope -> The owner

### Triggers events

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`)
- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`)
- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`)

## Option 2 of 3: Surrender the ship.

Button text key: `STH_dominion_flavour.2021.b`

### Requires

The option can only be picked if:

- Target "changelingEmpire" exists

### Shows if

The option is only shown if:

- Target "changelingEmpire" exists

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **Target "changelingEmpire":**
  - Trigger event [STH_dominion_flavour.2026](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md)

### Triggers events

- [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`)

## Option 3 of 3: Excellent.

Button text key: `STH_dominion_flavour.2021.c`

### Requires

The option can only be picked if:

- **Not:** Target "changelingEmpire" exists

### Shows if

The option is only shown if:

- **Not:** Target "changelingEmpire" exists

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **Create a new fleet:**
  - Name: Recovered Vessel
  - **Effect:**
    - Transfer ownership to: Root -> Owner
    - **Create Ship Design:**
      - Design: Jem'Hadar Ship
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
      - Graphical Culture: Dominion 01
    - Set Location: Root
    - Set Fleet Stance: Aggressive

## Triggered By (1)

Events that fire this event:

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`) - via option 2 "Begin recovery operation."

## Triggers (4)

Events this event fires:

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`) - from option 1
- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`) - from option 1
- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`) - from option 1
- [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`)
- depth 1: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`) <- **this event**
- depth 1: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`)
- depth 2: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
