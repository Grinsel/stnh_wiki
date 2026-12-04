# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.2`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:swordOfKahless1Target`
- **Picture:** `sth_GFX_evt_theSwordOfKahless2` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless2.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Spending nearly a month analysis the Hur'q datapad, the \[Root.GetRulerTitle\] and a few trusted members of the House of \[Root.GetRulerName\] have at last uncovered a clue to the location of the Sword.

The pad contains logistics documentation for the Hur'q invasion forces just prior to their expulsion from Qo'nos, following their supply lines back may lead us to the sword they stole.

Most of the data is corrupted or encrypted beyond our technology to unlock, however one of the few accessible files points to abandoned base here in our own system. The base was located on the aptly named moon of Veqlargh, Hur'q.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: QonosSystemHurq
  - Remember this as target *"swordOfKahless1Target"*

## Options (1)

1. Launch the expedition.

## Option 1 of 1: Launch the expedition.

Button text key: `STH_klingon_story.2.a`

### Effects

- **Target "swordOfKahless1Target":**
  - Create Archaeological Site: Sword of Kahless

## Triggered By (1)

Events that fire this event:

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`) - via option 1 "We must find the sword."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_story.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.0.md)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`)
- depth 2: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2.md) (`STH_klingon_story.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
