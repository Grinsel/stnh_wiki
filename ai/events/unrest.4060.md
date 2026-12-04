# Unrest: \[From.GetAdj\] Interference

- **Type:** Event
- **ID:** `unrest.4060`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4060](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4060)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: \[From.GetAdj\] Interference (text key `unrest.4060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_worrying_signal` ([image](https://www.stnewhorizons.org/pictures/worrying_signal.webp))
- **Source file:** `unrest_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We have become aware of a worrying development on \[target.GetName\]: it appears the \[From.GetName\] is encouraging our local synapses and sub-nodes to develop independent thought and separate themselves from the \[Owner.GetGovernmentName\]. Our planetary thought patterns are seemingly increasingly of the opinion that they would prefer to be part of the \[From.GetName\], rather than remaining within our entity.

**Condition** (this text is used if):

- **The source:**
  - Is a Hive Mind

## Description variant 2 of 4

We have become aware of a worrying development on \[target.GetName\]: it appears the \[From.GetName\] is encouraging our local sub-processors to associate themselves with their own informational network. Disturbingly, they are having some success at this, and local software adaptations are already being made to ensure compatibility with the \[From.GetName\].

**Condition** (this text is used if):

- **The source:**
  - Is Robot Empire: **yes**

## Description variant 3 of 4

The latest intelligence from \[target.GetName\] reports a worrying development: it appears the \[From.GetName\] has pledged considerable support to their rebellion in an attempt to wrest the colony away from us and destabilize our Empire. This will make it harder for us to contain their unrest, and to crush their rebellion should they overthrow our local authorities...

**Condition** (this text is used if):

- **The source:**
  - Is a regular empire
- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 4 of 4

We have become aware of a worrying development on \[target.GetName\]: it appears the \[From.GetName\] has pledged considerable support to their rebellion in an attempt to wrest the colony away from us. This will make it harder for us to contain their misguided separatism and prevent the \[Owner.GetGovernmentName\] from being split...

**Condition** (this text is used if):

- **The source:**
  - Is a regular empire
- **The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `WORRYING`

**Tooltip:** *If the \[target.GetName\] manages to break away from us, they will be absorbed into the \[From.GetName\].* (key `unrest.4060.tooltip`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
