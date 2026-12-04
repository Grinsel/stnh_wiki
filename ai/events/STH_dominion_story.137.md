# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.137`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.137](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.137)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.137.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[changeling_empire.GetName\] rejects your pathetic demands. We will annihilate your fleets ship by ship until you return what is ours.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - **Can Declare War:**
      - **Target:** root
      - Attacker War Goal: Wg Conquest
- **Then do:**
  - **Set Relation Flag:**
    - Who: Root
    - Flag: The Hundred War
  - **Add Casus Belli:**
    - Type: Cb Humiliation
    - Who: Root
    - `days = 10000`
  - **Declare War:**
    - **Target:** root
    - Name: Dominion War of Reclamation
    - Attacker War Goal: Wg Humiliation

## Options (3)

1. This is a disaster!
2. We will defend the \[Root.GetName\].
3. \[From.GetName\] threats do not concern us!

## Option 1 of 3: This is a disaster!

Button text key: `STH_dominion_story.137.a`

## Option 2 of 3: We will defend the \[Root.GetName\].

Button text key: `STH_dominion_story.137.b`

## Option 3 of 3: \[From.GetName\] threats do not concern us!

Button text key: `STH_dominion_story.137.c`

## Triggered By (3)

Events that fire this event:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.131.md) (`STH_dominion_story.131`) - via option 2 "Such insolence invites war!"
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.132.md) (`STH_dominion_story.132`) - via option 2 "Such insolence invites war!"
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.133.md) (`STH_dominion_story.133`) - via option 2 "Such insolence invites war!"

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.131.md) (`STH_dominion_story.131`)
- depth 3: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.137.md) (`STH_dominion_story.137`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
