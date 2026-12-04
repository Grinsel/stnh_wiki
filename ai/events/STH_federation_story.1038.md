# Constant as the northern star...

- **Type:** Event
- **ID:** `STH_federation_story.1038`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1038](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1038)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Constant as the northern star... (text key `STH_federation_story.1038.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerGood` ([image](https://www.stnewhorizons.org/pictures/KhitomerGood.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

A small red scope dot dances across the chest of \[ufp_ruler_khitomer.GetName\] unoticed by all except \[khitomer_conf_leader.GetName\], diving for the assassin and knocking them through the overlooking window to the ground below.

Gasps of concern ring out from the conference participants as a Klingon and his sniper rifle fall to the ground, however all is not as it seems, pulling the mask from the Klingon's face to reveal a Starfleet General and with a final triumphant shout the General shouts 'Chang will complete the mission'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"ufp_ruler_khitomer"*

## Options (1)

1. Chang must be stopped.

## Option 1 of 1: Chang must be stopped.

Button text key: `STH_federation_story.1038.a`

### Effects

- **The owner:**
  - Massive Political Bundle: **yes**
- **The fleet:**
  - Set Event Locked: **no**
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
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1055](https://www.stnewhorizons.org/ai/events/STH_federation_story.1055.md)
  - Apply opinion modifier *"assassination_forgiven"* towards Target "united federation of planets"

### Triggers events

- [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1055.md) (`STH_federation_story.1055`)

## Triggered By (1)

Events that fire this event:

- [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`) - via option 1 "We must find the assassin."

## Triggers (1)

Events this event fires:

- [Assassin Captured!](https://www.stnewhorizons.org/ai/events/STH_federation_story.1055.md) (`STH_federation_story.1055`) - from option 1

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
- depth 14: [Constant as the northern star...](https://www.stnewhorizons.org/ai/events/STH_federation_story.1038.md) (`STH_federation_story.1038`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
