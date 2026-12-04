# STH_federation_story.1014

- **Type:** Event
- **ID:** `STH_federation_story.1014`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1014](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **65:**
    - **Modifier:**
      - `add = 10`
      - Global flag *"galactic_war_YES"* is set
    - **Modifier:**
      - `add = 5`
      - **For any owned leader where:**
        - Leader flag *"jamesKirk"* is set
        - Has trait **Leader is Escorting a Diplomat**
    - **Modifier:**
      - `add = 5`
      - Country flag *"vi_tuc_reaction_good"* is set
    - Set country flag *"chancellor_killed"*
    - Trigger event [STH_federation_story.1015](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md)
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Set country flag *"chancellor_killed"*
      - Trigger event [STH_federation_story.1015](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md)
  - **25:**
    - **Modifier:**
      - `add = 2`
      - **For any owned leader where:**
        - Leader flag *"jamesKirk"* is set
        - Has trait **Leader is Escorting a Diplomat**
    - **Modifier:**
      - `add = 5`
      - Country flag *"vi_tuc_reaction_good"* is set
    - Set country flag *"daughter_killed"*
    - Trigger event [STH_federation_story.1015](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md)
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Set country flag *"daughter_killed"*
      - Trigger event [STH_federation_story.1015](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md)
  - **5:**
    - **Modifier:**
      - `add = 5`
      - **For any owned leader where:**
        - Leader flag *"jamesKirk"* is set
        - Has trait **Leader is Escorting a Diplomat**
    - **Modifier:**
      - `add = 5`
      - Country flag *"vi_tuc_reaction_bad"* is set
    - Set country flag *"vi_murder_prevented"*
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Set country flag *"vi_murder_prevented"*
      - Trigger event [STH_federation_story.1025](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md)
  - **5:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Set country flag *"vi_murder_prevented"*
      - **Pick a random country:**
        - **Where:**
          - Country flag *"klingon_empire"* is set
        - Trigger event [STH_federation_story.1027](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md)

## Triggered By (1)

Events that fire this event:

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`) - via option 1 "Negotiations start first thing in the morning."

## Triggers (3)

Events this event fires:

- [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`) - from the event's own effects (not a specific option)
- [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`) - from the event's own effects (not a specific option)
- [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md) <- **this event**

## Flags set by this event

`chancellor_killed`, `daughter_killed`, `vi_murder_prevented`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
