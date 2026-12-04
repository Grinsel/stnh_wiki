# Walk the Plank

- **Type:** Event
- **ID:** `STH_components.2026`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2026](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Walk the Plank (text key `grand_archive.9010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_captured_leader2` ([image](https://www.stnewhorizons.org/pictures/captured_leader_2.webp))
- **Source file:** `STH_component_events.txt`

## Description

Following the unwillingness of \[from.GetName\] to pay for \[fromfrom.GetHisHer\] return, enemy Commander \[fromfrom.GetName\] remains in our custody. What is to be \[fromfrom.GetHisHer\] fate?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Clone a leader:**
    - **Target:** fromfrom
    - **Effect:**
      - Remember this as target *"executed_commander_by"*
      - *@root = true*
- `event_target:executed_commander_by = true`
- **@Root:**
  - **Kill leader:**
    - Show Notification: **yes**
    - Executed: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:GornSpecies
      - Value: more than 0.3
  - Remember this as target *"gornPlanet"*

## Options (4)

1. Public execution.
2. Release the prisoner on \[this.GetHomeWorldName\].
3. Maintain their incarceration.
4. Give them to the Gorn Infants.

## Option 1 of 4: Public execution.

Button text key: `grand_archive.9010.a`

### Requires

The option can only be picked if:

- **None of these:**
  - Is Xenophile
  - Is Pacifist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`
  - `min = 250`
  - `max = 1500`

## Option 2 of 4: Release the prisoner on \[this.GetHomeWorldName\].

Button text key: `grand_archive.9010.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Is Xenophobe
  - Is Militarist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`

## Option 3 of 4: Maintain their incarceration.

Button text key: `grand_archive.9010.c`

### Effects

- Gain 100 intel on The source

## Option 4 of 4: Give them to the Gorn Infants.

Button text key: `STH_components.2027.gor`

### Requires

The option can only be picked if:

- Target "gornPlanet" exists

### Shows if

The option is only shown if:

- Country flag *"gorn_empire"* is set

### Effects

- **Target "gornPlanet":**
  - **Create Pop Group:**
    - Species: Event Target:GornSpecies
    - `size = 100`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
      - Apply modifier **"Gorn Infant"** for 100 days

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (3)

Events that fire this event:

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) (`STH_components.2024`) - via option 3 "We will not pay."
- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2027.md) (`STH_components.2027`) - via option 3 "We do not negoiate."
- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2029.md) (`STH_components.2029`) - via option 3 "\[fromfrom.GetName\] is lost."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2029.md) (`STH_components.2029`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2029.md) (`STH_components.2029`)
- depth 1: [Walk the Plank](https://www.stnewhorizons.org/ai/events/STH_components.2026.md) (`STH_components.2026`) <- **this event**
- depth 1: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2027.md) (`STH_components.2027`)
- depth 2: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) (`STH_components.2024`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
