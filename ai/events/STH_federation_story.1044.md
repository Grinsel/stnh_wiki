# Leaders Saved

- **Type:** Event
- **ID:** `STH_federation_story.1044`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1044](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1044)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Leaders Saved (text key `STH_federation_story.1044.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerAssassinationSaved` ([image](https://www.stnewhorizons.org/pictures/KhitomerAssassinationSaved.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

As the Assassin takes aim to fire, \[ufp_khitomer_captain.GetName\] heroically leaps in front of the shot in a desparate bid to knock the assassin off his aim.

The Assassin is knocked backwards and the rifle blast fires harmlessly passed the gathered leadership. The Assassin is revealed to be a human general disguised as a Klingon, before he is pulled away by security he vows that Chang will complete the mission!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ufp_khitomer_captain"*

## Options (1)

1. Chang is a traitor.

## Option 1 of 1: Chang is a traitor.

Button text key: `STH_federation_story.1044.a`

### Effects

- **The owner:**
  - Massive Political Bundle: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +150 Add Experience
- **The leader:**
  - +250 Add Experience
  - **If the following is true:**
    - **Not:** Has trait **Fleet Admiral**
  - **Then do:**
    - Gain trait: **Fleet Admiral**
    - **If the following is true:**
      - Has trait **Rear Admiral**
    - **Then do:**
      - Lose trait: **Rear Admiral**
- **The fleet:**
  - Set Event Locked: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1054](https://www.stnewhorizons.org/ai/events/STH_federation_story.1054.md)
  - Set country flag *"undiscovered_assassination_failed"*
  - Apply opinion modifier *"opinion_crew_saved"* towards Target "united federation of planets"
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - +150 Add Experience

### Triggers events

- [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1054.md) (`STH_federation_story.1054`)

### Flags set

`undiscovered_assassination_failed`

## Triggered By (1)

Events that fire this event:

- [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`) - via option 1 "Defend the President."

## Triggers (1)

Events this event fires:

- [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1054.md) (`STH_federation_story.1054`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 15.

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
- depth 14: [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`)
- depth 15: [Leaders Saved](https://www.stnewhorizons.org/ai/events/STH_federation_story.1044.md) (`STH_federation_story.1044`) <- **this event**

## Flags set by this event

`undiscovered_assassination_failed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
