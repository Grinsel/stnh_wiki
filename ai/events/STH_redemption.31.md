# Worf Emerges Victorious

- **Type:** Event
- **ID:** `STH_redemption.31`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.31](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Worf Emerges Victorious (text key `STH_redemption.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_redemption4` ([image](https://www.stnewhorizons.org/pictures/redemption4.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The two Klingons are locked in fierce combat, one fighting for vengeance and fueled by the rage of the injustices caused by the other. As the sounds of battle echos around, one man emerges triumphant, Worf, while Duras lies dead at his feet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Set Situation Locked: **no**

## Options (1)

1. Duras is Dead.

## Option 1 of 1: Duras is Dead.

Button text key: `STH_redemption.31.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"worfLeader"* is set
  - +450 Add Experience
- Trigger event [STH_redemption.38](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"redemption_story_arc_duras_dead"*
  - Set global flag *"redemption_story_arc_duras_dead"*
  - Trigger event [STH_redemption.42](https://www.stnewhorizons.org/ai/events/STH_redemption.42.md)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Klingon Civil War.
    - Set Situation Locked: **no**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"durasLeader"* is set
    - **Kill leader:**
      - Show Notification: **yes**
- **If the following is true:**
  - **For any country where:**
    - Country flag *"klingon_empire"* is set
    - Is player-controlled
- **Then do:**
  - Trigger event [STH_redemption.33](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md)
- **Otherwise:**
  - Trigger event [STH_redemption.33](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md)

### Triggers events

- [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`)
- [Duras Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.42.md) (`STH_redemption.42`)

### Flags set

`redemption_story_arc_duras_dead`

## Triggered By (1)

Events that fire this event:

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`) - via option 3 "Today is a Good Day to Die Duras."

## Triggers (3)

Events this event fires:

- [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`) - from option 1
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`) - from option 1
- [Duras Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.42.md) (`STH_redemption.42`) - from option 1

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`)
- depth 3: [Worf Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) (`STH_redemption.31`) <- **this event**

## Flags set by this event

`redemption_story_arc_duras_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
