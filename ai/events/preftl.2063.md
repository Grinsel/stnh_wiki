# Silent World

- **Type:** Event
- **ID:** `preftl.2063`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2063](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2063)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Silent World (text key `preftl.2063.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_disease_outbreak` ([image](https://www.stnewhorizons.org/pictures/disease_outbreak.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

On \[Target.GetName\], winds whisper across the empty plains. Dwellings that once housed whole families now stand lifeless and forlorn.

The planet's population has been eliminated. At long last, the plague has run its course.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Robotic Species: **no**
    - Kill Single Pop: **yes**
- **The owner:**
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*
  - **Observation Outpost:**
    - Dismantle: **yes**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
