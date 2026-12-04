# Time for a free Cardassia

- **Type:** Event
- **ID:** `STH_dominion_story.351`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.351](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.351)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Time for a free Cardassia (text key `STH_dominion_story.351.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassian_ship` ([image](https://www.stnewhorizons.org/pictures/cardassian.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Resist today. Resist tomorrow. Resist until the last Dominion soldier has been driven from our soil. For all our Sons and Daughters.

## Options (1)

1. For Cardassia!

## Option 1 of 1: For Cardassia!

Button text key: `STH_dominion_story.351.a`

### Effects

- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as The root scope
  - Remove War Participant: Root
- **If the following is true:**
  - **For any war where:**
    - **Any one of:**
      - Has War Flag: Dominion War
      - **Any War Participant:**
        - Country flag *"the_dominion"* is set
        - Is at war with Target "quadrant invasion target"
- **Then do:**
  - Join War: Event Target:Quadrant Invasion Target
  - **Set War Goal:**
    - Type: Wg Quadrant Invasion Defence
    - **Target:** this
    - Enemy: Event Target:The Dominion

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.354`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.354.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- depth 12: [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`)
- depth 13: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.361.md) (`STH_dominion_story.361`)
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)
- depth 15: [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`)
- depth 16: [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`)
- depth 17: [`STH_dominion_story.354`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.354.md)
- depth 18: [Time for a free Cardassia](https://www.stnewhorizons.org/ai/events/STH_dominion_story.351.md) (`STH_dominion_story.351`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
