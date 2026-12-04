# True Prophet

- **Type:** Event
- **ID:** `preftl.2026`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2026](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2026)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** True Prophet (text key `preftl.2026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_shroudwalker_teachers` ([image](https://www.stnewhorizons.org/pictures/shroudwalker_apprentice.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

At last, the plague on \[Target.GetName\] has run its course, and our work there has been rewarded: the survivors have rallied around a prophet of the true faith. In gratitude, the priesthood is willing to provide us with a working emissary, whose skills as an official are said to be formidable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove modifier **"Ardent Believers"**
  - Remove country flag *"true_prophet"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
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

## Options (1)

1. Praise the Divine.

## Option 1 of 1: Praise the Divine.

Button text key: `preftl.2026.a`

**Tooltip:** *A skilled Official agrees to join our empire.* (key `true_prophet_tt`)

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
  - Apply modifier **"Justified Ends"** for 1080 days
  - **Create a new leader:**
    - Class: Official
    - Species: Root.Target.Owner.Species
    - Name:
    - +5 Skill
    - **Traits:**
      - Trait: Fervent Believer
    - Event Leader: **yes**
    - **Effect:**
      - Set leader flag *"true_prophet"*
- **Target -> The owner:**
  - +15 Add Awareness

### Flags set

`true_prophet`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`, `true_prophet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
