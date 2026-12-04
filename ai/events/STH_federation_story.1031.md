# Escape from Rura Penthe

- **Type:** Event
- **ID:** `STH_federation_story.1031`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1031](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1031)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Escape from Rura Penthe (text key `STH_federation_story.1031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_rura_penthe_2` ([image](https://www.stnewhorizons.org/pictures/rura_penthe_2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Life on the frozen prison world is every bit as challenging as the Klingon's stated it would be, the cold, the guards and the gruelling manual labour are all potential killers. However \[ufp_undiscovered_country_leader_rura_penthe.GetName\] has faced challenged throughout their career. Managing to join forces with another inmate the prisoners were able to escape to the frozen surface of the planet and just as all hope of escape was about to be lost, the familiar tingle of a transporter beam and freedom.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +500 Add Experience
- **The owner:**
  - Set country flag *"rura_penthe_leader_saved"*

## Options (1)

1. Onwards to Khitomer.

## Option 1 of 1: Onwards to Khitomer.

Button text key: `STH_federation_story.1031.a`

### Effects

- **If the following is true:**
  - Ship class is **Military Ship**
- **Then do:**
  - **The leader:**
    - Unassign leader
  - **Target "ufp undiscovered country leader rura penthe":**
    - Transfer ownership to: The root scope -> The owner
    - +250 Add Experience
    - Set leader flag *"rura_penthe_survivor"*
  - **The fleet:**
    - Assign leader: Target "ufp undiscovered country leader rura penthe"
- **Otherwise:**
  - **Target "ufp undiscovered country leader rura penthe":**
    - Transfer ownership to: The root scope -> The owner
    - +250 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1032](https://www.stnewhorizons.org/ai/events/STH_federation_story.1032.md) after 3 days
- **The root scope -> The owner:**
  - Trigger event [STH_federation_story.1053](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) after 1 days

### Triggers events

- [Prisoners escape Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1032.md) (`STH_federation_story.1032`)
- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)

### Flags set

`rura_penthe_survivor`

## Triggers (2)

Events this event fires:

- [Prisoners escape Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1032.md) (`STH_federation_story.1032`) - from option 1
- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`) - from option 1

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
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [Escape from Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1031.md) (`STH_federation_story.1031`) <- **this event**

## Flags set by this event

`rura_penthe_leader_saved`, `rura_penthe_survivor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
