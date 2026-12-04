# Grateful Populace

- **Type:** Event
- **ID:** `preftl.2080`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2080](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2080)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Grateful Populace (text key `preftl.2080.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_happy_reunion` ([image](https://www.stnewhorizons.org/pictures/happy_reunion.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Through diligent effort, we have succeeded in curbing the worst effects of the plague on \[Target.GetName\]. However, the true nature of our presence on the planet can no longer be concealed. The population understands they have been saved by another world. Filled with gratitude, they turn their gaze to the stars.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"overwhelming_demand"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
- **Target -> The owner:**
  - **The capital planet:**
    - **Observation Outpost:**
      - Set Event Locked: **no**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *The people of \[Target.GetName\] have an increased opinion of us.* (key `grateful_populace_tt`)

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
  - Apply modifier **"Basking in Gratitude"** for -1 days
- **Target -> The owner:**
  - Apply opinion modifier *"opinion_plague_situation_02"* towards The root scope -> The owner
  - +100 Set Awareness

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
