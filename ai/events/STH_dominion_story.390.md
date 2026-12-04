# A second class Cardassia?

- **Type:** Event
- **ID:** `STH_dominion_story.390`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.390](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.390)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** A second class Cardassia? (text key `STH_dominion_story.390.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The war does not go well for Cardassia, not only do our troops continue to take the brunt of the attack but now the Dominion continues to take our territory and call it their own, handing it their allies!

The Cardassian Liberation Front seems to be the only element of Cardassia willing to stand up for its people. Do we let them fight alone or does Cardassia fight for its own freedom?!

## Trigger Conditions

The event can only fire if:

- Is a subject/vassal

## Options (2)

1. Cardassia will Fight.
2. We stand with the Founders.

## Option 1 of 2: Cardassia will Fight.

Button text key: `STH_dominion_story.390.a`

### Effects

- **Set Subject Of:**
  - Who: None
- Apply opinion modifier *"opinion_genocide"* towards Target "the dominion"
- Rebellion Remove From Wars: **yes**
- **If the following is true:**
  - Target "quadrant invasion target" exists
- **Then do:**
  - Join War: Event Target:Quadrant Invasion Target
- **Otherwise, if:**
  - Target "united federation of planets" exists
- **Then do:**
  - Join War: Event Target:United Federation Of Planets
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_rebellion"* is set
  - **For every owned fleet:**
    - Transfer ownership to: Target "cardassian union"
  - **For every owned leader:**
    - Transfer ownership to: Target "cardassian union"
  - **For every owned planet:**
    - Transfer ownership to: Target "cardassian union"
  - Destroy country: yes
- **Target "united federation of planets":**
  - Trigger event [STH_dominion_story.391](https://www.stnewhorizons.org/ai/events/STH_dominion_story.391.md) after 1 days
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.392](https://www.stnewhorizons.org/ai/events/STH_dominion_story.392.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x10)** if Canon Mode Activated:

### Triggers events

- [Cardassia United against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.391.md) (`STH_dominion_story.391`)
- [Cardassia Rebels against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.392.md) (`STH_dominion_story.392`)

## Option 2 of 2: We stand with the Founders.

Button text key: `STH_dominion_story.390.b`

## Triggers (2)

Events this event fires:

- [Cardassia United against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.391.md) (`STH_dominion_story.391`) - from option 1
- [Cardassia Rebels against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.392.md) (`STH_dominion_story.392`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`) <- **this event**
- depth 1: [Cardassia United against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.391.md) (`STH_dominion_story.391`)
- depth 1: [Cardassia Rebels against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.392.md) (`STH_dominion_story.392`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
