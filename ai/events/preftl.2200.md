# Grip of the Autarch

- **Type:** Event
- **ID:** `preftl.2200`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2200](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2200)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Grip of the Autarch (text key `preftl.2200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_grand_speech` ([image](https://www.stnewhorizons.org/pictures/grand_speech.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

In a stunning display of strategy, \[Target.Owner.GetRulerName\] has crushed the planet's resistance. Sleeper agents in the rebel ranks precipitated a coordinated and planet-wide attack. Before the rebel generals knew what was happening, their positions were overwhelmed.

\[Target.GetName\] is now a unified world.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Autarch Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Autarch Nwo
- **Target -> The owner:**
  - **Every Owned Army:**
    - Remove Army: **yes**
  - **The capital planet:**
    - **Observation Outpost:**
      - Set Event Locked: **no**
- **If the following is true:**
  - **Target -> The owner:**
    - **Not:** Current Awareness Level: Full
- **Then do:**
  - **The owner:**
    - Set country flag *"society_insights"*
    - **Set Predictive Observation Insight:**
      - +10 VALUE

## Options (3)

1. Understood.
2. Excellent.
3. May the fallen be remembered.

## Option 1 of 3: Understood.

Button text key: `UNDERSTOOD`

### Shows if

The option is only shown if:

- Current Situation Approach: Watch and Learn

### Effects

- **If the following is true:**
  - **Target -> The owner:**
    - **Not:** Current Awareness Level: Full
- **Then do:**
  - **The owner:**
    - **Add Observation Insight Effect:**
      - +10 VALUE
      - OUTPOST: Root.Target.Observation Outpost

## Option 2 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Leader

### Effects

- **The owner:**
  - Apply modifier **"Autarch Triumphant"** for 3600 days
- **If the following is true:**
  - **Target -> The owner:**
    - **Not:** Current Awareness Level: Full
- **Then do:**
  - **The owner:**
    - **Add Observation Insight Effect:**
      - +1 VALUE
      - OUTPOST: Root.Target.Observation Outpost

## Option 3 of 3: May the fallen be remembered.

Button text key: `preftl.2200.a`

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Rebels

### Effects

- **If the following is true:**
  - **Target -> The owner:**
    - **Not:** Current Awareness Level: Full
- **Then do:**
  - **The owner:**
    - **Add Observation Insight Effect:**
      - +10 VALUE
      - OUTPOST: Root.Target.Observation Outpost

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target -> The owner:**
  - Shift Ethic: Fanatic Authoritarian
  - **Pop Group Transfer Ethic:**
    - ETHOS: Authoritarian
    - +100 Amount
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
- Destroy Situation: This
- Remove global flag *"ongoing_nwo_situation"*
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
