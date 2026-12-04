# Duras Emerges Victorious

- **Type:** Event
- **ID:** `STH_redemption.32`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.32](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Duras Emerges Victorious (text key `STH_redemption.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_redemption4` ([image](https://www.stnewhorizons.org/pictures/redemption4.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The two Klingons engage in combat, with both warriors fighting for their lives, Duras moves quickly to his right feigning an attack and drawing Worf into a lunge enabling Duras to capitalise and stab Worf in the back ending the battle with Duras standing victorious.

## Options (1)

1. We must investigate this attack.

## Option 1 of 1: We must investigate this attack.

Button text key: `STH_redemption.24.a`

### Effects

- Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"durasLeader"* is set
    - +1000 Add Experience
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"worfLeader"* is set
  - **Kill leader:**
    - Show Notification: **yes**

### Triggers events

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Triggered By (1)

Events that fire this event:

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`) - via option 3 "Today is a Good Day to Die Duras."

## Triggers (1)

Events this event fires:

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - from option 1

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Duras Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.32.md) (`STH_redemption.32`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
