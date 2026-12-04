# The Occupation must end

- **Type:** Event
- **ID:** `STH_occupation_situation.105`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.105](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** The Occupation must end (text key `STH_occupation_situation.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The time has come to rid our home of the \[bajoran_overlords.GetName\], the resistance cells have made significant inroads into their defences and we have secured an additional number of small ships to supplement our raiders. The Prophets guide us on this path and the path to a free Bajor. Our home will be ours once again.

## Trigger Conditions

The event can only fire if:

- Bajoran Under Cardassian Occupation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remember this as target *"bajoran_overlords"*
  - Set country flag *"bajor_freedom"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Add Casus Belli:**
    - Type: Cb Occupation Subject
    - Who: Event Target:Bajoran Overlords
    - `days = 2000`

## Options (1)

1. Demand the withdrawal of \[bajoran_overlords.GetName\].

## Option 1 of 1: Demand the withdrawal of \[bajoran_overlords.GetName\].

Button text key: `STH_occupation_situation.105.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_occupation_situation.106](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) after 3 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remove country flag *"occupied_country"*
- **For every country:**
  - **Where:**
    - Has communications with Target "cardassian union"
    - **Not:** Is the same as Target "bajoran republic"
  - Trigger event [STH_occupation_situation.102](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.102.md) after 1 days

### Triggers events

- [The Bajoran Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.102.md) (`STH_occupation_situation.102`)
- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)

## Triggered By (1)

Events that fire this event:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) (`STH_occupation_situation.71`) - via option 1 "Rejected, you pathetic fools.", option 2 "Rejected, steal an Orb as punishment."

## Triggers (2)

Events this event fires:

- [The Bajoran Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.102.md) (`STH_occupation_situation.102`) - from option 1
- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`) - from option 1

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`) <- **this event**

## Flags set by this event

`bajor_freedom`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
