# Federation Doctor arrives

- **Type:** Event
- **ID:** `STH_federation_story.1017`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1017](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Federation Doctor arrives (text key `STH_federation_story.1017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_murder4` ([image](https://www.stnewhorizons.org/pictures/klingon_murder4.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The Starfleet captain and their doctor beam over to our Flagship with a set of medical supplies. The doctor immedialy goes to work attempting to save the lives of our injured crew and leadership...

## Options (1)

1. It is all in the doctors hands.

## Option 1 of 1: It is all in the doctors hands.

Button text key: `STH_federation_story.1017.a`

### Effects

- **Randomly choose one of:**
  - **90:**
    - **Modifier:**
      - `factor = 100`
      - Global flag *"galactic_war_YES"* is set
    - **If the following is true:**
      - Country flag *"chancellor_killed"* is set
    - **Then do:**
      - **Pick a random owned leader:**
        - **Where:**
          - Is the ruler
        - Remember this globally as target *"klingon_killed_leader"*
        - **Kill leader:**
          - Show Notification: **yes**
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"AzetburLeader"* is set
        - Remember this as target *"AzetburLeader1"*
      - Assign leader: Target "AzetburLeader1"
    - **If the following is true:**
      - Country flag *"daughter_killed"* is set
    - **Then do:**
      - **Pick a random owned leader:**
        - **Where:**
          - Leader flag *"AzetburLeader"* is set
        - Remember this globally as target *"klingon_killed_leader"*
        - **Kill leader:**
          - Show Notification: **yes**
    - Trigger event [STH_federation_story.1024](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md)
  - **10:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"AzetburLeader"* is set
      - +150 Add Experience
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"changLeader"* is set
      - +150 Add Experience
    - Trigger event [STH_federation_story.1022](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md)

### Triggers events

- [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`)
- [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`)

## Triggered By (1)

Events that fire this event:

- [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`) - via option 1 "Offer help."

## Triggers (2)

Events this event fires:

- [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`) - from option 1
- [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 11.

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
- depth 11: [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
