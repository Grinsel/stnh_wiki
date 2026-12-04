# Nominations to the Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.10`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.10](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Nominations to the Vedek Assembly (text key `STH_bajoran_mechanics.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

The Vedek Assembly will sometimes fill its ranks from those deemed worthy among the civilian population. The nomination of a talented administrator or defender of the Faith is seen as a noble calling for the individual selected.

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - Remember this as target *"vedekCandidate1"*
- **Pick a random owned leader:**
  - **Where:**
    - **None of these:**
      - Target "vedekCandidate1" exists AND Is the same as Target "vedekCandidate1"
  - Remember this as target *"vedekCandidate2"*
- **Pick a random owned leader:**
  - **Where:**
    - **None of these:**
      - Target "vedekCandidate1" exists AND Is the same as Target "vedekCandidate1"
      - Target "vedekCandidate2" exists AND Is the same as Target "vedekCandidate2"
  - Remember this as target *"vedekCandidate3"*

## Options (4)

1. Nominate \[vedekCandidate1.GetName\].
2. Nominate \[vedekCandidate2.GetName\].
3. Nominate \[vedekCandidate3.GetName\].
4. Allow Vedeks to choose among their own.

## Option 1 of 4: Nominate \[vedekCandidate1.GetName\].

Button text key: `STH_bajoran_mechanics.10.a`

### Shows if

The option is only shown if:

- Target "vedekCandidate1" exists

### Effects

- ***Behind the scenes:***
  - **Target "vedekCandidate1":**
    - Remember this as target *"selectedVedekCandidate"*
  - Transfer Vedek Candidate: **yes**
- Medium Fixed Unity Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Nominate \[vedekCandidate2.GetName\].

Button text key: `STH_bajoran_mechanics.10.b`

### Shows if

The option is only shown if:

- Target "vedekCandidate2" exists

### Effects

- ***Behind the scenes:***
  - **Target "vedekCandidate2":**
    - Remember this as target *"selectedVedekCandidate"*
  - Transfer Vedek Candidate: **yes**
- Medium Fixed Unity Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 3 of 4: Nominate \[vedekCandidate3.GetName\].

Button text key: `STH_bajoran_mechanics.10.c`

### Shows if

The option is only shown if:

- Target "vedekCandidate3" exists

### Effects

- ***Behind the scenes:***
  - **Target "vedekCandidate3":**
    - Remember this as target *"selectedVedekCandidate"*
  - Transfer Vedek Candidate: **yes**
- Medium Fixed Unity Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 4: Allow Vedeks to choose among their own.

Button text key: `STH_bajoran_mechanics.10.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`)

## Triggers (1)

Events this event fires:

- [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`) - from option 4

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md)
- depth 1: [Death of Vedek \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.6.md) (`STH_bajoran_mechanics.6`)
- depth 2: [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`)
- depth 3: [Nominations to the Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.10.md) (`STH_bajoran_mechanics.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
