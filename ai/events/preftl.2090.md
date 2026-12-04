# Fountain of Youth

- **Type:** Event
- **ID:** `preftl.2090`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2090](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2090)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Fountain of Youth (text key `preftl.2090.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_scientific_experiments` ([image](https://www.stnewhorizons.org/pictures/scientific_experiments.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The plague on \[Target.GetName\] has finally run its course. More importantly, our study of the population's enhanced immunity is complete, and a choice must now be made: should the benefits of this research be applied exclusively to our ruling class, or the population as a whole? Increasing the longevity of our leaders is certainly attractive, while a grateful populace carries blessings of its own.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"enhanced_immunity"*
  - Set country flag *"society_insights"*
- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**

## Options (2)

1. Our leaders will thrive.
2. Our population comes first.

## Option 1 of 2: Our leaders will thrive.

Button text key: `preftl.2090.a`

### Effects

- **The owner:**
  - Apply modifier **"Rejuvenated Leadership"** for -1 days
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Option 2 of 2: Our population comes first.

Button text key: `preftl.2090.b`

### Effects

- **The owner:**
  - Apply modifier **"Rejuvenated Populace"** for -1 days
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
