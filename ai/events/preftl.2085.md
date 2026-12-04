# Mass Exorcism

- **Type:** Event
- **ID:** `preftl.2085`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2085](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2085)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Mass Exorcism (text key `preftl.2085.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_infiltration_failure` ([image](https://www.stnewhorizons.org/pictures/infiltration_failure.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The worst effects of the plague on \[Target.GetName\] have been contained. However, far from gratitude, the survivors are filled with righteous anger at the 'demonic outsiders' who arrived to pollute their culture. Targeted and stigmatized, our aid workers have been forced to abandon the planet. While not yet fully aware of the truth, the local population now turns a nervous gaze to the stars.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"power_of_faith"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**

## Options (1)

1. Ungrateful beings.

## Option 1 of 1: Ungrateful beings.

Button text key: `preftl.2085.a`

**Tooltip:** *The people of \[Target.GetName\] have a lowered opinion of us.* (key `mass_exorcism_tt`)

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
  - Apply modifier **"Righteous Indignation"** for 1080 days
- **Target -> The owner:**
  - Shift Ethic: Xenophobe
  - **Weighted Random Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
      - **Not:** Has **Spiritualist** ethic
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Spiritualist
      - +100 Amount
  - **Weighted Random Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
      - **Not:** Has **Xenophobe** ethic
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Xenophobe
      - +100 Amount
  - Apply opinion modifier *"opinion_plague_situation_03"* towards The root scope -> The owner
  - +80 Set Awareness

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
