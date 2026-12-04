# Trouble brewing on Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.85`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.85](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.85)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Trouble brewing on Bajor (text key `STH_occupation_situation.85.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Our long-range scans have picked up evidence of fighting on the remote world of Bajor, our intelligence reports suggest that the local Bajorans are fighting back against the occupying Cardassian forces that have beset their homeworld for many years.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"supporting_country"*

## Options (2)

1. Condem the Cardassians.
2. This is not our concern.

## Option 1 of 2: Condem the Cardassians.

Button text key: `STH_occupation_situation.85.a`

### Effects

- Set country flag *"bajoran_occupation_freedom_support_empire"*
- Apply opinion modifier *"opinion_insult"* towards Target "cardassian union"
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_medium_boost"* towards Target "supporting country"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if
  - Is Pacifist OR Is Egalitarian

### Flags set

`bajoran_occupation_freedom_support_empire`

## Option 2 of 2: This is not our concern.

Button text key: `STH_occupation_situation.85.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if
  - Is Militarist OR Is Authoritarian OR Has Ai Personality Behaviour: Slaver

## Triggered By (1)

Events that fire this event:

- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.83.md) (`STH_occupation_situation.83`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)
- depth 4: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.83.md) (`STH_occupation_situation.83`)
- depth 5: [Trouble brewing on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.85.md) (`STH_occupation_situation.85`) <- **this event**

## Flags set by this event

`bajoran_occupation_freedom_support_empire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
