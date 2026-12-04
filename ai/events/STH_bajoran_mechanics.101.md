# Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.101`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.101](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Vedek Assembly (text key `STH_bajoran_mechanics.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s request for a private audience with a member of the Faith has been provisionally granted. Scheduling is difficult, but a number of potential appointments are offered.

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bajoranKai"* is set
  - Remember this as target *"bajoranKai"*
- **Pick a random owned leader:**
  - **Where:**
    - IsBajoranReligiousLeader: **yes**
    - **Not:** Leader flag *"bajoranKai"* is set
    - **Not:** Is the same as Target "bajoranKai"
    - **Not:** Leader flag *"bajoran_assembly_option"* is set
  - Remember this as target *"bajoranVedek1"*
  - **Set Timed Leader Flag:**
    - Flag: Bajoran Assembly Option
    - `days = 1`
- **Pick a random owned leader:**
  - **Where:**
    - IsBajoranReligiousLeader: **yes**
    - **Not:** Leader flag *"bajoranKai"* is set
    - **None of these:**
      - Is the same as Target "bajoranKai"
      - Is the same as Target "bajoranVedek1"
    - **Not:** Leader flag *"bajoran_assembly_option"* is set
  - Remember this as target *"bajoranVedek2"*
  - **Set Timed Leader Flag:**
    - Flag: Bajoran Assembly Option
    - `days = 1`
- **Pick a random owned leader:**
  - **Where:**
    - IsBajoranReligiousLeader: **yes**
    - **Not:** Leader flag *"bajoranKai"* is set
    - **None of these:**
      - Is the same as Target "bajoranKai"
      - Is the same as Target "bajoranVedek1"
      - Is the same as Target "bajoranVedek2"
    - **Not:** Leader flag *"bajoran_assembly_option"* is set
  - Remember this as target *"bajoranVedek3"*
  - **Set Timed Leader Flag:**
    - Flag: Bajoran Assembly Option
    - `days = 1`

## Options (7)

1. Humbly request a new list.
2. Kai \[bajoranKai.GetName\].
3. Vedek \[bajoranVedek1.GetName\].
4. Vedek \[bajoranVedek2.GetName\].
5. Vedek \[bajoranVedek3.GetName\].
6. Back.
7. OK

## Option 1 of 7: Humbly request a new list.

Button text key: `STH_bajoran_mechanics.101.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md)
- Gain Influence -5

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)

## Option 2 of 7: Kai \[bajoranKai.GetName\].

Button text key: `STH_bajoran_mechanics.101.b`

### Shows if

The option is only shown if:

- Target "bajoranKai" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.110](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **Blocked** if
  - **Not:** Target "bajoranKai" exists

### Triggers events

- [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

## Option 3 of 7: Vedek \[bajoranVedek1.GetName\].

Button text key: `STH_bajoran_mechanics.101.c`

### Shows if

The option is only shown if:

- Target "bajoranVedek1" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.110](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

## Option 4 of 7: Vedek \[bajoranVedek2.GetName\].

Button text key: `STH_bajoran_mechanics.101.d`

### Shows if

The option is only shown if:

- Target "bajoranVedek2" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.110](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

## Option 5 of 7: Vedek \[bajoranVedek3.GetName\].

Button text key: `STH_bajoran_mechanics.101.e`

### Shows if

The option is only shown if:

- Target "bajoranVedek3" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.110](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)

## Option 6 of 7: Back.

Button text key: `STH_bajoran_mechanics.101.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.100](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md)

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)

## Option 7 of 7: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- Is AI-controlled

## Triggered By (2)

Events that fire this event:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) - via option 1 "Seek spiritual guidance."
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`) - via option 1 "Humbly request a new list."

## Triggers (3)

Events this event fires:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) - from option 6
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`) - from option 1
- [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md) - from option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`)
- depth 1: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`) <- **this event**
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`)
- depth 3: [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`)

## Flags set by this event

`bajoran_assembly_option`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
