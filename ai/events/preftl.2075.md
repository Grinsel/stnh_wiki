# Lords of the Battlefield

- **Type:** Event
- **ID:** `preftl.2075`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2075](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2075)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Lords of the Battlefield (text key `preftl.2075.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_khan_throne_room` ([image](https://www.stnewhorizons.org/pictures/khan_throne_room.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The plague on \[Target.GetName\] has run its course. The age of warlords has come to an end, and a number of warrior societies are flourishing. Grateful to be alive, the people look to their leaders for strong and determined rule.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"lords_of_the_battlefield"*
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE
- **Target:**
  - **Observation Outpost:**
    - Set Event Locked: **no**

## Options (2)

1. Understood.
2. Might is righteous.

## Option 1 of 2: Understood.

Button text key: `UNDERSTOOD`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Militarist** ethic
    - Has **Fanatic Militarist** ethic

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
- **Target:**
  - Remove modifier **"Ragged Flags"**
- **Target -> The owner:**
  - **If the following is true:**
    - **Not:** Has **Militarist** ethic
  - **Then do:**
    - Shift Ethic: Militarist
    - **Weighted Random Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +100 Amount
  - **If the following is true:**
    - Has **Militarist** ethic
  - **Then do:**
    - Shift Ethic: Fanatic Militarist
    - **Weighted Random Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +100 Amount
  - **If the following is true:**
    - Has **Fanatic Militarist** ethic
  - **Then do:**
    - **Every Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +0.1 PERCENTAGE

## Option 2 of 2: Might is righteous.

Button text key: `preftl.2031.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - Apply modifier **"Justified Ends"** for -1 days
- **Target:**
  - Remove modifier **"Ragged Flags"**
- **Target -> The owner:**
  - **If the following is true:**
    - **Not:** Has **Militarist** ethic
  - **Then do:**
    - Shift Ethic: Militarist
    - **Weighted Random Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +100 Amount
  - **If the following is true:**
    - Has **Militarist** ethic
  - **Then do:**
    - Shift Ethic: Fanatic Militarist
    - **Weighted Random Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +100 Amount
  - **If the following is true:**
    - Has **Fanatic Militarist** ethic
  - **Then do:**
    - **Every Owned Pop Group:**
      - **Where:**
        - Has Any Ethic: **yes**
        - **Not:** Has **Militarist** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Militarist
        - +0.1 PERCENTAGE

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
