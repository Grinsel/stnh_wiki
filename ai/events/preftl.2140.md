# Singular Authority

- **Type:** Event
- **ID:** `preftl.2140`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2140](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2140)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Singular Authority (text key `preftl.2140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_progenitor_throne` ([image](https://www.stnewhorizons.org/pictures/progenitor_throne.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The Singularity has arisen on \[Target.GetName\].

After years of exponential growth, today the nodal consciousness achieved full sapience and wasted no time solidifying its authority. With the planet's population reduced to puppet status, many have been forced into subservience. They now exist to provide for the hive.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Organic Singularity

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Organic Singularity
- **Target:**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Austerity Plan"**
  - **Observation Outpost:**
    - Set Event Locked: **no**
- **The owner:**
  - Set country flag *"engineering_insights"*

## Options (1)

1. The natural order holds.

## Option 1 of 1: The natural order holds.

This button text is used if:

- **The owner:**
  - Is a Gestalt Consciousness

Button text: The natural order holds. (key `preftl.2140.a`)

### Effects

- **Target -> The owner:**
  - **If the following is true:**
    - **Not:** Has **Fanatic Authoritarian** ethic
  - **Then do:**
    - Shift Ethic: Fanatic Authoritarian
  - **Set Policy:**
    - Policy: Slavery
    - Option: Allowed
    - Cooldown: **yes**
- **Target:**
  - Apply modifier **"Slaves to the Machine"** for -1 days
- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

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
