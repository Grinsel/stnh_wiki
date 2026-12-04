# Prisoners escape Rura Penthe

- **Type:** Event
- **ID:** `STH_federation_story.1032`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1032](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Prisoners escape Rura Penthe (text key `STH_federation_story.1032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_rura_penthe_2` ([image](https://www.stnewhorizons.org/pictures/rura_penthe_2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The warden on Rura Penthe has reported that our Federation prisoners have escaped, with the aid of a Starfleet ship. The Federation ambassador has promised to explain all and that the future of the Khitomer Conference is at stake.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Options (2)

1. Ok, but time for a new Warden.
2. It had better be a good reason.

## Option 1 of 2: Ok, but time for a new Warden.

Button text key: `STH_federation_story.1032.a`

### Effects

- Medium Fixed Unity Reward: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Rura Penthe
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - **Kill leader:**
        - Show Notification: **yes**

## Option 2 of 2: It had better be a good reason.

Button text key: `STH_federation_story.1032.b`

### Effects

- Small Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Escape from Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1031.md) (`STH_federation_story.1031`) - via option 1 "Onwards to Khitomer."

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 13.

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
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [Escape from Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1031.md) (`STH_federation_story.1031`)
- depth 13: [Prisoners escape Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1032.md) (`STH_federation_story.1032`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
