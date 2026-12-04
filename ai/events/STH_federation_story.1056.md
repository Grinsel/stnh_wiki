# Stop the Assassins

- **Type:** Event
- **ID:** `STH_federation_story.1056`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1056](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1056)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Stop the Assassins (text key `STH_federation_story.1056.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerAssassination` ([image](https://www.stnewhorizons.org/pictures/KhitomerAssassination.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

After searching throughout the main conference room, the crew notice a locked door overlooking the podiums, a security officer lying unconcious hidden to the side of the room. Rushing into the room \[ufp_khitomer_captain.GetName\] confronts an assassin preparing to fire a sniper at the President and Klingon Chancellor. The attack must be stopped.

## Options (1)

1. Defend the President.

## Option 1 of 1: Defend the President.

Button text key: `STH_federation_story.1056.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 10

### Effects

- **The owner:**
  - Gain Unity -10
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1043](https://www.stnewhorizons.org/ai/events/STH_federation_story.1043.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **35:**
      - **Modifier:**
        - `factor = 10`
        - **The leader:**
          - **Not:** Leader flag *"rura_penthe_survivor"* is set
      - **Modifier:**
        - `factor = 5`
        - **The owner:**
          - Country flag *"daughter_killed"* is set
      - Trigger event [STH_federation_story.1039](https://www.stnewhorizons.org/ai/events/STH_federation_story.1039.md) after 1 days
    - **50:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Leader flag *"rura_penthe_survivor"* is set
      - **Modifier:**
        - `factor = 2`
        - **The owner:**
          - Country flag *"vi_murder_prevented"* is set
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Is Hero: **yes**
      - Trigger event [STH_federation_story.1041](https://www.stnewhorizons.org/ai/events/STH_federation_story.1041.md) after 1 days
    - **15:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Leader flag *"rura_penthe_survivor"* is set
      - **Modifier:**
        - `factor = 2`
        - **The owner:**
          - Country flag *"vi_murder_prevented"* is set
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Has Total Skill: at least 5
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Is Hero: **yes**
      - Trigger event [STH_federation_story.1044](https://www.stnewhorizons.org/ai/events/STH_federation_story.1044.md) after 1 days

### Triggers events

- [Both Leaders Killed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1039.md) (`STH_federation_story.1039`)
- [President Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1041.md) (`STH_federation_story.1041`)
- [Assassin Revealed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1043.md) (`STH_federation_story.1043`)
- [Leaders Saved](https://www.stnewhorizons.org/ai/events/STH_federation_story.1044.md) (`STH_federation_story.1044`)

## Triggered By (1)

Events that fire this event:

- [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`) - via option 1 "We must find the assassin."

## Triggers (4)

Events this event fires:

- [Both Leaders Killed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1039.md) (`STH_federation_story.1039`) - from option 1
- [President Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1041.md) (`STH_federation_story.1041`) - from option 1
- [Assassin Revealed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1043.md) (`STH_federation_story.1043`) - from option 1
- [Leaders Saved](https://www.stnewhorizons.org/ai/events/STH_federation_story.1044.md) (`STH_federation_story.1044`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 14.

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
- depth 12: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`)
- depth 13: [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`)
- depth 14: [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
