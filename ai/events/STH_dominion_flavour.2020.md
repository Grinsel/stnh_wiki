# Crash Site

- **Type:** Event
- **ID:** `STH_dominion_flavour.2020`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2020](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2020)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Crash Site (text key `STH_dominion_flavour.2020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The warship appears to have remained intact on impact with the planet. While the crew of the vessel are confirmed dead, the Founder has been recovered and is en route back to the Great Link.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **yes**

## Description variant 2 of 3

The \[changelingEmpire.GetName\] warship appears to have remained intact on impact with the planet.

No survivors have been located, but the ship itself appears to be recoverable. Whether this is advisable given the potential to draw the attention of the \[changelingEmpire.GetName\] remains undecided.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
- Target "changelingEmpire" exists
- **Target "changelingEmpire":**
  - Has communications with The root scope -> The owner

## Description variant 3 of 3

The warship appears to have remained intact on impact with the planet. No survivors have been located, but the ship itself appears to be recoverable.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
- **Not all of these:**
  - Target "changelingEmpire" exists
  - **Target "changelingEmpire":**
    - Has communications with The root scope -> The owner

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
    - Has communications with The root scope -> The owner
  - Remember this as target *"changelingEmpire"*

## Options (3)

1. Excellent.
2. Begin recovery operation.
3. Notify the \[changelingEmpire.GetName\].

## Option 1 of 3: Excellent.

Button text key: `STH_dominion_flavour.2020.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Is Changeling Empire: **yes**

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **yes**

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**

## Option 2 of 3: Begin recovery operation.

Button text key: `STH_dominion_flavour.2020.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Is Changeling Empire: **no**

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**

### Effects

- **The fleet:**
  - Set Event Locked: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.2021](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) after 60 days (random delay up to 7 days)

### Triggers events

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`)

## Option 3 of 3: Notify the \[changelingEmpire.GetName\].

Button text key: `STH_dominion_flavour.2020.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Is Changeling Empire: **no**
- Target "changelingEmpire" exists
- **Target "changelingEmpire":**
  - Has communications with The root scope -> The owner

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**
- Target "changelingEmpire" exists
- **Target "changelingEmpire":**
  - Has communications with The root scope -> The owner

### Effects

- **Target "changelingEmpire":**
  - Trigger event [STH_dominion_flavour.2024](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md)
  - Apply opinion modifier *"opinion_returned_changeling"* towards The root scope -> The owner

### Triggers events

- [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`)

## Triggers (2)

Events this event fires:

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`) - from option 2
- [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`) - from option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`) <- **this event**
- depth 1: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`)
- depth 1: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`)
- depth 2: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
