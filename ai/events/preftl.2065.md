# Minds Wide Open

- **Type:** Event
- **ID:** `preftl.2065`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2065](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2065)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Minds Wide Open (text key `preftl.2065.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_friendly_enlightenment` ([image](https://www.stnewhorizons.org/pictures/friendly_enlightenment.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Our response to the plague on \[Target.GetName\] can no longer be concealed. The population now turns their grief-stricken gaze to the stars. We have opened their minds to the truth; what happens next remains to be seen.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"eyes_wide_open"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"eyes_wide_open"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

**Tooltip:** *The people of \[Target.GetName\] have an increased opinion of us.* (key `minds_open_tt`)

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
- **Target -> The owner:**
  - Apply opinion modifier *"opinion_plague_situation_01"* towards The root scope -> The owner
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
