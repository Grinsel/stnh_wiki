# Fervent Belief

- **Type:** Event
- **ID:** `preftl.2070`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2070](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2070)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Fervent Belief (text key `preftl.2070.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_shroudwalker_teachers` ([image](https://www.stnewhorizons.org/pictures/shroudwalker_apprentice.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

At last, the plague on \[Target.GetName\] has run its course. The age of prophets has come to an end, and a number of major religions are flourishing. With a renewed sense of meaning, the people have begun to rebuild.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"fervent_belief"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**

## Options (2)

1. Understood.
2. Praise the Divine.

## Option 1 of 2: Understood.

Button text key: `UNDERSTOOD`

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
- **Target -> The owner:**
  - Shift Ethic: Spiritualist
  - **Weighted Random Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
      - **Not:** Has **Spiritualist** ethic
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Spiritualist
      - +100 Amount

## Option 2 of 2: Praise the Divine.

Button text key: `preftl.2026.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Spiritualist** ethic

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - Apply modifier **"Justified Ends"** for -1 days
- **Target -> The owner:**
  - Shift Ethic: Spiritualist
  - **Weighted Random Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
      - **Not:** Has **Spiritualist** ethic
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Spiritualist
      - +100 Amount

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
