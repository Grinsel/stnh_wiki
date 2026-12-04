# Cardassia Turns on he Dominion

- **Type:** Event
- **ID:** `STH_dominion_story.372`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.372](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.372)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Cardassia Turns on he Dominion (text key `STH_dominion_story.372.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar1` ([image](https://www.stnewhorizons.org/pictures/dominionWar1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Many Cardassians have turned their back on their Dominion masters and formed a group called the Cardassian Liberation Front, they have declared this message to all parties.

Resist today. Resist tomorrow. Resist until the last Dominion soldier has been driven from our soil. For all our Sons and Daughters.

They have reached out to us for support with the pledge to join us against the Dominion.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random War:**
  - **Where:**
    - **Any one of:**
      - Has War Flag: Dominion War
      - **Any War Participant:**
        - Country flag *"the_dominion"* is set
        - Is at war with Target "quadrant invasion target"
  - Remember this as target *"dominion_war_card"*

## Options (2)

1. Cardassia must rise up with us.
2. We do not need them.

## Option 1 of 2: Cardassia must rise up with us.

Button text key: `STH_dominion_story.372.a`

### Effects

- Gain Influence -1500, Unity -1000
- **Target "cardassian rebellion":**
  - **Join War On Side:**
    - War: Event Target:Dominion War Card
    - Side: Event Target:Quadrant Invasion Target
- ***Behind the scenes:***
  - Trigger event [STH_dominion_story.379](https://www.stnewhorizons.org/ai/events/STH_dominion_story.379.md) after 200 days (random delay up to 30 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if Global flag *"galactic_war_YES"* is set

### Triggers events

- [`STH_dominion_story.379`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.379.md)

## Option 2 of 2: We do not need them.

Button text key: `STH_dominion_story.372.b`

## Triggered By (1)

Events that fire this event:

- [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`) - via option 1 "For Cardassia!", option 2 "Become the Rebellion."

## Triggers (1)

Events this event fires:

- [`STH_dominion_story.379`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.379.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 16: [Cardassia Turns on he Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.372.md) (`STH_dominion_story.372`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
