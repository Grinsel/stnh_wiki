# STH_bajoran_mechanics.1000

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.1000`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.1000](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create Saved Leader:**
  - Key: BajoranKai
  - Name:
  - Creator: Root
  - Species: Root.Species
  - Class: Official
  - **Effect:**
    - Remember this globally as target *"bajoranKai"*
    - Promote Bajoran Kai: **yes**
    - Give Bajoran Religion Trait Flag: **yes**
- **Create Saved Leader:**
  - Key: BajoranVedek1
  - Name:
  - Creator: Root
  - Species: Root.Species
  - Class: Official
  - **Effect:**
    - Remember this globally as target *"bajoranVedek1"*
    - Make Vedek: **yes**
    - Give Bajoran Religion Trait Flag: **yes**
- **Create Saved Leader:**
  - Key: BajoranVedek2
  - Name:
  - Creator: Root
  - Species: Root.Species
  - Class: Official
  - **Effect:**
    - Remember this globally as target *"bajoranVedek2"*
    - Make Vedek: **yes**
    - Give Bajoran Religion Trait Flag: **yes**
- **Create Saved Leader:**
  - Key: BajoranVedek3
  - Name:
  - Creator: Root
  - Species: Root.Species
  - Class: Official
  - **Effect:**
    - Remember this globally as target *"bajoranVedek3"*
    - Make Vedek: **yes**
    - Give Bajoran Religion Trait Flag: **yes**

## Triggered By (1)

Events that fire this event:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [`STH_bajoran_mechanics.1000`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.1000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
