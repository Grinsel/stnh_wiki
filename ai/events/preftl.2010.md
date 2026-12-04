# Rampant Contagion

- **Type:** Event
- **ID:** `preftl.2010`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2010](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2010)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Rampant Contagion (text key `preftl.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_ongoing_disaster` ([image](https://www.stnewhorizons.org/pictures/ongoing_disaster.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our efforts to promote the plague on \[Target.GetName\] are bearing fruit. Through discrete contamination of local food sources, the contagion is running rampant. By now, every settlement on the planet has been infected, and the living are too weak to dispose of the dead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (2)

1. Understood.
2. Enough. This suffering must end.

## Option 1 of 2: Understood.

Button text key: `UNDERSTOOD`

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
  - Set country flag *"rampant_contagion"*
- **Target -> The owner:**
  - **Repeat while:**
    - `count = 2`
    - **Random Owned Pop Group:**
      - **Where:**
        - Is Robotic Species: **no**
      - Kill Single Pop: **yes**
  - **The capital planet:**
    - **Add Blocker:**
      - Type: Mass Graves

### Flags set

`rampant_contagion`

## Option 2 of 2: Enough. This suffering must end.

Button text key: `preftl.2010.a`

**Tooltip:** *Ending the plague now will reveal our presence and require a significant investment of resources.* (key `tt_end_the_suffering`)

### Effects

- **The owner:**
  - Huge Fixed Energy Cost: **yes**
  - Set country flag *"eyes_wide_open"*
- **Target -> The owner:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Robotic Species: **no**
    - Kill Single Pop: **yes**
  - **The capital planet:**
    - **Add Blocker:**
      - Type: Mass Graves

### Flags set

`eyes_wide_open`

## Flags set by this event

`eyes_wide_open`, `rampant_contagion`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
