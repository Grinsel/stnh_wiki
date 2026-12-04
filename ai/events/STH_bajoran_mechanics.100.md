# Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.100`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.100](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Vedek Assembly (text key `STH_bajoran_mechanics.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Kai \[bajoranLeader.GetName\] convenes this year's Commune of the Vedek Assembly, starting a process which will over several days discuss and rule on many matters of the Bajoran faith.

While the Prophets have willed a degree of separation between the Faith and the government, \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s presence at proceedings is a courtesy afforded to the \[Root.GetName\]'s civilian leadership.

**Condition** (this text is used if):

- Target "bajoranLeader" exists
- **Target "bajoranLeader":**
  - Leader flag *"bajoranKai"* is set

## Description variant 2 of 2

While Bajor still awaits the election of a new Kai, Vedek \[bajoranLeader.GetName\] convenes the year's Commune of the Vedek Assembly, starting a process which will over several days discuss and rule on many matters of the Bajoran faith.

While the Prophets have willed a degree of separation between the Faith and the government, \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s presence at proceedings is a courtesy afforded to the \[Root.GetName\]'s civilian leadership.

**Condition** (this text is used if):

- Target "bajoranLeader" exists
- **Target "bajoranLeader":**
  - **Not:** Leader flag *"bajoranKai"* is set

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"bajoran_vedek_assembly_effect"* (600 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bajoranKai"* is set
  - Remember this as target *"bajoranLeader"*
- **If the following is true:**
  - **Not:** Target "bajoranLeader" exists
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranVedek"* is set OR Leader flag *"bajoranRanjen"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10000`
        - Leader flag *"bajoranVedek"* is set
    - Remember this as target *"bajoranLeader"*

## Options (4)

1. Seek spiritual guidance.
2. Make a donation to the Faith.
3. Request to consult an Orb.
4. End session.

## Option 1 of 4: Seek spiritual guidance.

Button text key: `STH_bajoran_mechanics.100.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.101](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)

## Option 2 of 4: Make a donation to the Faith.

Button text key: `STH_bajoran_mechanics.100.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.102](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if
  - **Any one of:**
    - Has Energy Credits: Amount: fewer than 50
    - Has Minerals: Amount: fewer than 50

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`)

## Option 3 of 4: Request to consult an Orb.

Button text key: `STH_bajoran_mechanics.100.searchOrb`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.103](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if
  - Has Unity: Amount: fewer than 50

### Triggers events

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`)

## Option 4 of 4: End session.

Button text key: `STH_bajoran_mechanics.100.d`

## Triggered By (3)

Events that fire this event:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`) - via option 6 "Back."
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`) - via option 4 "Back."
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`) - from option 1
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`) - from option 2
- [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`) - from option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`)
- depth 1: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`) <- **this event**
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`)
- depth 3: [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`)

## Flags set by this event

`bajoran_vedek_assembly_effect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
