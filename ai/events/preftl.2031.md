# Brilliant Banner

- **Type:** Event
- **ID:** `preftl.2031`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2031](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2031)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Brilliant Banner (text key `preftl.2031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_victorious_army` ([image](https://www.stnewhorizons.org/pictures/victorious_army.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The plague on \[Target.GetName\] has run its course, and the faction we backed has succeeded in uniting the population under a single banner. In gratitude for our efforts, the ruling junta has offered to provide us with a commander, one whose skills on the battlefield have proven formidable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove modifier **"Ardent Believers"**
  - Remove country flag *"brilliant_banner"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (1)

1. Might is righteous.

## Option 1 of 1: Might is righteous.

Button text key: `preftl.2031.a`

**Tooltip:** *A skilled Commander agrees to join our empire.* (key `brilliant_banner_tt`)

### Effects

- **The owner:**
  - **Create a new leader:**
    - Class: General
    - Species: Root.Target.Owner.Species
    - Name:
    - +5 Skill
    - Event Leader: **yes**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
  - Apply modifier **"Justified Ends"** for 1080 days
- **Target -> The owner:**
  - +15 Add Awareness

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
