# Year Zero

- **Type:** Event
- **ID:** `preftl.2205`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2205](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2205)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Year Zero (text key `preftl.2205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_surrender` ([image](https://www.stnewhorizons.org/pictures/surrender.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

In a stunning turn of events, \[Target.Owner.GetRulerName\] has been deposed.

Aligning themselves with several opportunistic generals within the regime, rebel forces succeeded in launching a coordinated, planet-wide attack. Before the pro-unification commanders knew what was happening, their positions were overwhelmed.

Paraded in chains through the streets of the capital, \[Target.Owner.GetRulerName\] was quickly executed. The victorious rebels have granted the planet's regions the authority to dictate their own affairs. After years of war, a tenuous peace has descended.

**Condition** (this text is used if):

- Has Situation Flag: Power Plays Nwo

## Description variant 2 of 2

\[Target.Owner.GetRulerName\] has been deposed.

Paraded in chains through the streets of the capital, the former warlord was quickly executed. The victorious rebels have granted the planet's regions the authority to dictate their own affairs. After years of war, a tenuous peace has descended.

**Condition** (this text is used if):

- Has Situation Flag: Total Revolution Nwo

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Year Zero Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Year Zero Nwo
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
3. In time they may come to miss \[Target.Owner.GetRulerName\].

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

- Current Situation Approach: Aid Rebels

### Effects

- **The owner:**
  - Apply modifier **"Unfettered Flags"** for 3600 days
- **If the following is true:**
  - **Target -> The owner:**
    - **Not:** Current Awareness Level: Full
- **Then do:**
  - **The owner:**
    - **Add Observation Insight Effect:**
      - +10 VALUE
      - OUTPOST: Root.Target.Observation Outpost

## Option 3 of 3: In time they may come to miss \[Target.Owner.GetRulerName\].

Button text key: `preftl.2205.a`

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Leader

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
  - Shift Ethic: Egalitarian
  - **Pop Group Transfer Ethic:**
    - ETHOS: Egalitarian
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
  - ***Behind the scenes:***
    - **The owner:**
      - **Ruler:**
        - Exile leader as: deposed_nwo_ruler
      - **Create a new leader:**
        - Class: Official
        - Species: This
        - Name:
        - +1 Skill
      - Set Leader: Last Created Leader
      - **Every Owned Army:**
        - Remove Army: **yes**
      - **The capital planet:**
        - **Observation Outpost:**
          - Set Event Locked: **no**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
