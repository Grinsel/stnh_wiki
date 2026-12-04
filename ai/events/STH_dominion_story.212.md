# Unable to uncover the attackers

- **Type:** Event
- **ID:** `STH_dominion_story.212`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.212](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.212)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Unable to uncover the attackers (text key `STH_dominion_story.212.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Despite sifting through the logs, sensor readings and accounts from those involved we were unable to identify who has been attacking our fleets, we must continue to maintain extreme caution whilst on the far side of the wormhole.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "the dominion":**
  - Trigger event [STH_dominion_story.219](https://www.stnewhorizons.org/ai/events/STH_dominion_story.219.md) after 3 days

## Options (1)

1. All fleets must travel at alert status.

## Option 1 of 1: All fleets must travel at alert status.

Button text key: `STH_dominion_story.212.a`

### Effects

- Set country flag *"dominion_target_uncovered"*

### Flags set

`dominion_target_uncovered`

## Triggers (1)

Events this event fires:

- [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.219.md) (`STH_dominion_story.219`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [The Dominion behind the attacks](https://www.stnewhorizons.org/ai/events/STH_dominion_story.211.md) (`STH_dominion_story.211`)
- depth 14: [Offer for a truce received](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) (`STH_dominion_story.216`)
- depth 15: [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.218.md) (`STH_dominion_story.218`)
- depth 16: [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.219.md) (`STH_dominion_story.219`)
- depth 17: [Unable to uncover the attackers](https://www.stnewhorizons.org/ai/events/STH_dominion_story.212.md) (`STH_dominion_story.212`) <- **this event**

## Flags set by this event

`dominion_target_uncovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
