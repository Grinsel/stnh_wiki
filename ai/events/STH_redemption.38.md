# Time to Decide

- **Type:** Event
- **ID:** `STH_redemption.38`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.38](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.38)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Time to Decide (text key `STH_redemption.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_redemption1` ([image](https://www.stnewhorizons.org/pictures/redemption1.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The time has come to make a judgment on the next Chancellor of the Klingon Empire. Our investigations have shown that Duras, working with the Romulans, attempted to sabotage the meeting and kill his rivals in a very un-Klingon display. However, it is clear that Duras has the backing of a large number of the 'old-guard' and his family name carries a lot of weight within the noble families. Whereas Gowron offers stability, a clear career politician he lacks the big family name and military history, but he is in no rush to take the Empire to war. The Chancellor wants to know who is working against the Empire, which answer should we give?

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
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Set country flag *"redemption_event_gowron_suggestion"*
    - Trigger event [STH_redemption.39](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) after 1 days

### Triggers events

- [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)

### Flags set

`redemption_event_gowron_suggestion`

## Option 2 of 2: Duras is the innocent party.

Button text key: `STH_redemption.37.b`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Set country flag *"redemption_event_duras_suggestion"*
    - Trigger event [STH_redemption.39](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) after 1 days

### Triggers events

- [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)

### Flags set

`redemption_event_duras_suggestion`

## Triggered By (2)

Events that fire this event:

- [Worf Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) (`STH_redemption.31`) - via option 1 "Duras is Dead."
- [Discommendation](https://www.stnewhorizons.org/ai/events/STH_redemption.33.md) (`STH_redemption.33`) - via option 3 "Accept Discommendation."

## Triggers (1)

Events this event fires:

- [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`) - from option 1, option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`)
- depth 3: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`) <- **this event**

## Flags set by this event

`redemption_event_duras_suggestion`, `redemption_event_gowron_suggestion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
