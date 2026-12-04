# Time to appoint a new Vedek to the Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.9`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.9](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Time to appoint a new Vedek to the Assembly (text key `STH_bajoran_mechanics.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

With an open seat on the Vedek Assembly time has come to select a new Vedek to join its numbers. The assembled Ranjen, plus notable leaders with strong faith, are available to join the ranks of the Vedek Assembly to serve the people and Prophets.

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"bajoranRanjen"* is set
- **Then do:**
  - **Create a new leader:**
    - Name:
    - Class: Official
    - Species: Root.Species
    - Background Ethic: Spiritualist
    - +2 Skill
    - **Effect:**
      - Make Ranjen: **yes**
      - Remember this as target *"bajoranRanjen1"*
  - **Create a new leader:**
    - Name:
    - Class: Official
    - Species: Root.Species
    - Background Ethic: Spiritualist
    - +2 Skill
    - **Effect:**
      - Make Ranjen: **yes**
      - Remember this as target *"bajoranRanjen2"*
  - **Pick a random owned leader:**
    - **Where:**
      - IsBajoranReligiousLeader: **no**
      - Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic
      - Has Base Skill: at least 3
    - Remember this as target *"bajoranRanjen3"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranRanjen"* is set
    - Remember this as target *"bajoranRanjen1"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranRanjen"* is set
      - **Not:** Is the same as Target "bajoranRanjen1"
    - Remember this as target *"bajoranRanjen2"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranRanjen"* is set
      - **None of these:**
        - Is the same as Target "bajoranRanjen1"
        - Is the same as Target "bajoranRanjen2"
    - Remember this as target *"bajoranRanjen3"*
  - **Pick a random owned leader:**
    - **Where:**
      - IsBajoranReligiousLeader: **no**
      - Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic
      - Has Base Skill: at least 3
    - Remember this as target *"bajoranRanjen4"*

## Options (4)

1. \[bajoranRanjen1.GetName\]'s Pagh is strong.
2. \[bajoranRanjen2.GetName\]'s Pagh is strong.
3. \[bajoranRanjen3.GetName\]'s Pagh is strong.
4. \[bajoranRanjen4.GetName\]'s Pagh is strong.

## Option 1 of 4: \[bajoranRanjen1.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.9.a`

### Shows if

The option is only shown if:

- Target "bajoranRanjen1" exists

### Effects

- **Target "bajoranRanjen1":**
  - Make Vedek: **yes**

## Option 2 of 4: \[bajoranRanjen2.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.9.b`

### Shows if

The option is only shown if:

- Target "bajoranRanjen2" exists

### Effects

- **Target "bajoranRanjen2":**
  - Make Vedek: **yes**

## Option 3 of 4: \[bajoranRanjen3.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.9.c`

### Shows if

The option is only shown if:

- Target "bajoranRanjen3" exists

### Effects

- **Target "bajoranRanjen3":**
  - Make Vedek: **yes**

## Option 4 of 4: \[bajoranRanjen4.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.9.d`

### Shows if

The option is only shown if:

- Target "bajoranRanjen4" exists

### Effects

- **Target "bajoranRanjen4":**
  - Change Leader Class: Official
  - Make Vedek: **yes**

## Triggered By (2)

Events that fire this event:

- [Death of Vedek \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.6.md) (`STH_bajoran_mechanics.6`) - via option 1 "Allow Vedeks to choose among themselves."
- [Nominations to the Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.10.md) (`STH_bajoran_mechanics.10`) - via option 4 "Allow Vedeks to choose among their own."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md)
- depth 1: [Death of Vedek \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.6.md) (`STH_bajoran_mechanics.6`)
- depth 2: [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`) <- **this event**
- depth 3: [Nominations to the Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.10.md) (`STH_bajoran_mechanics.10`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
