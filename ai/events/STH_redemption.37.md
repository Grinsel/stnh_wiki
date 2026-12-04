# Time to Decide

- **Type:** Event
- **ID:** `STH_redemption.37`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.37](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Time to Decide (text key `STH_redemption.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_redemption1` ([image](https://www.stnewhorizons.org/pictures/redemption1.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Despite the bombing, the Klingons are insisting on a decision, the Rite of Succession must be completed and a recommendation must be put forward.

What has been made clear is that no matter the victor today this matter is far from settled and both sides will not take the decision lightly. We cannot directly influence the internal matters of the Empire, but we can make a judgment on who has been trying to kill the Chancellor.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Set Situation Locked: **no**

## Options (2)

1. Gowron is the innocent party.
2. Duras is the innocent party.

## Option 1 of 2: Gowron is the innocent party.

Button text key: `STH_redemption.37.a`

### Effects

- ***Behind the scenes:***
  - **Target "klingon empire":**
    - Set country flag *"redemption_event_gowron_suggestion"*
    - Trigger event [STH_redemption.39](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) after 2 days

### Triggers events

- [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)

### Flags set

`redemption_event_gowron_suggestion`

## Option 2 of 2: Duras is the innocent party.

Button text key: `STH_redemption.37.b`

### Effects

- ***Behind the scenes:***
  - **Target "klingon empire":**
    - Set country flag *"redemption_event_duras_suggestion"*
    - Trigger event [STH_redemption.39](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) after 2 days

### Triggers events

- [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)

### Flags set

`redemption_event_duras_suggestion`

## Triggered By (6)

Events that fire this event:

- [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md) - via its own effects (not a specific option)
- [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`) - via option 2 "Ignore the attack."
- [No Evidence Found](https://www.stnewhorizons.org/ai/events/STH_redemption.26.md) (`STH_redemption.26`) - via option 2 "Unfortunate."
- [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`) - via option 1 "Ambassador K'Ehleyr has been murdered.", option 2 "Ambassador K'Ehleyr dies in the arms of Worf.", option 3 "Ambassador K'Ehleyr lies critically wounded.", option 4 "Ambassador K'Ehleyr lies unconscious."
- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`) - via option 4 "Stand Down."
- [Duras Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.32.md) (`STH_redemption.32`) - via option 1 "We must investigate this attack."

## Triggers (1)

Events this event fires:

- [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`) - from option 1, option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) <- **this event**

## Flags set by this event

`redemption_event_duras_suggestion`, `redemption_event_gowron_suggestion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
