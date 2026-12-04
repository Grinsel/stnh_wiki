# Exponential Growth

- **Type:** Event
- **ID:** `preftl.2120`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2120](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2120)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Exponential Growth (text key `preftl.2120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_infested` ([image](https://www.stnewhorizons.org/pictures/infested.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Progress towards an Organic Singularity on \[Target.GetName\] continues apace.

The nodal consciousness has reorganized much of the planet's agricultural production, increasing crop yields and raising standards of living. Already, the people are relinquishing their decision-making to the biological machine.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Situation Progress: at least 20
    - Current Situation Approach: Promote Singularity
  - **All of:**
    - Situation Progress: at least 40
    - Current Situation Approach: Watch and Learn
- **Not:** Has Situation Flag: Exponential Growth

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"society_insights"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **Target -> The owner:**
  - **If the following is true:**
    - **Any Owned Species:**
      - Is Archetype: LITHOID
  - **Then do:**
    - **The capital planet:**
      - Apply modifier **"Exponential Growth"** for -1 days
  - **Otherwise, if:**
    - **Any Owned Species:**
      - **Not:** Is Archetype: LITHOID
  - **Then do:**
    - **The capital planet:**
      - Apply modifier **"Exponential Growth"** for -1 days
- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Situation Flag: Exponential Growth

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
