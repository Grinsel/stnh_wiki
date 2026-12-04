# No Evidence Found

- **Type:** Event
- **ID:** `STH_redemption.26`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.26](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** No Evidence Found (text key `STH_redemption.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Unfortunately, we must report back with bad news, despite a thorough investigation of the bomb site we have been unable to find any more evidence to suggest who was behind the attack.

I cannot offer any additional information for you at this point.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"redemption_investigation_leader"* is set
  - Remember this as target *"redemption_investigation_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kdf Conference Location
  - Remember this as target *"conference_location"*

## Options (2)

1. Can you speculate?
2. Unfortunate.

## Option 1 of 2: Can you speculate?

Button text key: `STH_redemption.26.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** With little evidence to back this up, all I can suggest is that this attack feels unlikely to have been carried out without the help of a third party, but I could not say who.

## Option 2 of 2: Unfortunate.

Button text key: `STH_redemption.26.b`

### Effects

- Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 2 days

### Triggers events

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Triggers (1)

Events this event fires:

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - from option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [No Evidence Found](https://www.stnewhorizons.org/ai/events/STH_redemption.26.md) (`STH_redemption.26`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
