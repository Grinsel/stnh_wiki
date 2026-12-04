# Communion

- **Type:** Event
- **ID:** `preftl.2160`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2160](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2160)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Communion (text key `preftl.2160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_progenitor_throne` ([image](https://www.stnewhorizons.org/pictures/progenitor_throne.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The Singularity has dawned on \[Target.GetName\]. Within hours of its ascension, the hive mind had absorbed more than 90% of the planet's population, and the few individuals who remain are already being hunted down.

We stand witness to the birth of a singular consciousness.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Singular Communion

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Singular Communion
- **Target -> Observation Outpost:**
  - Set Event Locked: **no**
- **The owner:**
  - Set country flag *"engineering_insights"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *\[Target.Owner.GetName\] has been converted into a Hive Mind.* (key `preftl.2160.tt`)

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
- ***Behind the scenes:***
  - **Target:**
    - Remove modifier **"Exponential Growth"**
    - Remove modifier **"Exponential Growth"**
    - Remove modifier **"Austerity Plan"**
    - Remove modifier **"Research Boom"**
    - Remove All Pre Ftl Buildings: **yes**
    - Set Carrier Flag: Organic Singularity Communion
  - **Target -> The owner:**
    - Shift Ethic: Gestalt Consciousness
    - **Change government:**
      - Authority: Hive Mind
      - Remove Invalid Civics: **yes**
      - Civics:
    - **The species:**
      - **Modify Species:**
        - Species: This
        - Gain trait: **Hive-Minded**
        - Lose trait: **Self-Modified**
        - Lose trait: **Latent Psionic**
        - Lose trait: **Psionic**
        - Change Scoped Species: **no**
        - **Effect:**
          - Remember this as target *"convert_to_species"*
    - **Every Owned Pop Group:**
      - **Where:**
        - Is Robotic Species: **no**
      - Change Species: Event Target:Convert To Species
    - **Ruler:**
      - **Kill leader:**
        - Show Notification: **no**
    - Add Pre Ftl Buildings: **yes**
    - **Randomly choose one of:**
      - **20:**
        - **If the following is true:**
          - **The owner:**
            - **Not:** Has valid civic: **Devouring Swarm**
        - **Then do:**
          - **Change government:**
            - **Civics:**
              - Civic: Devouring Swarm
      - **80:**

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **Target:**
  - Check Planet Employment: **yes**
  - Remove planet flag *"has_on_going_observation_situation"*
- **The owner:**
  - Remove country flag *"had_observation_situation"*
  - Set country flag *"had_observation_situation"* (7200 days)

## Flags set by this event

`engineering_insights`, `had_observation_situation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
