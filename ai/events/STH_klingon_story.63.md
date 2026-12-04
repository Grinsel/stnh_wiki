# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.63`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.63](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.63)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless10` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless10.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

It has been several weeks since the expedition force under \[Root.GetLeaderName\] signalled the Imperial Fleet that they had located the Sword of Kahless. The armada sent to \[From.From.GetName\] to escort the blade back to the homeworld raced through the stars, and now at last an honour guard has beamed into the Council Chambers hand it to \[Root.Owner.GetRulerTitle\] \[Root.Owner.GetRulerName\].

As the transport cycle finishes it is clear that something is wrong. \[Root.GetLeaderName\] and a force of fifty warriors storm through the hall, cutting aside all in their path. Within moments \[Root.GetLeaderName\] is before \[Root.Owner.GetRulerTitle\] \[Root.Owner.GetRulerName\] with the Sword of Kahless at the \[Root.Owner.GetRulerTitle\]'s throat.

'Kahless chose ME!' \[Root.GetLeaderName\] bellows. 'You should feel honoured to die by his blade!'.

In the hours that passed news spread throughout the homeworld. The Sword has returned, but in the hands of an usurper more concerned with science than combat.

Immediately it is clear that not all are happy to see the Sword remain in \[Root.GetLeaderName\]'s hands. Fighting breaks out between a number of smaller houses, and the Imperial Fleet remains vigilant against the threat of civil war.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"usurpingOfficer"*

## Options (1)

1. What would Kahless do?

## Option 1 of 1: What would Kahless do?

Button text key: `STH_klingon_story.63.a`

### Effects

- ***Behind the scenes:***
- **The leader:**
  - Gain trait: **Reviled**
- **The owner:**
  - Apply modifier **"The Sword of Kahless"** for 36000 days
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **no**
  - Assign leader: Target "usurpingOfficer"
  - **The leader:**
    - Gain trait: **Reviled**
  - Add Relic: Sword of Kahless

## Triggered By (1)

Events that fire this event:

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`) - via option 2 "For the House of \[Root.GetLeaderName\]!"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) (`STH_klingon_story.60`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) (`STH_klingon_story.61`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) (`STH_klingon_story.62`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) (`STH_klingon_story.63`) <- **this event**
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) (`STH_klingon_story.64`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
