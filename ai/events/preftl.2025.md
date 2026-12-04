# Messiah Syndrome

- **Type:** Event
- **ID:** `preftl.2025`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2025](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2025)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Messiah Syndrome (text key `preftl.2025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_shroudwalker_teachers` ([image](https://www.stnewhorizons.org/pictures/shroudwalker_apprentice.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

On \[Target.GetName\], a number of so-called messiahs have appeared. With promises of 'divine deliverance', each of these prophets has amassed a substantial following. On top of the ravages of disease, violent clashes between competing sects are increasingly commonplace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"fervent_belief"*
  - Remove country flag *"religious_mania"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
- **Target -> The owner:**
  - ***Behind the scenes:***
    - **Every Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Spiritualist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Spiritualist
        - +0.1 PERCENTAGE

## Options (2)

1. Understood.
2. The path of divine truth is winding.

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

## Option 2 of 2: The path of divine truth is winding.

Button text key: `preftl.2025.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Spiritualist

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

## Flags set by this event

`fervent_belief`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
