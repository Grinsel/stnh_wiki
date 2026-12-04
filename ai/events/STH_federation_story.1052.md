# Klingons depart, furious

- **Type:** Event
- **ID:** `STH_federation_story.1052`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1052](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1052)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Klingons depart, furious (text key `STH_federation_story.1052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_murder` ([image](https://www.stnewhorizons.org/pictures/klingon_murder.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Our failure to offer aid to the Klingons has only further inflamed an already tense situation, the Empire has departed the system and cut communications with us.

Our admiralty have warned us to prepare for the threat of open war with the Klingons.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Options (1)

1. We should prepare.

## Option 1 of 1: We should prepare.

Button text key: `STH_federation_story.1052.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Add Casus Belli:**
    - Type: Cb Honour Revenge
    - Who: Event Target:United Federation Of Planets
    - `days = 600`

## Triggered By (1)

Events that fire this event:

- [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)
- depth 9: [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`)
- depth 10: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`)
- depth 11: [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)
- depth 12: [Klingons depart, furious](https://www.stnewhorizons.org/ai/events/STH_federation_story.1052.md) (`STH_federation_story.1052`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
