# Ancient Contact

- **Type:** Event
- **ID:** `STH_cardassian_story.102`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.102](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.102)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** Ancient Contact (text key `STH_cardassian_story.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `GFX_evt_cardassian_archaeologist` ([image](https://www.stnewhorizons.org/pictures/cardassian_archaeologist.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

A closer examination reveals that an ancient Bajoran vessel did indeed travelled to Cardassia and crashed on arrival all these centuries ago. A remarkable achievement, but one that threatens Cardassian supremacy.

Revealing this information to Bajorans will improve diplomatic relations with them. Alternatively, it is possible to destroy the ships remnant and dispose of the survey team. No one will know.

## Options (2)

1. Notify Bajor.
2. No one needs to know.

## Option 1 of 2: Notify Bajor.

Button text key: `STH_cardassian_story.102.a`

**Tooltip:** *This is the beginning of a beautiful friendship* (key `STH_cardassian_story.102.a.tooltip`)

### Requires

The option can only be picked if:

- **The owner:**
  - **None of the following:**
    - **Any Planet Within Border:**
      - Has Carrier Flag: Planet Bajor

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 12`
    - `min = 150`
    - `max = 1000`
- ***Behind the scenes:***
  - **The owner:**
    - Remember this as target *"cardassian_country"*
    - Set country flag *"lightship_revealed"*
    - Remember this as target *"lightship_revealed"*
  - **Pick a random country:**
    - **Where:**
      - **If the following is true:**
        - **For any country where:**
          - Country flag *"bajoran_republic"* is set
          - **Any Agreement:**
            - Agreement Preset: United Federation of Planets Member World OR Agreement Preset: Member World
      - **Then do:**
        - Country flag *"united_federation_of_planets"* is set
      - **Otherwise, if:**
        - **For any country where:**
          - Country flag *"bajoran_republic"* is set
          - **Any Agreement:**
            - Agreement Preset: Preset Member World Isu OR Agreement Preset: Preset Member World Human Isu
      - **Then do:**
        - Country flag *"interstellar_union"* is set
      - **Otherwise, if:**
        - **For any country where:**
          - Country flag *"bajoran_republic"* is set
          - **Any Agreement:**
            - Agreement Preset: Dominion Member World OR Agreement Preset: Preset Dominion Member Human
      - **Then do:**
        - Country flag *"the_dominion"* is set
      - **Otherwise:**
        - Country flag *"bajoran_republic"* is set
    - Trigger event [STH_cardassian_story.105](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.105.md)
    - Apply opinion modifier *"triggered_opinion_bajoran_lightship"* towards Target "lightship revealed"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - **Any one of:**
    - **The owner:**
      - Country flag *"hebitian_union"* is set
    - **The owner:**
      - Country flag *"hebitian_country"* is set

### Triggers events

- [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.105.md) (`STH_cardassian_story.105`)

### Flags set

`lightship_revealed`

## Option 2 of 2: No one needs to know.

Button text key: `STH_cardassian_story.102.b`

### Effects

- **The owner:**
  - Medium Large Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"lightship_hidden"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - **The owner:**
    - Country flag *"cardassian_union"* is set

### Flags set

`lightship_hidden`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggers (1)

Events this event fires:

- [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.105.md) (`STH_cardassian_story.105`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.102.md) (`STH_cardassian_story.102`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.102.md) (`STH_cardassian_story.102`) <- **this event**
- depth 1: [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.105.md) (`STH_cardassian_story.105`)

## Flags set by this event

`lightship_hidden`, `lightship_revealed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
