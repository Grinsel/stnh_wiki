# Survival of the Fittest

- **Type:** Event
- **ID:** `preftl.2011`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2011](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2011)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Survival of the Fittest (text key `preftl.2011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_ongoing_disaster` ([image](https://www.stnewhorizons.org/pictures/ongoing_disaster.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our efforts to promote the plague on \[Target.GetName\] have borne fruit. The contagion is running rampant, and the dead are left to fester in the streets.

However, a significant percentage of the population possesses a natural immunity to the disease. Further study of their genome could be useful in our own immunology research.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"survival_fittest"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (1)

1. Procure a sample.

## Option 1 of 1: Procure a sample.

Button text key: `preftl.2011.a`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- **Target -> The owner:**
  - **If the following is true:**
    - **The species:**
      - **Not:** Has trait **Extremely Adaptive**
  - **Then do:**
    - **Modify Species:**
      - Gain trait: **Extremely Adaptive**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Robotic Species: **no**
    - Kill Single Pop: **yes**
  - +15 Add Awareness

## Flags set by this event

`society_insights`, `survival_fittest`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
