# At Least They're Edible

- **Type:** Event
- **ID:** `preftl.2150`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2150](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2150)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** At Least They're Edible (text key `preftl.2150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_analyzing_artifacts` ([image](https://www.stnewhorizons.org/pictures/analyzing_artifacts.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our genetic modification of the nodal consciousness on \[Target.GetName\] has rendered the species useless as a vector for advanced intelligence. It is safe to conclude that the Singularity has been prevented.

While many in the local population continue to use the linked molluscoids for calculation, others have found that the creatures make excellent source of protein.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Edible Computers

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Edible Computers
- **Target:**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Austerity Plan"**
  - Remove modifier **"Research Boom"**
  - **Observation Outpost:**
    - Set Event Locked: **no**
- **The owner:**
  - Set country flag *"engineering_insights"*

## Options (1)

1. Win win.

## Option 1 of 1: Win win.

Button text key: `preftl.2150.a`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- **Target:**
  - **If the following is true:**
    - **The owner:**
      - **Any Owned Species:**
        - Is Archetype: LITHOID
  - **Then do:**
    - **The owner -> The capital planet:**
      - Apply modifier **"Edible Machines"** for -1 days
  - **Otherwise:**
    - **The owner -> The capital planet:**
      - Apply modifier **"Edible Machines"** for -1 days

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **The owner:**
  - Remove country flag *"had_observation_situation"*
  - Set country flag *"had_observation_situation"* (7200 days)
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`engineering_insights`, `had_observation_situation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
