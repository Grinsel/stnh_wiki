# The Bajoran Resistance

- **Type:** Event
- **ID:** `STH_occupation_situation.60`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.60](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** The Bajoran Resistance (text key `STH_occupation_situation.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

My fellow Bajorans! It is time that we stood up and rid ourselves of the oppressing force that is the Cardassian Union, for too long they have stolen our lands, our culture, and our lives, I say no more! We must resist, for a free Bajor for every Bajoran!

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - IsBajoranReligiousLeader: **no**
    - **Not:** Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"shakaaredon"* is set
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"kiranerys"* is set
    - **Modifier:**
      - `factor = 10`
      - Has trait **Resistance Fighter**
  - Remember this as target *"resistance_leader"*

## Options (2)

1. The Bajoran Resistance.
2. Cardassia is too strong.

## Option 1 of 2: The Bajoran Resistance.

Button text key: `STH_occupation_situation.60.a`

### Effects

- **Target "resistance leader":**
  - +200 Add Experience
  - **If the following is true:**
    - **Not:** Has trait **Resistance Fighter**
  - **Then do:**
    - Gain trait: **Resistance Fighter**
- Set country flag *"bajoran_republic_resistance_movement"*
- Sth Bajoran Occupation Set Resistance: **yes**
- Sth Bajoran Occupation Add Progress 2: **yes**
- Remove modifier **"Puppet State"**
- Apply modifier **"Bajoran Resistance"** for 50 years
- **The capital planet:**
  - Apply modifier **"Bajoran Resistance Cells"** for -1 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.61](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.61.md) after 5 days

### Triggers events

- [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.61.md) (`STH_occupation_situation.61`)

### Flags set

`bajoran_republic_resistance_movement`

## Option 2 of 2: Cardassia is too strong.

Button text key: `STH_occupation_situation.60.b`

### Effects

- Sth Bajoran Occupation Abort: **yes**
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.63](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.63.md) after 5 days

### Triggers events

- [Bajor is ours](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.63.md) (`STH_occupation_situation.63`)

## Triggers (2)

Events this event fires:

- [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.61.md) (`STH_occupation_situation.61`) - from option 1
- [Bajor is ours](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.63.md) (`STH_occupation_situation.63`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.60.md) (`STH_occupation_situation.60`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.60.md) (`STH_occupation_situation.60`) <- **this event**
- depth 1: [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.61.md) (`STH_occupation_situation.61`)
- depth 1: [Bajor is ours](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.63.md) (`STH_occupation_situation.63`)
- depth 2: [Bajor Rises Up](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.62.md) (`STH_occupation_situation.62`)

## Flags set by this event

`bajoran_republic_resistance_movement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
