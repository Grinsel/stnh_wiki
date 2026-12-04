# Hebitian Restoration

- **Type:** Event
- **ID:** `STH_cardassian_story.1001`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.1001](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** Hebitian Restoration (text key `STH_cardassian_story.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_hebitianRestoration` ([image](https://www.stnewhorizons.org/pictures/hebitianRestoration.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

The government of the \[cardassian_country.GetName\] has decided to embrace the Oralian religion and the Hebitian culture that dominated Cardassia prior to its emergence as a galactic power. \[cardassian_country.GetRulerTitle\] \[cardassian_country.GetRulerName\] has even go so far as to propose the renaming of the Cardassian race back to the original Hebitian.

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**

## Options (2)

1. Very well, we are Hebitian too.
2. We are Cardassian!

## Option 1 of 2: Very well, we are Hebitian too.

Button text key: `STH_cardassian_story.1001.a`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - **Not:** Country flag *"cardassian_union"* is set

## Option 2 of 2: We are Cardassian!

Button text key: `STH_cardassian_story.1001.b`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Is Species: Cardassian
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Species class is **Humanoid**
        - **Any Owned Pop Group:**
          - Is Species: Cardassian
      - **Random Owned Pop Group:**
        - **Where:**
          - Is Species: Cardassian
        - **The species:**
          - Remember this as target *"cardassian_species"*
    - **Every Owned Pop Group:**
      - **Where:**
        - Is Species: Hebitian
      - Change Species: Event Target:Cardassian Species
    - **Change Dominant Species:**
      - Species: Event Target:Cardassian Species
  - **Otherwise:**
    - **Modify Species:**
      - Species: This
      - Gain trait: **Tomb World Preference**
    - **The species:**
      - **Rename Species:**
        - Name List: Cardassian Name
      - Remember this as target *"cardassian_species"*
    - **Modify Species:**
      - Species: This
      - Lose trait: **Tomb World Preference**
- **Change Dominant Species:**
  - Species: Event Target:Cardassian Species

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1000.md) (`STH_cardassian_story.1000`) - via option 1 "Restore the Hebitian Union.", option 2 "Embrace our Hebitian heritage."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1000.md) (`STH_cardassian_story.1000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1000.md) (`STH_cardassian_story.1000`)
- depth 1: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md) (`STH_cardassian_story.1001`) <- **this event**
- depth 1: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1002.md) (`STH_cardassian_story.1002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
