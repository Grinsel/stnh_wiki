# Accidental Outbreak

- **Type:** Event
- **ID:** `preftl.2155`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2155](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2155)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Accidental Outbreak (text key `preftl.2155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_disease_outbreak` ([image](https://www.stnewhorizons.org/pictures/disease_outbreak.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our genetic modification of the nodal consciousness on \[Target.GetName\] has rendered the species useless as a vector for advanced intelligence. Unfortunately, the introduction of a novel virus to the water supply has had unexpected complications, first spreading to the local fauna, and then to the planet's sapient population.

While a Singularity-level event has been successfully prevented, there is no doubt we have caused irreparable damage to a burgeoning society.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Accidental Outbreak

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Accidental Outbreak
- **Target:**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Austerity Plan"**
  - Remove modifier **"Research Boom"**
  - **Observation Outpost:**
    - Set Event Locked: **no**
  - **The owner -> The capital planet:**
    - Remember this as target *"accidental_outbreak_planet"*
- **The owner:**
  - Set country flag *"outbreak_perpetrator"*
  - Set country flag *"engineering_insights"*
  - Trigger event [preftl.2001](https://www.stnewhorizons.org/ai/events/preftl.2001.md) after 10 days

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **The owner:**
  - Remove country flag *"had_observation_situation"*
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Triggers (1)

Events this event fires:

- [Outbreak](https://www.stnewhorizons.org/ai/events/preftl.2001.md) (`preftl.2001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.2000`](https://www.stnewhorizons.org/ai/events/preftl.2000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.2000`](https://www.stnewhorizons.org/ai/events/preftl.2000.md)
- depth 1: [Outbreak](https://www.stnewhorizons.org/ai/events/preftl.2001.md) (`preftl.2001`)
- depth 2: [Accidental Outbreak](https://www.stnewhorizons.org/ai/events/preftl.2155.md) (`preftl.2155`) <- **this event**

## Flags set by this event

`engineering_insights`, `outbreak_perpetrator`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
