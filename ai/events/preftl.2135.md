# Uneasy Synergy

- **Type:** Event
- **ID:** `preftl.2135`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2135](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2135)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Uneasy Synergy (text key `preftl.2135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_scientific_experiments` ([image](https://www.stnewhorizons.org/pictures/scientific_experiments.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The first stirrings of an advanced level of consciousness have appeared on \[Target.GetName\]. However, it has become obvious that the nodal consciousness may have its own designs.

In an effort to 'streamline' processes, certain basic amenities have been curtailed. Jobs that were once done by hand are increasingly automated, and local government has found itself unable (or unwilling) to stem the tide of change.

Many of the inhabitants are increasingly uneasy about what is taking place on their world.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Uneasy Synergy

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"engineering_insights"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

### Effects

- **Target:**
  - Apply modifier **"Austerity Plan"**
- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Situation Flag: Uneasy Synergy

## Flags set by this event

`engineering_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
