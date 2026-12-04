# Earth, Destroyed !

- **Type:** Event
- **ID:** `STH_united_earth_story.56`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.56](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Earth, Destroyed ! (text key `STH_united_earth_story.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseXindiWeaponSuccess1` ([image](https://www.stnewhorizons.org/pictures/expanseXindiWeaponSuccess1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

\[united_human_remnant.GetSpeciesNamePlural\] and other sympathetic beings across the galaxy are reacting with shock and disbelief, as news of the destruction of their homeworld spreads.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration has expressed alarm.

\[united_human_remnant.GetRulerTitle\] \[united_human_remnant.GetName\] has rallied the \[united_human_remnant.GetSpeciesName\] survivors to form the \[united_human_remnant.GetName\]. Understandably this new state lacks the xenophile outlook of its predecessor...

## Trigger Conditions

The event can only fire if:

- **For any country where:**
  - Country flag *"united_human_remnant"* is set
- **Not:** Country flag *"united_human_remnant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"donatingCountry"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_human_remnant"* is set
  - Remember this globally as target *"united_human_remnant"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth
  - Remember this as target *"solEarth"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nx_01"* is set
  - Remember this as target *"nx_01"*

## Options (4)

1. This does not concern us.
2. Donate 50 energy.
3. Donate 50 minerals.
4. Donate 50 energy and minerals.

## Option 1 of 4: This does not concern us.

Button text key: `STH_united_earth_story.56.a`

## Option 2 of 4: Donate 50 energy.

Button text key: `STH_united_earth_story.56.b`

### Shows if

The option is only shown if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 49
- **Any one of:**
  - Is player-controlled
  - **Opinion:**
    - Who: Event Target:United Human Remnant
    - Value: more than 100

### Effects

- **Target "united human remnant":**
  - Tiny Fixed Energy Reward: **yes**
  - Trigger event [STH_united_earth_story.57](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.57.md) after 2 days
- Tiny Fixed Energy Cost: **yes**

### Triggers events

- [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.57.md) (`STH_united_earth_story.57`)

## Option 3 of 4: Donate 50 minerals.

Button text key: `STH_united_earth_story.56.c`

### Shows if

The option is only shown if:

- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 49
- **Any one of:**
  - Is player-controlled
  - **Opinion:**
    - Who: Event Target:United Human Remnant
    - Value: more than 100

### Effects

- **Target "united human remnant":**
  - Tiny Fixed Minerals Reward: **yes**
  - Trigger event [STH_united_earth_story.58](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.58.md) after 2 days
- Small Fixed Minerals Cost: **yes**

### Triggers events

- [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.58.md) (`STH_united_earth_story.58`)

## Option 4 of 4: Donate 50 energy and minerals.

Button text key: `STH_united_earth_story.56.d`

### Shows if

The option is only shown if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 49
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 49
- **Any one of:**
  - Is player-controlled
  - **Opinion:**
    - Who: Event Target:United Human Remnant
    - Value: more than 150

### Effects

- **Target "united human remnant":**
  - Gain Energy Credits +50, Minerals +50
  - Trigger event [STH_united_earth_story.59](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.59.md) after 2 days
- Gain Energy Credits -50, Minerals -50

### Triggers events

- [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.59.md) (`STH_united_earth_story.59`)

## Triggers (3)

Events this event fires:

- [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.57.md) (`STH_united_earth_story.57`) - from option 2
- [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.58.md) (`STH_united_earth_story.58`) - from option 3
- [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.59.md) (`STH_united_earth_story.59`) - from option 4

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Earth, Destroyed !](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.56.md) (`STH_united_earth_story.56`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Earth, Destroyed !](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.56.md) (`STH_united_earth_story.56`) <- **this event**
- depth 1: [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.57.md) (`STH_united_earth_story.57`)
- depth 1: [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.58.md) (`STH_united_earth_story.58`)
- depth 1: [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.59.md) (`STH_united_earth_story.59`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
