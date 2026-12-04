# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.1`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless1` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless1.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

A thick pungent smoke fills the air of the Pujbe' Targh tavern as the walls echo the sound of song and laughter from the gathered warriors. \[Root.GetRulerTitle\] \[Root.GetRulerName\] found the Pujbe' Targh better suited to relieving the stresses of office; fewer Council Members and other nobles found their way to this side of the First City where common soldiers, weaponsmiths and poets dwelt. Those of high birth would drink in the QeylIs Qul where the Gagh was always fresh but the songs rang hollow.

Standing by the vat of Blood Wine \[Root.GetRulerName\] sank a cup into the crimson liquid and drank deep from it.

'I tell you, I can find the sword!', an old woman nearby hisses to a companion who mutters back and walks away. The old woman moves to a table by the wall and hunches over her drink.

'What sword do you seek?' \[Root.GetRulerName\] asks, intrigued. The old woman turns and her face soon twists in recognition.

'You're \[Root.GetRulerTitle\] \[Root.GetRulerName\]! Here!? You honour us...', she raises her cup in salute. Leaning in she says, 'My name is Le'tor and I'll tell you what I seek. Nothing less than the Sword of Kahless.'

'You know where it is?' \[Root.GetRulerName\]'s eyes went wide at the name.

'No, but I know where to start looking. All we need is a ship and I think you have a few of those.' The woman reached into her tunic and pulled forth an ancient looking datapad.

'This is Hur'q, I'm sure it shows the route the petaQ's followed home after we drove them from Qo'nos. This is the key!' she says as she offers the pad to \[Root.GetRulerName\].

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**
- **Not:** Country flag *"sword_of_kahless_intro"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sword_of_kahless_intro"*

## Options (2)

1. We must find the sword.
2. No more than the rambling of a drunk.

## Option 1 of 2: We must find the sword.

Button text key: `STH_klingon_story.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_klingon_story.2](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2.md) after 30 days
- **Begin event chain:**
  - Event Chain: Sword Of Kahless Chain
  - **Target:** THIS

### Triggers events

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2.md) (`STH_klingon_story.2`)

## Option 2 of 2: No more than the rambling of a drunk.

Button text key: `STH_klingon_story.1.b`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_story.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.0.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2.md) (`STH_klingon_story.2`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_story.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.0.md)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`) <- **this event**
- depth 2: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2.md) (`STH_klingon_story.2`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sword_of_kahless_chain`

- **Title:** none in the data
- **Counters:** `sword_of_kahless_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theSwordOfKahless11`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (6):** [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.10.md) (`STH_klingon_story.10`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.21.md) (`STH_klingon_story.21`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.31.md) (`STH_klingon_story.31`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.41.md) (`STH_klingon_story.41`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.51.md) (`STH_klingon_story.51`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)

## Flags set by this event

`sword_of_kahless_intro`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
