# Tantalus Device

- **Type:** Event
- **ID:** `STH_relics_flavour.2101`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2101](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Tantalus Device (text key `STH_relics_flavour.2101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tantalusDevice` ([image](https://www.stnewhorizons.org/pictures/tantalusDevice.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Sometimes a leader arises with the capacity to shape the destiny of their entire people, to forge enduring alliances between old foes. Or a scientist emerges with an instinct for discovery, pushing forward the boundaries of knowledge for the betterment of their people.

And sometimes these visionaries are not \[Root.GetSpeciesAdj\].

Using the Tantalus Device, we can ensure the removal of these leaders before they become a serious threat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Remember this as target *"leaderKillCandidatePrior"*
- **Random Neighbor Country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate1"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Target "leaderKillCandidate1" exists AND Is the same as Target "leaderKillCandidate1"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate2"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Target "leaderKillCandidate1" exists AND Is the same as Target "leaderKillCandidate1"
      - Target "leaderKillCandidate2" exists AND Is the same as Target "leaderKillCandidate2"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate3"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Target "leaderKillCandidatePrior" exists AND Is the same as Target "leaderKillCandidatePrior"
      - Target "leaderKillCandidate1" exists AND Is the same as Target "leaderKillCandidate1"
      - Target "leaderKillCandidate2" exists AND Is the same as Target "leaderKillCandidate2"
      - Target "leaderKillCandidate3" exists AND Is the same as Target "leaderKillCandidate3"
      - Is the same as Root
  - Remember this as target *"leaderKillCandidate4"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Set country flag *"leaderKillCandidateTemp"*
- **For every country:**
  - **Where:**
    - Country flag *"leaderKillCandidate@Root"* is set
  - Remove country flag *"leaderKillCandidate@Root"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"leaderKillCandidateTemp"* is set
  - Remove country flag *"leaderKillCandidateTemp"*
  - Set country flag *"leaderKillCandidate@Root"*

## Options (6)

1. Target the \[leaderKillCandidatePrior.GetName\].
2. Target the \[leaderKillCandidate1.GetName\].
3. Target the \[leaderKillCandidate2.GetName\].
4. Target the \[leaderKillCandidate3.GetName\].
5. Target the \[leaderKillCandidate4.GetName\].
6. Request a new dossier of targets.

## Option 1 of 6: Target the \[leaderKillCandidatePrior.GetName\].

Button text key: `STH_relics_flavour.2101.g`

### Requires

The option can only be picked if:

- Target "leaderKillCandidatePrior" exists

### Shows if

The option is only shown if:

- Target "leaderKillCandidatePrior" exists

### Effects

- ***Behind the scenes:***
  - **Target "leaderKillCandidatePrior":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_relics_flavour.2105](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md)

### Triggers events

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)

### Flags set

`leaderKillCandidate@Root`

## Option 2 of 6: Target the \[leaderKillCandidate1.GetName\].

Button text key: `STH_relics_flavour.2101.a`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate1" exists

### Shows if

The option is only shown if:

- Target "leaderKillCandidate1" exists

### Effects

- ***Behind the scenes:***
  - **Target "leaderKillCandidate1":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_relics_flavour.2105](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md)

### Triggers events

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)

### Flags set

`leaderKillCandidate@Root`

## Option 3 of 6: Target the \[leaderKillCandidate2.GetName\].

Button text key: `STH_relics_flavour.2101.b`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate2" exists

### Shows if

The option is only shown if:

- Target "leaderKillCandidate2" exists

### Effects

- ***Behind the scenes:***
  - **Target "leaderKillCandidate2":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_relics_flavour.2105](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md)

### Triggers events

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)

### Flags set

`leaderKillCandidate@Root`

## Option 4 of 6: Target the \[leaderKillCandidate3.GetName\].

Button text key: `STH_relics_flavour.2101.c`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate3" exists

### Shows if

The option is only shown if:

- Target "leaderKillCandidate3" exists

### Effects

- ***Behind the scenes:***
  - **Target "leaderKillCandidate3":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_relics_flavour.2105](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md)

### Triggers events

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)

### Flags set

`leaderKillCandidate@Root`

## Option 5 of 6: Target the \[leaderKillCandidate4.GetName\].

Button text key: `STH_relics_flavour.2101.d`

### Requires

The option can only be picked if:

- Target "leaderKillCandidate4" exists

### Shows if

The option is only shown if:

- Target "leaderKillCandidate4" exists

### Effects

- ***Behind the scenes:***
  - **Target "leaderKillCandidate4":**
    - Set country flag *"leaderKillCandidate@Root"*
  - Trigger event [STH_relics_flavour.2105](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md)

### Triggers events

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)

### Flags set

`leaderKillCandidate@Root`

## Option 6 of 6: Request a new dossier of targets.

Button text key: `STH_relics_flavour.2101.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.2101](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md)

### Triggers events

- [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`)

## Triggered By (2)

Events that fire this event:

- [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`) - via option 6 "Request a new dossier of targets."
- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`) - via option 2 "Select a new target."

## Triggers (2)

Events this event fires:

- [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`) - from option 6
- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)
- depth 1: [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`) <- **this event**
- depth 1: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`)
- depth 2: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md) (`STH_relics_flavour.2104`)

## Flags set by this event

`leaderKillCandidate@Root`, `leaderKillCandidateTemp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
